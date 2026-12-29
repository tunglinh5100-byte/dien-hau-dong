// SỔ SAO game "Lễ Tạ Cuối Năm" -> Google Sheet (29/12 anh Linh: mỗi việc 1 sao, thả 200 tim 1 sao; sau này đi chợ trả bằng sao)
// Cách cài (1 lần, khoảng 3 phút):
// 1. Mở https://script.google.com -> Dự án mới -> xoá hết, dán toàn bộ file này -> Lưu (đặt tên "Sổ sao Lễ Tạ Cuối Năm").
// 2. Chọn hàm "caiDat" -> bấm Chạy -> cấp quyền (Sheet "Sổ sao – Lễ Tạ Cuối Năm" Tường Vy đã tạo sẵn trong Drive anh Linh).
// 3. Triển khai -> Tuỳ chọn triển khai mới -> loại "Ứng dụng web":
//      Thực thi với tư cách: Tôi · Người có quyền truy cập: Bất kỳ ai -> Triển khai.
// 4. Sao chép "URL ứng dụng web" (dạng https://script.google.com/macros/s/.../exec) gửi lại cho Tường Vy.
//
// Sheet "NhatKy": mỗi lần ai được sao ghi 1 dòng (thời gian, người chơi, số sao, việc, chuyến, đền).
// Sheet "TongSao": tự cộng sao theo người chơi (công thức QUERY). Sau này chợ trừ sao thì ghi dòng số sao âm vào NhatKy.

const TIEU_DE = ['Thời gian', 'Người chơi', 'Số sao', 'Việc', 'Chuyến', 'Đền'];

function ss_() {
  const pr = PropertiesService.getScriptProperties();
  let id = pr.getProperty('SHEET_ID') || '1UV8SQZ7qjAMjZjVWnjojC1Cdwqd5a_7yPO0k311IiQo' /* Sheet tạo sẵn 29/12 */, ss;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; } }
  if (!ss) { ss = SpreadsheetApp.create('Sổ sao – Lễ Tạ Cuối Năm'); pr.setProperty('SHEET_ID', ss.getId()); }
  let sh = ss.getSheetByName('NhatKy');
  if (!sh) { sh = ss.getSheets()[0]; sh.setName('NhatKy'); sh.getRange(1, 1, 1, TIEU_DE.length).setValues([TIEU_DE]).setFontWeight('bold'); sh.setFrozenRows(1); }
  let t = ss.getSheetByName('TongSao');
  if (!t) { t = ss.insertSheet('TongSao'); t.getRange('A1').setFormula("=QUERY(NhatKy!A:F;\"select B, sum(C) where B is not null group by B order by sum(C) desc label B 'Người chơi', sum(C) 'Tổng sao'\";1)"); }
  return ss;
}

function caiDat() { Logger.log('Google Sheet: ' + ss_().getUrl()); }

const sach_ = v => typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v; // không để Sheet hiểu chữ thành công thức

// game gửi lên 1 mảng [{ ten, sao, viec, chuyen, den }]
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    let ds = JSON.parse(e.postData.contents || '[]'); if (!Array.isArray(ds)) ds = [ds];
    const now = new Date();
    const dong = ds.slice(0, 200).map(r => [now, String(r.ten || '').trim().slice(0, 40), Math.max(-1000, Math.min(1000, Math.round(+r.sao || 0))), String(r.viec || '').slice(0, 30), String(r.chuyen || '').slice(0, 10), String(r.den || '').slice(0, 80)].map(sach_)).filter(r => r[1] && r[2]);
    if (dong.length) { const sh = ss_().getSheetByName('NhatKy'); sh.getRange(sh.getLastRow() + 1, 1, dong.length, TIEU_DE.length).setValues(dong); }
    return ContentService.createTextOutput('ok ' + dong.length);
  } finally { lock.releaseLock(); }
}

// game đọc tổng sao từng người khi mở trang (để đổi máy không mất sao)
function doGet() {
  SpreadsheetApp.flush();
  const o = {}; ss_().getSheetByName('TongSao').getDataRange().getValues().slice(1).forEach(r => { if (r[0] !== '' && r[0] != null) o[String(r[0])] = +r[1] || 0; });
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
