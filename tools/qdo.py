# Đo thân người (không tính quạt, đuốc, khói) bằng mặt nạ AI trên 10 khung của clip gốc – để đặt cỡ nhân vật cố định
# python3 tools/qdo.py clip_goc.mp4 [t0] [t1]  → in [đỉnh đầu, chân, giữa] theo hệ 360x640
import subprocess, sys, json, numpy as np
from PIL import Image
from rembg import remove, new_session
src = sys.argv[1]; t0 = float(sys.argv[2]) if len(sys.argv) > 2 else 0; t1 = float(sys.argv[3]) if len(sys.argv) > 3 else None
d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src])); t1 = min(t1 or d, d)
ss = new_session('u2net_human_seg'); res = []
for i in range(10):
    t = t0 + (t1 - t0) * (i + .5) / 10
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', src, '-frames:v', '1', '-vf', 'scale=360:640:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'])
    m = np.asarray(remove(Image.fromarray(np.frombuffer(raw, np.uint8).reshape(640, 360, 3)), session=ss, only_mask=True)) > 128
    if m.sum() < 200: continue
    ys, xs = np.where(m); b = np.percentile(ys, 99.5); res.append([ys.min(), b, np.median(xs[ys > b - 60])])
print(json.dumps([round(float(x), 1) for x in np.median(np.array(res), 0)]))
