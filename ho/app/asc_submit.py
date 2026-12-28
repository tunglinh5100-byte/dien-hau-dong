#!/usr/bin/env python3
"""Nộp Hô 5 10 lên App Review qua App Store Connect API (chạy trên GitHub Actions, khoá ASC_* trong secrets).
1) ảnh chụp màn hình iPhone 6.3" (ho/store/ho_*.png) cho bản 1.0 tiếng Việt
2) gắn build BUILD   3) gắn video demo + ghi chú cho người duyệt   4) nộp duyệt nếu SUBMIT=1"""
import os, sys, time, json, glob, hashlib, urllib.request, urllib.error
import jwt
KID, ISS = os.environ['ASC_KEY_ID'], os.environ['ASC_ISSUER_ID']; P8 = open(os.environ['ASC_P8_PATH']).read()
APP = os.environ.get('APP_ID', '6847933497'); BUILD = os.environ['BUILD']; SUBMIT = os.environ.get('SUBMIT') == '1'
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def api(path, method='GET', body=None, ok404=False):
    tok = jwt.encode({'iss': ISS, 'iat': int(time.time()), 'exp': int(time.time()) + 1100, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': KID, 'typ': 'JWT'})
    r = urllib.request.Request(('https://api.appstoreconnect.apple.com' + path) if path.startswith('/') else path, method=method,
        data=json.dumps(body).encode() if body is not None else None, headers={'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r) as f: t = f.read(); return json.loads(t) if t else {}
    except urllib.error.HTTPError as e:
        if ok404 and e.code == 404: return {}
        print(f'API {method} {path} -> {e.code}: {e.read().decode()[:2500]}'); sys.exit(1)
def tai_len(ops, data):
    for o in ops:
        h = {x['name']: x['value'] for x in o.get('requestHeaders', [])}
        r = urllib.request.Request(o['url'], method=o['method'], data=data[o['offset']:o['offset'] + o['length']], headers=h)
        urllib.request.urlopen(r).read()
# --- rút bản đang chờ duyệt về để sửa (HUY=1)
if os.environ.get('HUY') == '1':
    for st in ('WAITING_FOR_REVIEW', 'UNRESOLVED_ISSUES', 'READY_FOR_REVIEW'):
        for rs in api(f'/v1/reviewSubmissions?filter[app]={APP}&filter[state]={st}&limit=10')['data']:
            api(f"/v1/reviewSubmissions/{rs['id']}", 'PATCH', {'data': {'type': 'reviewSubmissions', 'id': rs['id'], 'attributes': {'canceled': True}}}); print('đã rút', rs['id'], st)
    for i in range(40):
        st = {x['attributes']['versionString']: x['attributes']['appStoreState'] for x in api(f'/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=10')['data']}; print(st)
        if not any(v in ('WAITING_FOR_REVIEW', 'IN_REVIEW') for v in st.values()): break
        time.sleep(15)
# --- phiên bản đang soạn
VER = os.environ.get('VER') or ''
vs = api(f'/v1/apps/{APP}/appStoreVersions?filter[platform]=IOS&limit=10')['data']
SUA = ('PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED')
v = next((x for x in vs if x['attributes']['appStoreState'] in SUA and (not VER or x['attributes']['versionString'] == VER)), None)
if not v and VER:   # tạo phiên bản cập nhật mới (Apple tự chép mô tả/từ khoá từ bản trước)
    v = api('/v1/appStoreVersions', 'POST', {'data': {'type': 'appStoreVersions', 'attributes': {'platform': 'IOS', 'versionString': VER},
        'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']; print('đã tạo phiên bản', VER); time.sleep(10)
if not v: sys.exit('không có phiên bản để sửa')
MOI = {'vi': 'Tường Vy có diện mạo mới: vui, buồn, lêu lêu, chớp mắt sinh động hơn khi hô và ra tay.\nChọn ngôn ngữ ngay trên màn hình bằng lá cờ Việt Nam / Mỹ.\nCamera ổn định hơn, giọng đọc tự nhiên hơn.',
       'en': 'Tuong Vy has a brand-new look: happy, sad, teasing and winking expressions as she calls and shows her hand.\nPick the language right on the game screen with the Vietnam / US flags.\nSmoother camera and more natural voice.'}
if VER == '1.2':
    MOI = {'vi': 'Thêm hướng dẫn chơi 4 bước khi mở game lần đầu, có Tường Vy đọc và hình minh hoạ.\nChỉ rõ LÚC NÀO HÔ: đếm 5-4-3-2-1 thì im lặng, vòng tròn chuyển xanh mới hô và giơ tay.\nHô sớm sẽ được Tường Vy nhắc và chơi lại lượt, không bị tính thua.\nXem lại hướng dẫn bất cứ lúc nào ở nút "?".',
           'en': 'New 4-step tutorial the first time you play, narrated by Tuong Vy.\nClear timing: stay quiet during the 5-4-3-2-1 count, call and show your hand when the circle turns green.\nCalled too early? Tuong Vy reminds you and the round is replayed, no penalty.\nRewatch the tutorial anytime from the "?" button.'}
VID = v['id']; print('phiên bản', v['attributes']['versionString'], v['attributes']['appStoreState'])
if VER and VER != '1.0':
    for loc in api(f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations')['data']:
        wn = MOI['vi' if loc['attributes']['locale'].startswith('vi') else 'en']
        if loc['attributes'].get('whatsNew') != wn:
            api(f"/v1/appStoreVersionLocalizations/{loc['id']}", 'PATCH', {'data': {'type': 'appStoreVersionLocalizations', 'id': loc['id'], 'attributes': {'whatsNew': wn}}})
            print('whatsNew', loc['attributes']['locale'])
# --- 1) ảnh (SKIP_ANH=1 để giữ ảnh đã tải)
locs = [] if os.environ.get('SKIP_ANH') == '1' else None
locs = locs if locs is not None else api(f'/v1/appStoreVersions/{VID}/appStoreVersionLocalizations')['data']
for loc in locs:
    sets = api(f"/v1/appStoreVersionLocalizations/{loc['id']}/appScreenshotSets")['data']
    s = next((x for x in sets if x['attributes']['screenshotDisplayType'] == 'APP_IPHONE_61'), None)
    if not s: s = api('/v1/appScreenshotSets', 'POST', {'data': {'type': 'appScreenshotSets', 'attributes': {'screenshotDisplayType': 'APP_IPHONE_61'},
        'relationships': {'appStoreVersionLocalization': {'data': {'type': 'appStoreVersionLocalizations', 'id': loc['id']}}}}})['data']
    for old in api(f"/v1/appScreenshotSets/{s['id']}/appScreenshots")['data']: api(f"/v1/appScreenshots/{old['id']}", 'DELETE')
    for f in sorted(glob.glob(os.path.join(R, 'store', 'ho_*.png'))):
        d = open(f, 'rb').read()
        sc = api('/v1/appScreenshots', 'POST', {'data': {'type': 'appScreenshots', 'attributes': {'fileName': os.path.basename(f), 'fileSize': len(d)},
            'relationships': {'appScreenshotSet': {'data': {'type': 'appScreenshotSets', 'id': s['id']}}}}})['data']
        tai_len(sc['attributes']['uploadOperations'], d)
        api(f"/v1/appScreenshots/{sc['id']}", 'PATCH', {'data': {'type': 'appScreenshots', 'id': sc['id'], 'attributes': {'uploaded': True, 'sourceFileChecksum': hashlib.md5(d).hexdigest()}}})
        print('ảnh', loc['attributes']['locale'], os.path.basename(f))
# --- 2) build
for lan in range(30):
    bs = api(f'/v1/builds?filter[app]={APP}&filter[version]={BUILD}' + (f'&filter[preReleaseVersion.version]={VER}' if VER else '') + '&limit=5')['data']
    if bs and bs[0]['attributes']['processingState'] == 'VALID': break
    print('chờ build xử lý…', bs and bs[0]['attributes']['processingState']); time.sleep(30)
else: sys.exit('build chưa sẵn sàng')
api(f'/v1/appStoreVersions/{VID}/relationships/build', 'PATCH', {'data': {'type': 'builds', 'id': bs[0]['id']}}); print('đã gắn build', BUILD)
# --- 3) ghi chú + video
rd = api(f'/v1/appStoreVersions/{VID}/appStoreReviewDetail', ok404=True).get('data')
if not rd:   # chép thông tin liên hệ người duyệt từ bản trước
    cu = next(x for x in vs if x['id'] != VID)
    a = api(f"/v1/appStoreVersions/{cu['id']}/appStoreReviewDetail")['data']['attributes']
    a = {k: a.get(k) for k in ('contactFirstName', 'contactLastName', 'contactPhone', 'contactEmail', 'notes', 'demoAccountRequired')}
    rd = api('/v1/appStoreReviewDetails', 'POST', {'data': {'type': 'appStoreReviewDetails', 'attributes': a,
        'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': VID}}}}})['data']; print('đã tạo review detail')
note = rd['attributes'].get('notes') or ''
them = ('\n\nDemo video (attached, recorded on a physical iPhone, starting from launching the app on the Home Screen): voice teaching, Vietnamese rounds, '
        'then switching to English with the US flag and playing English rounds. Note: iOS Screen Recording cannot capture the microphone (and often the app audio) '
        'while an app is using the microphone, so the player\'s calls are not audible in the recording.')
if 'Demo video' not in note:
    api(f"/v1/appStoreReviewDetails/{rd['id']}", 'PATCH', {'data': {'type': 'appStoreReviewDetails', 'id': rd['id'], 'attributes': {'notes': (note + them)[:3990], 'demoAccountRequired': False}}})
olds = api(f"/v1/appStoreReviewDetails/{rd['id']}/appStoreReviewAttachments")['data']
if not any(o['attributes']['fileName'] == 'HoNamMuoi_demo_iPhone.mp4' for o in olds):
    d = open(os.path.join(R, 'store', 'review-demo.mp4'), 'rb').read()
    at = api('/v1/appStoreReviewAttachments', 'POST', {'data': {'type': 'appStoreReviewAttachments', 'attributes': {'fileName': 'HoNamMuoi_demo_iPhone.mp4', 'fileSize': len(d)},
        'relationships': {'appStoreReviewDetail': {'data': {'type': 'appStoreReviewDetails', 'id': rd['id']}}}}})['data']
    tai_len(at['attributes']['uploadOperations'], d)
    api(f"/v1/appStoreReviewAttachments/{at['id']}", 'PATCH', {'data': {'type': 'appStoreReviewAttachments', 'id': at['id'], 'attributes': {'uploaded': True, 'sourceFileChecksum': hashlib.md5(d).hexdigest()}}})
    print('đã gắn video demo')
# --- 4) nộp duyệt
if SUBMIT:
    time.sleep(20)
    sub = api('/v1/reviewSubmissions', 'POST', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'}, 'relationships': {'app': {'data': {'type': 'apps', 'id': APP}}}}})['data']
    api('/v1/reviewSubmissionItems', 'POST', {'data': {'type': 'reviewSubmissionItems', 'relationships': {'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': sub['id']}},
        'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': VID}}}}})
    api(f"/v1/reviewSubmissions/{sub['id']}", 'PATCH', {'data': {'type': 'reviewSubmissions', 'id': sub['id'], 'attributes': {'submitted': True}}})
    print('ĐÃ NỘP DUYỆT', sub['id'])
