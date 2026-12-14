# Tạo file tiếng Tường Vy từ ho/loi.json (chạy trên GitHub Actions — có mạng). Mỗi câu → ho/tieng/<mã>.mp3, mã = md5 của câu (trang web tính cùng cách để tìm file).
import json, os, hashlib, time, urllib.request, urllib.parse
D = os.path.dirname(os.path.abspath(__file__)); L = json.load(open(os.path.join(D, 'loi.json'), encoding='utf-8'))
out = os.path.join(D, 'tieng'); os.makedirs(out, exist_ok=True)
cau = list(L['chung'].values())
for x in L['xung']:
    for t in L['rieng']: cau.append(t.replace('{Xh}', x[0].upper() + x[1:]).replace('{X}', x))
def tai(t):
    u = 'https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&total=1&idx=0&textlen=%d&q=%s' % (len(t), urllib.parse.quote(t))
    r = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148'})
    return urllib.request.urlopen(r, timeout=20).read()
ds, loi = {}, 0
for t in dict.fromkeys(cau):
    ma = hashlib.md5(t.encode('utf-8')).hexdigest()[:10]; p = os.path.join(out, ma + '.mp3'); ds[t] = ma
    if os.path.exists(p) and os.path.getsize(p) > 800: continue
    for lan in range(4):
        try:
            b = tai(t); assert len(b) > 800; open(p, 'wb').write(b); print('ok', ma, t); break
        except Exception as e: print('loi', t, e); time.sleep(2 + lan * 3)
    else: loi += 1; ds.pop(t, None)
    time.sleep(.5)
json.dump(ds, open(os.path.join(out, 'muc_luc.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('xong', len(ds), 'cau, loi', loi)
