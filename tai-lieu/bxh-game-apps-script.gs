// Bảng xếp hạng web game "Đền Diễn xướng hầu đồng" -> Google Sheet
// Cách cài (1 lần, khoảng 3 phút):
// 1. Mở https://script.google.com -> Dự án mới -> xoá hết, dán toàn bộ file này -> Lưu (đặt tên "BXH web game").
// 2. Chọn hàm "caiDat" -> bấm Chạy -> cấp quyền. Nhật ký thực thi sẽ hiện link Google Sheet vừa tạo.
// 3. Triển khai -> Tuỳ chọn triển khai mới -> loại "Ứng dụng web":
//      Thực thi với tư cách: Tôi · Người có quyền truy cập: Bất kỳ ai -> Triển khai.
// 4. Sao chép "URL ứng dụng web" (dạng https://script.google.com/macros/s/.../exec) gửi lại cho Tường Vy.
//
// Sheet "DiemTungPhong": mỗi lần chơi xong một đền ghi 1 dòng.
// Sheet "BangXepHang": tự cộng điểm theo tên người chơi (công thức QUERY), web đọc bảng này qua doGet.

const COT = ['thoiGian', 'ten', 'gia', 'giaTen', 'diem', 'loc', 'dung', 'nhiemVu', 'bay', 'nguon'];
const TIEU_DE = ['Thời gian', 'Người chơi', 'Mã giá', 'Đền / giá hầu', 'Điểm', 'Lộc', 'Trả lời đúng', 'Điểm nhiệm vụ', 'Nhặt phải bẫy', 'Chơi từ'];

function ss_() {
  const pr = PropertiesService.getScriptProperties();
  let id = pr.getProperty('SHEET_ID'), ss;
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; } }
  if (!ss) { ss = SpreadsheetApp.create('Bảng xếp hạng web game Diễn xướng hầu đồng'); pr.setProperty('SHEET_ID', ss.getId()); }
  let sh = ss.getSheetByName('DiemTungPhong');
  if (!sh) { sh = ss.getSheets()[0]; sh.setName('DiemTungPhong'); sh.getRange(1, 1, 1, TIEU_DE.length).setValues([TIEU_DE]).setFontWeight('bold'); sh.setFrozenRows(1); }
  let bx = ss.getSheetByName('BangXepHang');
  if (!bx) {
    bx = ss.insertSheet('BangXepHang');
    bx.getRange('A1').setFormula("=QUERY(DiemTungPhong!A:J;\"select B, sum(E), sum(F), sum(G), count(B) where B is not null group by B order by sum(E) desc label B 'Người chơi', sum(E) 'Tổng điểm', sum(F) 'Tổng lộc', sum(G) 'Trả lời đúng', count(B) 'Số đền đã chơi'\";1)");
  }
  return ss;
}

function caiDat() { Logger.log('Google Sheet: ' + ss_().getUrl()); }

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const r = JSON.parse(e.postData.contents || '{}');
    const ten = String(r.ten || '').trim().slice(0, 30); if (!ten) return ContentService.createTextOutput('thieu ten');
    // 09/12 (mail anh Tú): chống gửi điểm ảo liên tục. Mỗi tên tối đa 1 lần / 15 giây; cả bảng tối đa 60 lần / phút.
    const c = CacheService.getScriptCache(), kTen = 'bxh_t_' + Utilities.base64EncodeWebSafe(ten), kPhut = 'bxh_p_' + Math.floor(Date.now() / 60000);
    if (c.get(kTen)) return ContentService.createTextOutput('cham lai');
    const soPhut = +(c.get(kPhut) || 0); if (soPhut >= 60) return ContentService.createTextOutput('qua nhieu');
    c.put(kTen, '1', 15); c.put(kPhut, String(soPhut + 1), 120);
    const so = (v, max) => Math.max(-100, Math.min(max, Math.round(+v || 0)));
    const dong = [new Date(), ten, String(r.gia || '').slice(0, 20), String(r.giaTen || '').slice(0, 60), so(r.diem, 300), so(r.loc, 200), so(r.dung, 10), so(r.nhiemVu, 100), so(r.bay, 50), String(r.nguon || '').slice(0, 60)]
      .map(v => typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v); // không để Sheet hiểu chữ thành công thức
    ss_().getSheetByName('DiemTungPhong').appendRow(dong);
    return ContentService.createTextOutput('ok');
  } finally { lock.releaseLock(); }
}

// Bộ câu hỏi Q&A chị Quỳnh soạn: tab "Q&A" trong Google Sheet "Kịch bản giá hầu" (sửa trên Sheet là game đọc ngay)
const HOI_SHEET = '12rsT5c_jzCNcXmyAc-Xy6ksmXjBfic_QuYQwO3cYD2g';
function hoi_() { const v = SpreadsheetApp.openById(HOI_SHEET).getSheetByName('Q&A').getDataRange().getDisplayValues().slice(1); let gia = ''; const out = [];
  v.forEach(r => { if (String(r[0]).trim()) gia = String(r[0]).trim(); const cau = String(r[1] || '').trim(), dap = String(r[5] || '').trim().toUpperCase(); if (!cau || !/^[ABC]$/.test(dap)) return; out.push({ gia, cau, a: [r[2], r[3], r[4]].map(x => String(x).trim()), dung: 'ABC'.indexOf(dap) }); });
  return out; }
function doGet(e) {
  if (e && e.parameter && e.parameter.hoi) return ContentService.createTextOutput(JSON.stringify(hoi_())).setMimeType(ContentService.MimeType.JSON);
  const top = Math.min(50, +(e && e.parameter && e.parameter.top) || 10);
  SpreadsheetApp.flush();
  const v = ss_().getSheetByName('BangXepHang').getDataRange().getValues().slice(1).filter(r => r[0] !== '' && r[0] != null).slice(0, top)
    .map(r => ({ ten: String(r[0]), diem: +r[1] || 0, loc: +r[2] || 0, dung: +r[3] || 0, phong: +r[4] || 0 }));
  return ContentService.createTextOutput(JSON.stringify(v)).setMimeType(ContentService.MimeType.JSON);
}
