# Tạo file tiếng Tường Vy bằng Google Cloud Text-to-Speech (giấy phép thương mại, project adela-bot, gói miễn phí).
# Chạy trên GitHub Actions, khoá lấy từ secret GCP_TTS_KEY. Mỗi câu → <thư mục>/<mã>.mp3, mã = md5 của câu.
#   tiếng Việt: ho/tieng/      (loi.json: chung + rieng × xung)
#   tiếng Anh:  ho/tieng_en/   (loi.json: en)
# Đổi giọng: sửa GIONG bên dưới — script tự tạo lại toàn bộ khi giọng khác lần trước.
import json, os, hashlib, time, base64, urllib.request
D = os.path.dirname(os.path.abspath(__file__)); L = json.load(open(os.path.join(D, 'loi.json'), encoding='utf-8'))
KEY = os.environ['GCP_TTS_KEY']
GIONG = {'vi': ('vi-VN', 'vi-VN-Chirp3-HD-Aoede', 'tieng'), 'en': ('en-US', 'en-US-Chirp3-HD-Aoede', 'tieng_en')}
vi = list(L['chung'].values())
for x in L['xung']:
    for t in L['rieng']: vi.append(t.replace('{Xh}', x[0].upper() + x[1:]).replace('{X}', x))
def tao(t, lang, ten):
    body = json.dumps({'input': {'text': t}, 'voice': {'languageCode': lang, 'name': ten}, 'audioConfig': {'audioEncoding': 'MP3', 'sampleRateHertz': 24000}}).encode()
    r = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize?key=' + KEY, data=body, headers={'Content-Type': 'application/json'})
    return base64.b64decode(json.load(urllib.request.urlopen(r, timeout=30))['audioContent'])
tong_loi = 0
for k, cau in (('vi', vi), ('en', L.get('en', []))):
    lang, ten, thu = GIONG[k]; out = os.path.join(D, thu); os.makedirs(out, exist_ok=True)
    dau = os.path.join(out, 'giong.txt'); moi = not os.path.exists(dau) or open(dau).read().strip() != ten
    if moi:
        for f in os.listdir(out):
            if f.endswith('.mp3'): os.remove(os.path.join(out, f))
    ds, loi = {}, 0
    for t in dict.fromkeys(cau):
        ma = hashlib.md5(t.encode('utf-8')).hexdigest()[:10]; p = os.path.join(out, ma + '.mp3'); ds[t] = ma
        if os.path.exists(p) and os.path.getsize(p) > 800: continue
        for lan in range(3):
            try: b = tao(t, lang, ten); assert len(b) > 800; open(p, 'wb').write(b); print('ok', k, ma, t); break
            except Exception as e: print('loi', k, t, e); time.sleep(2 + lan * 3)
        else: loi += 1; ds.pop(t, None)
    for f in os.listdir(out):   # bỏ file tiếng của câu không còn dùng
        if f.endswith('.mp3') and f[:-4] not in ds.values(): os.remove(os.path.join(out, f))
    json.dump(ds, open(os.path.join(out, 'muc_luc.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    open(dau, 'w').write(ten); print('xong', k, len(ds), 'câu, lỗi', loi); tong_loi += loi
if tong_loi: raise SystemExit('có câu lỗi')
