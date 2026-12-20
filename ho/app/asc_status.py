#!/usr/bin/env python3
"""Xem nhanh trạng thái App Store + TestFlight của các app ADELA (chỉ đọc)."""
import os, time, json, urllib.request, jwt
KID, ISS = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID']; P8 = open(os.environ['ASC_P8_PATH']).read()
def api(p):
    tok = jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 1100, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID, 'typ': 'JWT'})
    return json.load(urllib.request.urlopen(urllib.request.Request('https://api.appstoreconnect.apple.com' + p, headers={'Authorization': 'Bearer ' + tok})))
for app, ten in (('6847933497', 'Ho Nam Muoi'), ('6847449784', 'Ew Thing')):
    for v in api(f'/v1/apps/{app}/appStoreVersions?limit=5')['data']: print(ten, 'phien ban', v['attributes']['versionString'], v['attributes']['appStoreState'])
    for b in api(f'/v1/builds?filter[app]={app}&sort=-uploadedDate&limit=3&include=buildBetaDetail')['data']:
        d = api(f"/v1/builds/{b['id']}/buildBetaDetail")['data']['attributes']; print(ten, 'build', b['attributes']['version'], d.get('internalBuildState'), d.get('externalBuildState'))
