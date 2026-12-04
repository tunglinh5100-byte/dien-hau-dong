/* Dựng pl/zh.json (bảng chữ tiếng Trung cho web game) từ:
   - tools/zh-ui.json: chữ giao diện, câu hỏi Q&A (tiếng Việt: tiếng Trung) — thêm câu mới vào đây
   - bangtin.js + bangtin-zh.js: sự tích (ghép từng dòng), tên bước BUOC_ZH
   Chạy: node tools/zh-game.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '..');
const w = {}; for (const f of ['bangtin.js', 'bangtin-zh.js']) vm.runInNewContext(fs.readFileSync(path.join(R, f), 'utf8'), { window: w });
const D = JSON.parse(fs.readFileSync(path.join(__dirname, 'zh-ui.json'), 'utf8'));
Object.assign(D, w.BUOC_ZH || {});
const A = w.BANG_TIN, B = w.BANG_TIN_ZH;
for (const k of Object.keys(A)) { const a = A[k], b = B[k]; if (Array.isArray(a) && Array.isArray(b)) a.forEach((x, i) => { if (b[i]) D[x] = b[i]; }); else if (typeof a === 'string' && typeof b === 'string') D[a] = b; }
fs.writeFileSync(path.join(R, 'pl/zh.json'), JSON.stringify(D));
console.log('pl/zh.json:', Object.keys(D).length, 'câu');
