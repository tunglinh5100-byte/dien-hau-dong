#!/bin/bash
# Gom bản /ho (Hô Năm Mười) thành thư mục www/ chạy trong app iOS
set -e
cd "$(dirname "$0")"; R=../..
rm -rf www && mkdir -p www/ho www/ship/mp www/font
cp $R/ho/index.html www/ho/index.html
python3 $R/ho/gen_en.py >/dev/null && cp $R/ho/en.html www/ho/en.html
cp -r $R/ho/tieng www/ho/tieng; cp -r $R/ho/vy www/ho/vy; [ -d $R/ho/tieng_en ] && cp -r $R/ho/tieng_en www/ho/tieng_en
cp -r $R/ship/mp/vision_bundle.mjs $R/ship/mp/wasm www/ship/mp/
[ -n "$SKIP_MODEL" ] || curl -sSfL -o www/ship/mp/hand_landmarker.task https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task
F=node_modules/@fontsource/be-vietnam-pro
mkdir -p www/font/files && cp $F/files/*-{600,800,900}-normal.woff2 www/font/files/
cat $F/600.css $F/800.css $F/900.css | sed -E 's#, *url\([^)]*\.woff\) format\([^)]*\)##g' > www/font/be.css
sed -i.bak -e 's#\./files/#files/#g' www/font/be.css && rm -f www/font/be.css.bak
python3 - <<'PY'
import re
for p in ['www/ho/index.html','www/ho/en.html']:
  s=open(p,encoding='utf-8').read()
  s=s.replace("'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task'","new URL('../ship/mp/hand_landmarker.task', location.href).href")
  s=re.sub(r'<link[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>','',s)
  s=s.replace('</head>','<link rel="stylesheet" href="../font/be.css"></head>',1)
  assert 'storage.googleapis.com' not in s and 'fonts.googleapis' not in s, 'còn link ngoài'
  open(p,'w',encoding='utf-8').write(s)
PY
cat > www/index.html <<'H'
<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>html,body{margin:0;background:#062a28}</style><script>var L=(localStorage.getItem('ho_lang')||navigator.language||'vi').toLowerCase();location.replace(L.indexOf('vi')===0?'ho/index.html':'ho/en.html')</script>
H
echo "www xong:"; du -sh www
