# Sửa clip đã tách nền (360x1280: trên màu, dưới alpha):
#  lo  = lấp lỗ bên trong (lá cờ bị trong suốt một phần)
#  vun = bỏ mảnh vụn nhỏ rời (khói xanh còn sót)
#  mot  = chỉ giữ bóng người lớn nhất
#  san=Y  = bỏ bóng xanh lá trên sàn từ dòng Y trở xuống
#  dac=N = lấp đặc áo xanh lá bị tách mất trong bóng người
# python3 tools/qfix.py vao.mp4 ra.mp4 [lo] [vun=400]
import subprocess, numpy as np, sys
from scipy import ndimage as nd
src, out = sys.argv[1], sys.argv[2]; A = sys.argv[3:]
LO = 'lo' in A; SAN = next((int(x[4:]) for x in A if x.startswith('san=')), 0);  SD = next((int(x[3:]) for x in A if x.startswith("sd=")), 25); SG = next((int(x[3:]) for x in A if x.startswith("sg=")), 70); MOT = 'mot' in A; DAC = next((int(x[4:]) for x in A if x.startswith('dac=')), 0); VUN = next((int(x[4:]) for x in A if x.startswith('vun=')), 0)
W, H = 360, 640
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
e = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H*2}', '-r', '24', '-i', '-',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
n = 0
while True:
    b = p.stdout.read(W*H*2*3)
    if len(b) < W*H*2*3: break
    f = np.frombuffer(b, np.uint8).reshape(H*2, W, 3).copy(); c = f[:H]; a = f[H:, :, 0].astype(np.float32)
    if VUN:
        lb, k = nd.label(a > 4)
        if k:
            sz = nd.sum(np.ones_like(a), lb, range(1, k+1)); bo = np.isin(lb, np.where(sz < VUN)[0] + 1)
            a[bo] = 0; c[bo] = 0
    if SAN:  # bóng xanh lá trên sàn dưới chân (áo xanh lá): từ dòng SAN trở xuống bỏ điểm xanh lá
        cc = c[SAN:].astype(int); d = cc[..., 1] - np.maximum(cc[..., 0], cc[..., 2]); bo = (d > SD) & (cc[..., 1] > SG)
        a[SAN:][bo] = 0; c[SAN:][bo] = 0
    if MOT:  # chỉ giữ bóng người lớn nhất (và mảnh dính sát nó: đuốc, quạt), bỏ vệt phông loang
        lb, k = nd.label(a > 4)
        if k > 1:
            sz = nd.sum(np.ones_like(a), lb, range(1, k+1)); big = lb == (np.argmax(sz) + 1)
            near = nd.binary_dilation(big, iterations=6); keep = np.isin(lb, np.unique(lb[near & (lb > 0)]))
            a[~keep] = 0; c[~keep] = 0
    if LO:
        full = nd.binary_fill_holes(a > 128); hole = full & (a < 250) & (c.max(-1) > 50)
        a[hole] = 255
    if DAC:  # áo xanh lá trên phông xanh: lấp đặc phần áo bị tách mất bên trong bóng người (đóng lỗ bằng nhân DAC điểm ảnh)
        m = nd.binary_closing(a > 128, structure=np.ones((3, 3), bool), iterations=DAC); m = nd.binary_fill_holes(m)
        g = m & (a < 250) & (c.max(-1) > 25); a[g] = 255
    f[H:] = np.clip(a, 0, 255).astype(np.uint8)[..., None]
    e.stdin.write(f.tobytes()); n += 1
e.stdin.close(); e.wait(); print('ok', out, n)
