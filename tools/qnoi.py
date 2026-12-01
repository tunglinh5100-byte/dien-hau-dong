# Ghép các đoạn của một clip đã tách nền (bỏ đoạn quay mặt ra) thành vòng lặp liền mạch, hoà hình giữa các đoạn
# python3 tools/qnoi.py vao.mp4 ra.mp4 a0-a1 b0-b1 [...]   (giây; cuối cùng hoà về đầu đoạn 1 để lặp không giật)
import subprocess, sys
src, out, segs = sys.argv[1], sys.argv[2], [tuple(map(float, s.split('-'))) for s in sys.argv[3:]]
X = .4
segs = segs + [(segs[0][0], segs[0][0] + X + .05)]
f = []; prev = None; lens = []
for i, (a, b) in enumerate(segs): f.append(f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS,fps=24[s{i}]'); lens.append(b - a)
cur, tot = 's0', lens[0]
for i in range(1, len(segs)):
    f.append(f'[{cur}][s{i}]xfade=transition=fade:duration={X}:offset={tot - X:.3f}[x{i}]'); cur = f'x{i}'; tot += lens[i] - X
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex', ';'.join(f), '-map', f'[{cur}]', '-c:v', 'libx264', '-preset', 'veryfast',
                '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], check=True)
print('ok', out, round(tot, 2))
