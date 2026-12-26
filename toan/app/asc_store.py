#!/usr/bin/env python3
"""Đưa Đảo Toán 9 lên trang App Store qua App Store Connect API.
MODE=xem   : app đã có trên App Store Connect chưa, phiên bản và build đang ở trạng thái nào (chỉ đọc)
MODE=soan  : điền tên, mô tả, từ khoá, danh mục, ảnh, gắn build BUILD, ghi chú cho người duyệt
MODE=nop   : như soan rồi nộp duyệt"""
import os, sys, time, json, glob, hashlib, urllib.request, urllib.error, jwt
KID, ISS = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID']; P8 = open(os.environ['ASC_P8_PATH']).read()
BUNDLE, MODE, BUILD = 'vn.adela.daotoan9', os.environ.get('MODE', 'xem'), os.environ.get('BUILD', '')
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'store'); T = json.load(open(os.path.join(G, 'store.json'), encoding='utf-8'))
def api(path, method='GET', body=None, bo=()):
    tok = jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 1100, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID, 'typ': 'JWT'})
    r = urllib.request.Request('https://api.appstoreconnect.apple.com' + path, method=method, data=json.dumps(body).encode() if body is not None else None, headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r) as f: t = f.read(); return json.loads(t) if t else {}
    except urllib.error.HTTPError as e:
        if e.code in bo: return {}
        print(f'API {method} {path} -> {e.code}: {e.read().decode()[:2500]}'); sys.exit(1)
sua = lambda loai, i, a, path=None: api(f'/v1/{path or loai}/{i}', 'PATCH', {'data': {'type': loai, 'id': i, 'attributes': a}})
rel = lambda **k: {n: {'data': {'type': t, 'id': i}} for n, (t, i) in k.items()}
apps = [a for a in api(f'/v1/apps?filter[bundleId]={BUNDLE}')['data'] if a['attributes']['bundleId'] == BUNDLE]
if not apps:
    b = [x for x in api(f'/v1/bundleIds?filter[identifier]={BUNDLE}')['data'] if x['attributes']['identifier'] == BUNDLE]
    print('BUNDLE ID:', 'đã có' if b else 'chưa có'); print('APP: CHƯA TẠO trên App Store Connect'); sys.exit(0 if MODE == 'xem' else 1)
APP = apps[0]['id']; print('APP:', APP, apps[0]['attributes']['name'])
vs = api(f'/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=5')['data']
for v in vs: print('phiên bản', v['attributes']['versionString'], v['attributes']['appStoreState'])
for b in api(f'/v1/builds?filter[app]={APP}&sort=-uploadedDate&limit=5')['data']: print('build', b['attributes']['version'], b['attributes']['processingState'])
if MODE == 'xem': sys.exit()
SUA = ('PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED')
v = next((x for x in vs if x['attributes']['appStoreState'] in SUA), None) or sys.exit('không có phiên bản để sửa'); VID = v['id']
sua('apps', APP, {'contentRightsDeclaration': 'DOES_NOT_USE_THIRD_PARTY_CONTENT'})
# tên, phụ đề, chính sách, danh mục, độ tuổi
for info in api(f'/v1/apps/{APP}/appInfos')['data']:
    if info['attributes'].get('appStoreState') not in SUA: continue
    ls = api(f"/v1/appInfos/{info['id']}/appInfoLocalizations")['data']
    a = {'name': T['ten'], 'subtitle': T['phu_de'], 'privacyPolicyUrl': T['rieng_tu']}
    for l in ls: sua('appInfoLocalizations', l['id'], a)
    api(f"/v1/appInfos/{info['id']}", 'PATCH', {'data': {'type': 'appInfos', 'id': info['id'], 'relationships': rel(primaryCategory=('appCategories', 'EDUCATION'))}})
    ag = api(f"/v1/appInfos/{info['id']}/ageRatingDeclaration")['data']; d = {}
    for k, x in ag['attributes'].items():
        if x is not None: continue
        if k in T['tuoi_bool']: d[k] = T['tuoi_bool'][k]
        elif k in T['tuoi_none']: d[k] = 'NONE'
        else: print('mục độ tuổi để trống, cần xem tay:', k)
    if d: sua('ageRatingDeclarations', ag['id'], d)
    print('đã điền tên, danh mục, độ tuổi')
sua('appStoreVersions', VID, {'copyright': T['ban_quyen'], 'releaseType': 'AFTER_APPROVAL'})
def tai_len(ops, data):
    for o in ops: urllib.request.urlopen(urllib.request.Request(o['url'], method=o['method'], data=data[o['offset']:o['offset'] + o['length']], headers={x['name']: x['value'] for x in o.get('requestHeaders', [])})).read()
for l in api(f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations')['data']:
    sua('appStoreVersionLocalizations', l['id'], {'description': T['mo_ta'], 'keywords': T['tu_khoa'], 'promotionalText': T['quang_ba'], 'supportUrl': T['ho_tro']})
    s = next((x for x in api(f"/v1/appStoreVersionLocalizations/{l['id']}/appScreenshotSets")['data'] if x['attributes']['screenshotDisplayType'] == 'APP_IPHONE_61'), None)
    s = s or api('/v1/appScreenshotSets', 'POST', {'data': {'type': 'appScreenshotSets', 'attributes': {'screenshotDisplayType': 'APP_IPHONE_61'}, 'relationships': rel(appStoreVersionLocalization=('appStoreVersionLocalizations', l['id']))}})['data']
    for o in api(f"/v1/appScreenshotSets/{s['id']}/appScreenshots")['data']: api(f"/v1/appScreenshots/{o['id']}", 'DELETE')
    for f in sorted(glob.glob(os.path.join(G, 'toan_*.png'))):
        d = open(f, 'rb').read(); c = api('/v1/appScreenshots', 'POST', {'data': {'type': 'appScreenshots', 'attributes': {'fileName': os.path.basename(f), 'fileSize': len(d)}, 'relationships': rel(appScreenshotSet=('appScreenshotSets', s['id']))}})['data']
        tai_len(c['attributes']['uploadOperations'], d); sua('appScreenshots', c['id'], {'uploaded': True, 'sourceFileChecksum': hashlib.md5(d).hexdigest()})
    print('đã điền mô tả và ảnh', l['attributes']['locale'])
for _ in range(40):
    bs = api(f'/v1/builds?filter[app]={APP}&filter[version]={BUILD}&limit=1')['data']
    if bs and bs[0]['attributes']['processingState'] == 'VALID': break
    print('chờ Apple xử lý build…'); time.sleep(30)
else: sys.exit('build chưa sẵn sàng')
api(f'/v1/appStoreVersions/{VID}/relationships/build', 'PATCH', {'data': {'type': 'builds', 'id': bs[0]['id']}}); print('đã gắn build', BUILD)
rd = api(f'/v1/appStoreVersions/{VID}/appStoreReviewDetail', bo=(404,)).get('data')
if rd: sua('appStoreReviewDetails', rd['id'], {'notes': T['ghi_chu_duyet'], 'demoAccountRequired': False})
else:   # dùng lại người liên hệ đã khai ở app Hô Năm Mười
    cu = api('/v1/apps/6847933497/appStoreVersions?filter[platform]=IOS&limit=1')['data'][0]['id']
    c = api(f'/v1/appStoreVersions/{cu}/appStoreReviewDetail')['data']['attributes']
    rd = api('/v1/appStoreReviewDetails', 'POST', {'data': {'type': 'appStoreReviewDetails', 'attributes': {**{k: c.get(k) for k in ('contactFirstName', 'contactLastName', 'contactPhone', 'contactEmail')}, 'notes': T['ghi_chu_duyet'], 'demoAccountRequired': False}, 'relationships': rel(appStoreVersion=('appStoreVersions', VID))}})['data']
    print('đã khai người liên hệ')
if MODE == 'nop':
    time.sleep(20); r = api('/v1/reviewSubmissions', 'POST', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'}, 'relationships': rel(app=('apps', APP))}})['data']
    api('/v1/reviewSubmissionItems', 'POST', {'data': {'type': 'reviewSubmissionItems', 'relationships': rel(reviewSubmission=('reviewSubmissions', r['id']), appStoreVersion=('appStoreVersions', VID))}})
    sua('reviewSubmissions', r['id'], {'submitted': True}); print('ĐÃ NỘP DUYỆT', r['id'])
