#!/bin/bash
# Gom Đảo Toán 9 thành www/ chạy không cần mạng trong app iOS
set -e
cd "$(dirname "$0")"; rm -rf www; mkdir -p www/toan/font www/toan/katex; N=node_modules
cp ../cauhoi.js ../bosung.js ../kho.js ../lop8.js ../game.js app.js www/toan/
cp $N/@capacitor/core/dist/capacitor.js www/toan/
cp $N/katex/dist/katex.min.css $N/katex/dist/katex.min.js www/toan/katex/; cp -r $N/katex/dist/fonts www/toan/katex/fonts; rm -f www/toan/katex/fonts/*.ttf www/toan/katex/fonts/*.woff
for f in "baloo-2 600 800" "be-vietnam-pro 400 600 700"; do set -- $f; for w in ${@:2}; do cat $N/@fontsource/$1/$w.css; cp $N/@fontsource/$1/files/*-$w-normal.woff2 www/toan/font/; done; done | sed -E 's#, *url\([^)]*\.woff\) format\([^)]*\)##g; s#\./files/##g' > www/toan/font/font.css
python3 - <<'PY'
import re
s=open('../index.html',encoding='utf-8').read()
s=re.sub(r'<link[^>]+fonts\.googleapis\.com[^>]*>\n?','<link rel="stylesheet" href="font/font.css">\n',s)
s=s.replace('https://cdn.jsdelivr.net/npm/katex@0.16.21/dist/','katex/')
s=re.sub(r'<meta name="claude:search"[^>]*>\n?','',s)
s=re.sub(r'\.js\?v=\d+"','.js"',s)
s=s.replace('<script src="cauhoi.js">','<script src="capacitor.js"></script>\n<script src="app.js"></script>\n<script src="cauhoi.js">',1)
assert 'http' not in s.replace('http-equiv',''),'còn link ngoài'
assert 'app.js' in s
open('www/toan/index.html','w',encoding='utf-8').write(s)
PY
cat > www/index.html <<'H'
<!doctype html><html lang="vi"><meta charset="utf-8"><title>Đảo Toán 9</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>html,body{margin:0;background:#19b5c9}</style><script src="toan/capacitor.js"></script><script>
(async () => { try { const { value } = await Promise.race([Capacitor.registerPlugin('Preferences').get({ key: 'toan9' }), new Promise(r => setTimeout(() => r({}), 2500))]); if (value) { let cu = 0; try { cu = JSON.parse(localStorage.getItem('toan9') || '{}').t || 0; } catch (e) {} if ((JSON.parse(value).t || 0) > cu) localStorage.setItem('toan9', value); } } catch (e) {} location.replace('toan/index.html'); })();
</script></html>
H
du -sh www
