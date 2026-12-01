# Tách nền kết hợp: AI (rembg u2net_human_seg – giữ đủ người kể cả áo cùng màu phông) + tách theo màu phông (giữ đồ cầm tay: quạt, đuốc, mồi,
# tay áo mà AI hay bỏ sót) – phần tách theo màu chỉ lấy trong vùng sát quanh người (bán kính R điểm ảnh) nên không dính vệt phông/khói xa.
# python3 tools/qmix.py goc.mp4 tachmau.mp4 ra.mp4 [r=18] [san=Y]
#   goc.mp4: clip gốc của Tú (720x1280);  tachmau.mp4: cùng clip đã qua qkey.py (360x1280, không pp, không cắt)
#   ghi thêm ra.mp4.json: số đo thân người theo mặt nạ AI (đỉnh đầu, chân, giữa) – không tính quạt/đuốc – để đặt cỡ nhân vật cố định
import subprocess, sys, json, numpy as np
from PIL import Image
from scipy import ndimage as nd
from rembg import remove, new_session
src, km, out = sys.argv[1:4]; A = sys.argv[4:]
R = next((int(x[2:]) for x in A if x.startswith('r=')), 18); SAN = next((int(x[4:]) for x in A if x.startswith('san=')), 0)
W, H = 360, 640
def rd(path, w, h, vf):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path, '-vf', vf, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(w * h * 3)
        if len(b) < w * h * 3: break
        yield np.frombuffer(b, np.uint8).reshape(h, w, 3)
ss = new_session('u2net_human_seg'); fr = []; meas = []
for f, k in zip(rd(src, W, H, f'scale={W}:{H}:flags=area,fps=24'), rd(km, W, H * 2, 'fps=24')):
    m = np.asarray(remove(Image.fromarray(f), session=ss, only_mask=True), np.float32) / 255.0
    m = np.clip((m - .08) / .84, 0, 1)
    lb, n = nd.label(m > .3)
    if n > 1:
        sz = nd.sum(np.ones_like(m), lb, range(1, n + 1)); big = lb == (np.argmax(sz) + 1)
        m[~(np.isin(lb, np.unique(lb[nd.binary_dilation(big, iterations=4) & (lb > 0)])) | (m <= .3))] = 0
    body = m > .5
    if body.sum() > 200:
        ys, xs = np.where(body); t, b = ys.min(), np.percentile(ys, 99.5); meas.append([float(t), float(b), float(np.median(xs[ys > b - 60]))])
    vung = nd.binary_dilation(body, iterations=R)  # vùng sát quanh người
    ka = k[H:, :, 0].astype(np.float32) / 255.0; kc = k[:H].astype(np.float32)
    ka = np.where(vung, ka, 0)
    if SAN: ka[SAN:] = np.where(body[SAN:], ka[SAN:], 0)
    a = np.maximum(m, ka)
    c = f.astype(np.float32); r, g, bl = c[..., 0], c[..., 1], c[..., 2]; lim = np.maximum(r, bl)
    c[..., 1] = np.where((m < .95) & (g > lim), lim + (g - lim) * m, g)  # khử xanh ở viền AI
    c = np.where((ka > m)[..., None], kc, c)                             # chỗ lấy theo tách màu: dùng màu đã khử xanh của qkey
    c = c * (a[..., None] > .02)
    fr.append(np.concatenate([np.clip(c, 0, 255).astype(np.uint8), np.repeat((a * 255).astype(np.uint8)[..., None], 3, -1)], 0))
e = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H*2}', '-r', '24', '-i', '-',
                      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
for x in fr: e.stdin.write(x.tobytes())
e.stdin.close(); e.wait()
M = np.median(np.array(meas), 0).tolist() if meas else None
json.dump({'body': M}, open(out + '.json', 'w')); print('ok', out, len(fr), M)
