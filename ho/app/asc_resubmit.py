#!/usr/bin/env python3
"""Nộp lại bản đang 'Unresolved Issues' (đã trả lời Apple) cho App Review. APP_ID = app cần nộp lại."""
import os, sys, time, json, urllib.request, urllib.error, jwt
KID, ISS = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID']; P8 = open(os.environ['ASC_P8_PATH']).read(); APP = os.environ['APP_ID']
def api(p, m='GET', b=None):
    tok = jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 1100, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID, 'typ': 'JWT'})
    r = urllib.request.Request('https://api.appstoreconnect.apple.com' + p, method=m, data=json.dumps(b).encode() if b else None, headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r) as f: t = f.read(); return json.loads(t) if t else {}
    except urllib.error.HTTPError as e: print(m, p, e.code, e.read().decode()[:6000]); sys.exit(1)
subs = api(f'/v1/reviewSubmissions?filter[app]={APP}&limit=10')['data']
for s in subs: print('submission', s['id'], s['attributes']['state'])
s = next((x for x in subs if x['attributes']['state'] == 'UNRESOLVED_ISSUES'), None)
if not s: sys.exit('không có bản nào đang Unresolved Issues')
for it in api(f"/v1/reviewSubmissions/{s['id']}/items")['data']: print('item', it['id'], it['attributes'])
for v in api(f'/v1/apps/{APP}/appStoreVersions?limit=5&include=build')['data']: print('version', v['attributes']['versionString'], v['attributes']['appStoreState'], v['relationships'].get('build', {}).get('data'))
api(f"/v1/reviewSubmissions/{s['id']}", 'PATCH', {'data': {'type': 'reviewSubmissions', 'id': s['id'], 'attributes': {'submitted': True}}})
print('ĐÃ NỘP LẠI', s['id'], api(f"/v1/reviewSubmissions/{s['id']}")['data']['attributes']['state'])
