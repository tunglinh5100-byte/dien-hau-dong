#!/usr/bin/env python3
"""Chia sẻ Hô 5 10 cho người thử bên ngoài qua TestFlight (App Store Connect API):
nhóm 'Ban be' + thêm người thử (TESTERS) + gắn build BUILD + điền thông tin Beta Review + gửi Apple duyệt bản thử."""
import os, sys, time, json, urllib.request, urllib.error
import jwt
KID, ISS = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID']; P8 = open(os.environ['ASC_P8_PATH']).read()
APP = os.environ.get('APP_ID', '6847933497'); BUILD = os.environ['BUILD']; NHOM = os.environ.get('NHOM', 'Ban be')
TESTERS = [x.strip() for x in os.environ['TESTERS'].split(',') if x.strip()]
def api(path, method='GET', body=None, ok=()):
    tok = jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 1100, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID, 'typ': 'JWT'})
    r = urllib.request.Request('https://api.appstoreconnect.apple.com' + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                               headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r) as f: t = f.read(); return json.loads(t) if t else {}
    except urllib.error.HTTPError as e:
        m = e.read().decode()
        if e.code in ok: print('bỏ qua', e.code, m[:300]); return {}
        print(f'API {method} {path} -> {e.code}: {m[:2500]}'); sys.exit(1)
# thông tin cho Beta App Review + mô tả bản thử
rd = api(f'/v1/apps/{APP}/betaAppReviewDetail')['data']
api(f"/v1/betaAppReviewDetails/{rd['id']}", 'PATCH', {'data': {'type': 'betaAppReviewDetails', 'id': rd['id'], 'attributes': {
    'contactFirstName': 'Linh', 'contactLastName': 'Nguyen Tung', 'contactPhone': '+84945755555', 'contactEmail': 'tung.linh5100@gmail.com',
    'demoAccountRequired': False, 'notes': 'Traditional Vietnamese hand game vs. the character Tuong Vy using camera + voice. No login. Tap the US flag for English; you can skip voice teaching and use the 0/5/10 buttons.'}}})
locs = api(f'/v1/apps/{APP}/betaAppLocalizations')['data']
mo = {'feedbackEmail': 'tung.linh5100@gmail.com', 'description': 'Hô 5 10 – trò chơi dân gian hô năm mười, chơi với Tường Vy bằng camera và giọng nói.',
      'privacyPolicyUrl': 'https://tunglinh5100-byte.github.io/dien-hau-dong/ho/privacy.html', 'marketingUrl': 'https://tunglinh5100-byte.github.io/dien-hau-dong/ho/support.html'}
if locs: api(f"/v1/betaAppLocalizations/{locs[0]['id']}", 'PATCH', {'data': {'type': 'betaAppLocalizations', 'id': locs[0]['id'], 'attributes': mo}})
else: api('/v1/betaAppLocalizations', 'POST', {'data': {'type': 'betaAppLocalizations', 'attributes': dict(mo, locale='vi'), 'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})
# nhóm ngoài
gs = api(f'/v1/apps/{APP}/betaGroups?limit=50')['data']
g = next((x for x in gs if x['attributes']['name'] == NHOM), None)
if not g: g = api('/v1/betaGroups', 'POST', {'data': {'type': 'betaGroups', 'attributes': {'name': NHOM}, 'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']; print('tạo nhóm', NHOM)
# build
for lan in range(30):
    bs = api(f'/v1/builds?filter[app]={APP}&filter[version]={BUILD}&limit=5')['data']
    if bs and bs[0]['attributes']['processingState'] == 'VALID': break
    print('chờ build xử lý…'); time.sleep(30)
else: sys.exit('build chưa sẵn sàng')
B = bs[0]['id']
bl = api(f'/v1/builds/{B}/betaBuildLocalizations')['data']
moi = {'whatsNew': 'Hình Tường Vy mới, giọng Tường Vy mới, thêm tiếng Anh (bấm cờ Mỹ). Hãy thử dạy giọng rồi hô không / năm / mười.'}
if bl: api(f"/v1/betaBuildLocalizations/{bl[0]['id']}", 'PATCH', {'data': {'type': 'betaBuildLocalizations', 'id': bl[0]['id'], 'attributes': moi}})
else: api('/v1/betaBuildLocalizations', 'POST', {'data': {'type': 'betaBuildLocalizations', 'attributes': dict(moi, locale='vi'), 'relationships': {'build': {'data': {'type': 'builds', 'id': B}}}}}, ok=(409,))
api(f"/v1/betaGroups/{g['id']}/relationships/builds", 'POST', {'data': [{'type': 'builds', 'id': B}]}); print('gắn build', BUILD)
for em in TESTERS:
    api('/v1/betaTesters', 'POST', {'data': {'type': 'betaTesters', 'attributes': {'email': em}, 'relationships': {'betaGroups': {'data': [{'type': 'betaGroups', 'id': g['id']}]}}}}, ok=(409,))
    print('thêm người thử', em)
st = api(f'/v1/builds/{B}/buildBetaDetail')['data']['attributes']
print('trạng thái thử ngoài:', st.get('externalBuildState'))
if st.get('externalBuildState') in ('READY_FOR_BETA_SUBMISSION', 'MISSING_EXPORT_COMPLIANCE'):
    api('/v1/betaAppReviewSubmissions', 'POST', {'data': {'type': 'betaAppReviewSubmissions', 'relationships': {'build': {'data': {'type': 'builds', 'id': B}}}}}, ok=(409,))
    print('ĐÃ GỬI APPLE DUYỆT BẢN THỬ')
print('xong:', api(f'/v1/builds/{B}/buildBetaDetail')['data']['attributes'].get('externalBuildState'))
