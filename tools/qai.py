# Tách nền bằng AI (rembg u2net_human_seg) – dùng khi áo cùng màu phông (Lê Mại áo xanh lá)
# hoặc khi muốn bỏ hiệu ứng phát sáng/hạt lấp lánh quanh người (chỉ giữ người + đồ cầm tay).
# python3 tools/qai.py vao.mp4 ra.mp4 [pp] [t0=giây] [t1=giây]
# Ra: 360x1280 (trên màu, dưới alpha) như qkey.py. Cần: pip install "rembg[cpu]" (miễn phí, tải model ~170MB từ GitHub lần đầu)
import subprocess, sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
from rembg import remove, new_session
src, out = sys.argv[1], sys.argv[2]; A = sys.argv[3:]
def opt(k, d):
    for x in A:
        if x.startswith(k + '='): return float(x[len(k)+1:])
    return d
PP = 'pp' in A; T0 = opt('t0', 0.0); T1 = opt('t1', 99.0)
W, H = 360, 640
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', str(T0), '-to', str(T1), '-i', src, '-vf', f'scale={W}:{H}:flags=area,fps=24',
                      '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
ss = new_session('u2net_human_seg'); fr = []
while True:
    b = p.stdout.read(W*H*3)
    if len(b) < W*H*3: break
    f = np.frombuffer(b, np.uint8).reshape(H, W, 3)
    m = np.asarray(remove(Image.fromarray(f), session=ss, only_mask=True), np.float32) / 255.0
    m = np.clip((m - .08) / .84, 0, 1)
    lb, k = nd.label(m > .3)  # chỉ giữ bóng người lớn nhất (+ mảnh dính sát)
    if k > 1:
        sz = nd.sum(np.ones_like(m), lb, range(1, k+1)); big = lb == (np.argmax(sz) + 1)
        keep = np.isin(lb, np.unique(lb[nd.binary_dilation(big, iterations=4) & (lb > 0)])) | (m <= .3)
        m[~keep] = 0
    c = f.astype(np.float32); r, g, bl = c[..., 0], c[..., 1], c[..., 2]
    edge = m < .95  # khử ánh xanh lá chỉ ở viền (giữ màu áo xanh lá bên trong)
    lim = np.maximum(r, bl); g2 = np.where(edge & (g > lim), lim + (g - lim) * m, g); c[..., 1] = g2
    c = c * (m[..., None] > .02)
    fr.append(np.concatenate([np.clip(c, 0, 255).astype(np.uint8), np.repeat((m * 255).astype(np.uint8)[..., None], 3, -1)], 0))
if PP: fr = fr + fr[-2:0:-1]
e = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H*2}', '-r', '24', '-i', '-',
                      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
for x in fr: e.stdin.write(x.tobytes())
e.stdin.close(); e.wait(); print('ok', out, len(fr), round(len(fr) / 24, 2))
