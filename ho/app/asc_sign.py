#!/usr/bin/env python3
"""Chuẩn bị chứng chỉ Apple Distribution + hồ sơ App Store cho vn.adela.ewthing qua App Store Connect API.
Dùng lại khóa riêng cố định (secret DIST_KEY_PEM_B64) nên chạy nhiều lần vẫn dùng chung 1 chứng chỉ.
Ghi ra: $OUT/dist.cer, $OUT/profile.mobileprovision, $OUT/profile_name.txt"""
import os, sys, time, json, base64, urllib.request, urllib.error
import jwt
from cryptography import x509
from cryptography.hazmat.primitives import serialization, hashes
from cryptography.x509.oid import NameOID

KID, ISS = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID']
P8 = open(os.environ['ASC_P8_PATH']).read()
BUNDLE = os.environ.get('BUNDLE', 'vn.adela.ewthing')
OUT = os.environ.get('OUT', '.')
PROFILE_NAME = os.environ.get('PROFILE_NAME', 'EwThing AppStore')
KEY = serialization.load_pem_private_key(open(os.environ['DIST_KEY_PATH'], 'rb').read(), None)
MY_PUB = KEY.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)


def api(path, method='GET', body=None):
    tok = jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 1100, 'aud': 'appstoreconnect-v1'},
                     P8, algorithm='ES256', headers={'kid': KID, 'typ': 'JWT'})
    r = urllib.request.Request('https://api.appstoreconnect.apple.com' + path, method=method,
                               data=json.dumps(body).encode() if body else None,
                               headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r) as f:
            t = f.read()
            return json.loads(t) if t else {}
    except urllib.error.HTTPError as e:
        print(f'API {method} {path} -> {e.code}: {e.read().decode()[:1500]}')
        sys.exit(1)


# 1) chứng chỉ phân phối khớp với khóa riêng của mình
cert = None
for c in api('/v1/certificates?limit=200')['data']:
    a = c['attributes']
    if a.get('certificateType') not in ('DISTRIBUTION', 'IOS_DISTRIBUTION'):
        continue
    der = base64.b64decode(a['certificateContent'])
    pub = x509.load_der_x509_certificate(der).public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    if pub == MY_PUB:
        cert = c
        print('Dùng lại chứng chỉ', a.get('name'), a.get('expirationDate'))
        break
if not cert:
    csr = x509.CertificateSigningRequestBuilder().subject_name(x509.Name([
        x509.NameAttribute(NameOID.COMMON_NAME, 'ADELA Ew Thing CI'),
        x509.NameAttribute(NameOID.EMAIL_ADDRESS, 'tung.linh5100@gmail.com')])).sign(KEY, hashes.SHA256())
    csr_pem = csr.public_bytes(serialization.Encoding.PEM).decode()
    cert = api('/v1/certificates', 'POST', {'data': {'type': 'certificates', 'attributes': {
        'certificateType': 'DISTRIBUTION', 'csrContent': csr_pem}}})['data']
    print('Đã tạo chứng chỉ Apple Distribution mới', cert['attributes'].get('expirationDate'))
open(os.path.join(OUT, 'dist.cer'), 'wb').write(base64.b64decode(cert['attributes']['certificateContent']))

# 2) bundle ID
b = api('/v1/bundleIds?filter[identifier]=' + BUNDLE)['data']
b = [x for x in b if x['attributes']['identifier'] == BUNDLE]
if not b:
    b = [api('/v1/bundleIds', 'POST', {'data': {'type': 'bundleIds', 'attributes': {
        'identifier': BUNDLE, 'name': os.environ.get('BUNDLE_NAME', BUNDLE.replace('.', ' ')), 'platform': 'IOS'}}})['data']]
    print('Đã tạo bundle ID', BUNDLE)
bid = b[0]['id']

# 3) hồ sơ App Store (tạo lại nếu thiếu, hết hạn hoặc không chứa chứng chỉ này)
prof = None
for p in api('/v1/profiles?filter[name]=' + urllib.request.quote(PROFILE_NAME) + '&include=certificates&limit=50').get('data', []):
    certs = [x['id'] for x in p.get('relationships', {}).get('certificates', {}).get('data', [])]
    if p['attributes'].get('profileState') == 'ACTIVE' and cert['id'] in certs:
        prof = p
    else:
        api('/v1/profiles/' + p['id'], 'DELETE'); print('Xóa hồ sơ cũ', p['id'])
if not prof:
    prof = api('/v1/profiles', 'POST', {'data': {'type': 'profiles', 'attributes': {'name': PROFILE_NAME, 'profileType': 'IOS_APP_STORE'},
        'relationships': {'bundleId': {'data': {'type': 'bundleIds', 'id': bid}},
                          'certificates': {'data': [{'type': 'certificates', 'id': cert['id']}]}}}})['data']
    print('Đã tạo hồ sơ', PROFILE_NAME)
open(os.path.join(OUT, 'profile.mobileprovision'), 'wb').write(base64.b64decode(prof['attributes']['profileContent']))
open(os.path.join(OUT, 'profile_name.txt'), 'w').write(PROFILE_NAME)
print('OK')
