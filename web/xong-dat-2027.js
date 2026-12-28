/* Mũi 1 & Mũi 2 — Tết Đinh Mùi 2027:
   1. /vi/xong-dat-xuat-hanh-2027/ (Pure-JS Viral Tool + Static 12-Zodiac SEO Table)
   2. /vi/lich-mo-hoi-va-kieng-ky-di-le-dau-xuan-2027/ (Google Discover News/Guide Article) */
module.exports = function buildXongDat2027({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap }) {
  const ADELA_ORG = {
    '@type': 'Organization',
    '@id': 'https://adela.com.vn/#organization',
    name: 'ADELA Building JSC',
    url: 'https://adela.com.vn/'
  };

  /* ===================== MŨI 1: /vi/xong-dat-xuat-hanh-2027/ ===================== */
  const TU_XD = '/vi/xong-dat-xuat-hanh-2027/';
  const URL_XD = DOM + TU_XD;
  const COVER_XD = '/web/img/uploads/bai6-offerings-tray.webp';
  const TITLE_XD = 'Tra Cứu Tuổi Xông Đất, Hướng Xuất Hành & Giờ Tốt Tết Đinh Mùi 2027 Theo Năm Sinh';
  const DESC_XD = 'Công cụ tra cứu miễn phí tuổi đẹp xông đất Tết Đinh Mùi 2027 (Thiên Hà Thủy, Mùng 1: Thứ Bảy 06/02/2027) theo năm sinh 1950–2010: xem ngay Can Chi, Mệnh, Top 6 tuổi hợp, hướng Hỷ Thần/Tài Thần, giờ Hoàng Đạo Mùng 1–3 và nút Copy gửi Zalo 1 chạm.';

  const ZODIAC_TABLE = [
    { chi: 'Tý', years: '1960, 1972, 1984, 1996', good: 'Bính Tý (1996), Mậu Tý (2008), Tân Hợi (1971), Ất Mão (1975), Kỷ Mão (1999)', temple: 'Đền Bà Chúa Kho (Bắc Ninh)', href: '/vi/van-khan/van-khan-den-ba-chua-kho-2027/' },
    { chi: 'Sửu', years: '1961, 1973, 1985, 1997', good: 'Kỷ Hợi (1959), Đinh Mão (1987), Quý Mão (1963), Canh Ngọ (1990), Tân Mùi (1991)', temple: 'Phủ Tây Hồ (Hà Nội)', href: '/vi/van-khan/van-khan-phu-tay-ho-2027/' },
    { chi: 'Dần', years: '1962, 1974, 1986, 1998', good: 'Canh Ngọ (1990), Mậu Ngọ (1978), Tân Hợi (1971), Ất Hợi (1995), Đinh Mão (1987)', temple: 'Đền Ông Hoàng Bảy (Bảo Hà)', href: '/vi/van-khan/van-khan-den-ong-hoang-bay-bao-ha-2027/' },
    { chi: 'Mão', years: '1963, 1975, 1987, 1999', good: 'Quý Hợi (1983), Ất Hợi (1995), Tân Mùi (1991), Kỷ Mùi (1979), Nhâm Ngọ (2002)', temple: 'Phủ Dầy (Nam Định)', href: '/vi/van-khan/van-khan-phu-day-nam-dinh-2027/' },
    { chi: 'Thìn', years: '1964, 1976, 1988, 2000', good: 'Canh Ngọ (1990), Nhâm Ngọ (2002), Tân Hợi (1971), Quý Hợi (1983), Ất Mão (1975)', temple: 'Đền Cửa Ông (Quảng Ninh)', href: '/vi/van-khan/van-khan-den-cua-ong-2027/' },
    { chi: 'Tỵ', years: '1965, 1977, 1989, 2001', good: 'Canh Ngọ (1990), Tân Mùi (1991), Ất Mão (1975), Kỷ Mão (1999), Nhâm Ngọ (2002)', temple: 'Đền Ông Hoàng Mười (Nghệ An)', href: '/vi/van-khan/van-khan-den-ong-hoang-muoi-2027/' },
    { chi: 'Ngọ', years: '1966, 1978, 1990, 2002', good: 'Tân Mùi (1991), Kỷ Mùi (1979), Đinh Mão (1987), Quý Hợi (1983), Ất Hợi (1995)', temple: 'Đền Mẫu Đồng Đăng (Lạng Sơn)', href: '/vi/van-khan/van-khan-den-mau-dong-dang-2027/' },
    { chi: 'Mùi', years: '1967, 1979, 1991, 2003', good: 'Canh Ngọ (1990), Nhâm Ngọ (2002), Quý Hợi (1983), Ất Hợi (1995), Đinh Mão (1987)', temple: 'Phủ Dầy (Nam Định)', href: '/vi/van-khan/van-khan-phu-day-nam-dinh-2027/' },
    { chi: 'Thân', years: '1968, 1980, 1992, 2004', good: 'Tân Hợi (1971), Quý Hợi (1983), Kỷ Mão (1999), Tân Mùi (1991), Canh Ngọ (1990)', temple: 'Đền Sòng Sơn (Thanh Hóa)', href: '/vi/van-khan/van-khan-den-song-son-2027/' },
    { chi: 'Dậu', years: '1969, 1981, 1993, 2005', good: 'Kỷ Mùi (1979), Tân Mùi (1991), Quý Hợi (1983), Ất Hợi (1995), Mậu Ngọ (1978)', temple: 'Đền Bắc Lệ (Lạng Sơn)', href: '/vi/van-khan/van-khan-den-bac-le-2027/' },
    { chi: 'Tuất', years: '1970, 1982, 1994, 2006', good: 'Canh Ngọ (1990), Mậu Ngọ (1978), Đinh Mão (1987), Ất Mão (1975), Quý Hợi (1983)', temple: 'Đền Chúa Thác Bờ (Hòa Bình)', href: '/vi/van-khan/van-khan-den-chua-thac-bo-2027/' },
    { chi: 'Hợi', years: '1971, 1983, 1995, 2007', good: 'Đinh Mão (1987), Kỷ Mão (1999), Tân Mùi (1991), Quý Mùi (2003), Canh Ngọ (1990)', temple: 'Phủ Tây Hồ (Hà Nội)', href: '/vi/van-khan/van-khan-phu-tay-ho-2027/' }
  ];

  const FAQS_XD = [
    { q: 'Năm 2027 là năm con gì, mệnh gì?', a: 'Năm 2027 là năm Đinh Mùi (con Dê), nạp âm Thiên Hà Thủy (nước trên trời). Mùng 1 Tết Đinh Mùi 2027 rơi vào Thứ Bảy, ngày 06/02/2027 Dương lịch.' },
    { q: 'Mùng 1 Tết Đinh Mùi 2027 (06/02/2027) xuất hành hướng nào đẹp nhất?', a: 'Ngày Mùng 1 (Bính Thìn, Kim Quỹ Hoàng Đạo): Hỷ Thần ở hướng Tây Nam (ưu tiên đi cầu bình an, niềm vui), Tài Thần ở hướng Chính Đông. Giờ Hoàng Đạo sáng đẹp nhất là giờ Thìn (07h00–08h59) và giờ Tỵ (09h00–10h59).' },
    { q: 'Chọn người xông đất Tết 2027 quan trọng nhất điều gì?', a: 'Theo dân gian, ưu tiên người hợp Tam hợp Hợi–Mão–Mùi hoặc Lục hợp Ngọ–Mùi, tránh Tứ hành xung Thìn–Tuất–Sửu–Mùi. Tuy nhiên, quan trọng hơn cả là người tính tình vui vẻ, xởi lởi, sống thiện lành và mang năng lượng tích cực đến gia đình.' },
    { q: 'Gia chủ có thể tự xông đất nhà mình không?', a: 'Hoàn toàn được. Rất nhiều gia đình hiện đại chọn người trụ cột hoặc con cái trong nhà bước ra ngoài từ trước Giao thừa rồi quay về chúc Tết đầu năm để chủ động và ấm cúng.' }
  ];

  const ldXd = ldTag({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebApplication', '@id': URL_XD + '#app', name: TITLE_XD, description: DESC_XD, url: URL_XD, applicationCategory: 'LifestyleApplication', operatingSystem: 'All', inLanguage: HL.vi, isAccessibleForFree: true, image: abs(COVER_XD), publisher: ADELA_ORG, about: THUC_THE },
      ADELA_ORG,
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home('vi') },
        { '@type': 'ListItem', position: 2, name: 'Đi Lễ Đầu Năm 2027', item: DOM + '/vi/di-le-dau-nam-2027/' },
        { '@type': 'ListItem', position: 3, name: 'Xông đất & Xuất hành 2027', item: URL_XD }
      ] },
      { '@type': 'FAQPage', mainEntity: FAQS_XD.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    ]
  });

  const yearOpts = [];
  for (let y = 1950; y <= 2010; y++) yearOpts.push(`<option value="${y}"${y === 1990 ? ' selected' : ''}>${y}</option>`);
  const staticRows = ZODIAC_TABLE.map(r => `<tr><td><b>Tuổi ${esc(r.chi)}</b><br><small style="opacity:.8">${esc(r.years)}</small></td><td>${esc(r.good)}</td><td><a href="${rel(TU_XD, r.href)}">${esc(r.temple)}</a></td></tr>`).join('');
  const faqXdHtml = FAQS_XD.map(f => `<details style="background:rgba(36,16,16,.78);border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:12px 16px;margin-bottom:10px"><summary style="cursor:pointer;font-weight:600;color:#f6dc96">${esc(f.q)}</summary><p style="margin:8px 0 0;line-height:1.6">${esc(f.a)}</p></details>`).join('');

  const thanXd = `<article class="van">
<style>
.xd-box{background:rgba(28,12,11,.94);border:1px solid #e6b552;border-radius:16px;padding:20px;margin:16px 0 22px;box-shadow:0 10px 28px rgba(0,0,0,.35)}
.xd-ctrl{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:0 0 16px}
.xd-sel{background:#241010;color:#f6dc96;border:1px solid #e6b552;border-radius:10px;padding:10px 14px;font:700 1.05rem inherit;min-width:130px;cursor:pointer}
.xd-meta{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 14px}
.xd-pill{background:rgba(230,181,82,.14);border:1px solid rgba(230,181,82,.4);color:#f6dc96;border-radius:8px;padding:6px 11px;font-size:.9rem;font-weight:600}
.xd-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:10px 0 16px}
.xd-item{background:rgba(255,244,214,.05);border:1px solid rgba(230,181,82,.3);border-radius:12px;padding:12px 14px}
.xd-item b{color:#f6dc96;display:block;font-size:1rem;margin-bottom:3px}
.xd-item span{font-size:.87rem;color:#eadccd;line-height:1.45;display:block}
.xd-dir{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin:12px 0 16px}
.xd-dcard{background:rgba(56,18,16,.72);border:1px solid rgba(230,181,82,.32);border-radius:12px;padding:12px 14px;font-size:.9rem;line-height:1.55}
.xd-dcard b{color:#f6dc96;display:block;margin-bottom:4px}
.xd-ok{color:#f6dc96;font-size:.9rem;font-weight:600}
</style>
<p class="ngay"><a href="${rel(TU_XD, U.home('vi'))}">Đạo Mẫu</a> · <a href="${rel(TU_XD, '/vi/di-le-dau-nam-2027/')}">Đi Lễ Đầu Năm 2027</a> · Công cụ Xông đất &amp; Xuất hành</p>
<h1>${esc(TITLE_XD)}</h1>
<p><b>Tóm tắt nhanh (AEO):</b> Năm <b>2027 là Đinh Mùi (Thiên Hà Thủy)</b>, Mùng 1 Tết rơi vào <b>Thứ Bảy, 06/02/2027 DL</b>. Chọn năm sinh gia chủ bên dưới (1950–2010) để xem ngay <b>Top 6 tuổi đẹp xông đất</b>, <b>hướng Hỷ Thần / Tài Thần</b>, <b>Giờ Hoàng Đạo Mùng 1–3</b> và gợi ý đền phủ đi lễ đầu xuân — miễn phí, chạy 1 giây, gửi ngay qua Zalo cho gia đình.</p>

<section class="xd-box" aria-label="Công cụ tra cứu tuổi xông đất 2027">
  <div class="xd-ctrl">
    <label for="xd-year" style="font-weight:700;color:#f6dc96;font-size:1.02rem">Chọn năm sinh gia chủ:</label>
    <select id="xd-year" class="xd-sel">${yearOpts.join('')}</select>
    <button type="button" class="nut" id="xd-zalo" style="cursor:pointer">💬 Copy kết quả gửi Zalo / Gia đình 1 chạm</button>
    <span class="xd-ok" id="xd-ok"></span>
  </div>
  <div class="xd-meta" id="xd-meta"></div>
  <h2 style="margin:10px 0 8px;font-size:1.18rem;color:#f6dc96">Top 6 Tuổi Đẹp Xông Đất Năm Đinh Mùi 2027</h2>
  <div class="xd-list" id="xd-top"></div>
  <h2 style="margin:14px 0 8px;font-size:1.18rem;color:#f6dc96">Hướng Xuất Hành &amp; Giờ Hoàng Đạo Mùng 1 – Mùng 3 Tết 2027</h2>
  <div class="xd-dir">
    <div class="xd-dcard"><b>Mùng 1 Tết (Thứ Bảy, 06/02/2027)</b>Ngày Bính Thìn · Kim Quỹ Hoàng Đạo<br>🙏 Hỷ Thần: <b>Tây Nam</b> · 💰 Tài Thần: <b>Chính Đông</b><br>⏰ Giờ đẹp: <b>Dần (03–05h), Thìn (07–09h), Tỵ (09–11h)</b>, Thân (15–17h), Dậu (17–19h), Hợi (21–23h)</div>
    <div class="xd-dcard"><b>Mùng 2 Tết (Chủ Nhật, 07/02/2027)</b>Ngày Đinh Tỵ<br>🙏 Hỷ Thần: <b>Chính Nam</b> · 💰 Tài Thần: <b>Chính Đông</b><br>⏰ Giờ đẹp: Sửu (01–03h), <b>Thìn (07–09h), Ngọ (11–13h)</b>, Mùi (13–15h), Tuất (19–21h), Hợi (21–23h)</div>
    <div class="xd-dcard"><b>Mùng 3 Tết (Thứ Hai, 08/02/2027)</b>Ngày Mậu Ngọ<br>🙏 Hỷ Thần: <b>Đông Nam</b> · 💰 Tài Thần: <b>Chính Nam</b><br>⏰ Giờ đẹp: Tý (23–01h), Sửu (01–03h), <b>Mão (05–07h), Ngọ (11–13h)</b>, Thân (15–17h), Dậu (17–19h)</div>
  </div>
  <p style="margin:8px 0 0;font-size:.95rem" id="xd-temple"></p>
</section>

<p style="background:rgba(230,181,82,.08);border-left:3px solid #e6b552;border-radius:8px;padding:12px 15px;font-size:.93rem"><b>Góc nhìn văn hóa (“Kính mà không mê — Tin mà vẫn tự chủ”):</b> Tục xông đất và xem hướng xuất hành là nét đẹp gửi gắm niềm vui, sự khởi đầu thuận hòa đầu năm. Thực tế, người mang lại “vía tốt” nhất chính là người sống tử tế, vui vẻ và chân thành — tuyệt đối không nên căng thẳng hay mê tín nếu không trùng tuổi.</p>

<div style="display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 22px">
  <a class="nut" href="${rel(TU_XD, '/vi/van-khan/')}">📚 Kho Văn Khấn Tết 2027 (14 bài) →</a>
  <a class="nut phu" href="${rel(TU_XD, '/vi/tra-cuu-di-le-2027/')}">Tra cứu đền theo mong cầu</a>
  <a class="nut phu" href="${rel(TU_XD, '/vi/lich-mo-hoi-va-kieng-ky-di-le-dau-xuan-2027/')}">Lịch mở hội &amp; 5 kiêng kỵ 2027</a>
  <a class="nut phu" href="${rel(TU_XD, '/vi/di-le-dau-nam-2027/')}">Cẩm nang đi lễ đầu năm</a>
</div>

<h2>Bảng Tra Nhanh Tuổi Xông Đất Tết Đinh Mùi 2027 Cho Đủ 12 Con Giáp</h2>
<p>Tra nhanh theo 12 con giáp (Tý đến Hợi) kèm gợi ý ngôi đền đi lễ đầu năm phù hợp:</p>
<div style="overflow-x:auto">
<table>
<thead><tr><th>Con giáp (Gia chủ)</th><th>Tuổi đẹp gợi ý xông đất 2027</th><th>Đền phủ gợi ý du xuân</th></tr></thead>
<tbody>${staticRows}</tbody>
</table>
</div>

<h2>Câu Hỏi Thường Gặp</h2>
${faqXdHtml}

<script>
(function(){
  var CAN = ['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ'];
  var CHI = ['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi'];
  var MENH_60 = {
    'Giáp Tý':'Hải Trung Kim','Ất Sửu':'Hải Trung Kim','Bính Dần':'Lư Trung Hỏa','Đinh Mão':'Lư Trung Hỏa','Mậu Thìn':'Đại Lâm Mộc','Kỷ Tỵ':'Đại Lâm Mộc',
    'Canh Ngọ':'Lộ Bàng Thổ','Tân Mùi':'Lộ Bàng Thổ','Nhâm Thân':'Kiếm Phong Kim','Quý Dậu':'Kiếm Phong Kim','Giáp Tuất':'Sơn Đầu Hỏa','Ất Hợi':'Sơn Đầu Hỏa',
    'Bính Tý':'Giản Hạ Thủy','Đinh Sửu':'Giản Hạ Thủy','Mậu Dần':'Thành Đầu Thổ','Kỷ Mão':'Thành Đầu Thổ','Canh Thìn':'Bạch Lạp Kim','Tân Tỵ':'Bạch Lạp Kim',
    'Nhâm Ngọ':'Dương Liễu Mộc','Quý Mùi':'Dương Liễu Mộc','Giáp Thân':'Tuyền Trung Thủy','Ất Dậu':'Tuyền Trung Thủy','Bính Tuất':'Ốc Thượng Thổ','Đinh Hợi':'Ốc Thượng Thổ',
    'Mậu Tý':'Tích Lịch Hỏa','Kỷ Sửu':'Tích Lịch Hỏa','Canh Dần':'Tùng Bách Mộc','Tân Mão':'Tùng Bách Mộc','Nhâm Thìn':'Trường Lưu Thủy','Quý Tỵ':'Trường Lưu Thủy',
    'Giáp Ngọ':'Sa Trung Kim','Ất Mùi':'Sa Trung Kim','Bính Thân':'Sơn Hạ Hỏa','Đinh Dậu':'Sơn Hạ Hỏa','Mậu Tuất':'Bình Địa Mộc','Kỷ Hợi':'Bình Địa Mộc',
    'Canh Tý':'Bích Thượng Thổ','Tân Sửu':'Bích Thượng Thổ','Nhâm Dần':'Kim Bạch Kim','Quý Mão':'Kim Bạch Kim','Giáp Thìn':'Phú Đăng Hỏa','Ất Tỵ':'Phú Đăng Hỏa',
    'Bính Ngọ':'Thiên Hà Thủy','Đinh Mùi':'Thiên Hà Thủy','Mậu Thân':'Đại Trạch Thổ','Kỷ Dậu':'Đại Trạch Thổ','Canh Tuất':'Thoa Xuyến Kim','Tân Hợi':'Thoa Xuyến Kim',
    'Nhâm Tý':'Tang Đố Mộc','Quý Sửu':'Tang Đố Mộc','Giáp Dần':'Đại Khê Thủy','Ất Mão':'Đại Khê Thủy','Bính Thìn':'Sa Trung Thổ','Đinh Tỵ':'Sa Trung Thổ',
    'Mậu Ngọ':'Thiên Thượng Hỏa','Kỷ Mùi':'Thiên Thượng Hỏa','Canh Thân':'Thạch Lựu Mộc','Tân Dậu':'Thạch Lựu Mộc','Nhâm Tuất':'Đại Hải Thủy','Quý Hợi':'Đại Hải Thủy'
  };
  var ELEM_MAP = { Kim:'Kim', Mộc:'Mộc', Thủy:'Thủy', Hỏa:'Hỏa', Thổ:'Thổ' };
  var SINH = { Kim:'Thủy', Thủy:'Mộc', Mộc:'Hỏa', Hỏa:'Thổ', Thổ:'Kim' };
  var KHAC = { Kim:'Mộc', Mộc:'Thổ', Thổ:'Thủy', Thủy:'Hỏa', Hỏa:'Kim' };
  var HOP_2027 = { 'Hợi':3, 'Mão':3, 'Ngọ':3, 'Mùi':2, 'Dần':1, 'Tỵ':1, 'Thân':1, 'Dậu':1, 'Tý':1 };
  var XUNG_2027 = { 'Sửu':1, 'Thìn':1, 'Tuất':1 };
  var TEMPLES = {
    'Tý':['Đền Bà Chúa Kho (Bắc Ninh)','/vi/van-khan/van-khan-den-ba-chua-kho-2027/'],
    'Sửu':['Phủ Tây Hồ (Hà Nội)','/vi/van-khan/van-khan-phu-tay-ho-2027/'],
    'Dần':['Đền Ông Hoàng Bảy — Bảo Hà (Lào Cai)','/vi/van-khan/van-khan-den-ong-hoang-bay-bao-ha-2027/'],
    'Mão':['Quần thể Phủ Dầy (Nam Định)','/vi/van-khan/van-khan-phu-day-nam-dinh-2027/'],
    'Thìn':['Đền Cửa Ông (Quảng Ninh)','/vi/van-khan/van-khan-den-cua-ong-2027/'],
    'Tỵ':['Đền Ông Hoàng Mười (Nghệ An)','/vi/van-khan/van-khan-den-ong-hoang-muoi-2027/'],
    'Ngọ':['Đền Mẫu Đồng Đăng (Lạng Sơn)','/vi/van-khan/van-khan-den-mau-dong-dang-2027/'],
    'Mùi':['Quần thể Phủ Dầy (Nam Định)','/vi/van-khan/van-khan-phu-day-nam-dinh-2027/'],
    'Thân':['Đền Sòng Sơn (Thanh Hóa)','/vi/van-khan/van-khan-den-song-son-2027/'],
    'Dậu':['Đền Bắc Lệ (Lạng Sơn)','/vi/van-khan/van-khan-den-bac-le-2027/'],
    'Tuất':['Đền Chúa Thác Bờ (Hòa Bình)','/vi/van-khan/van-khan-den-chua-thac-bo-2027/'],
    'Hợi':['Phủ Tây Hồ (Hà Nội)','/vi/van-khan/van-khan-phu-tay-ho-2027/']
  };
  function info(y){
    var can = CAN[y % 10], chi = CHI[y % 12], cc = can + ' ' + chi;
    var napAm = MENH_60[cc] || '';
    var parts = napAm.split(' ');
    var el = parts[parts.length - 1] || '';
    return { y:y, can:can, chi:chi, cc:cc, napAm:napAm, el:ELEM_MAP[el] || el };
  }
  function scoreGuest(host, g){
    if (XUNG_2027[g.chi]) return -99;
    if (g.y === host.y) return -5;
    var s = 0, reasons = [];
    if (g.chi === 'Ngọ') { s += 4; reasons.push('Lục hợp Ngọ–Mùi'); }
    else if (g.chi === 'Hợi' || g.chi === 'Mão') { s += 4; reasons.push('Tam hợp Hợi–Mão–Mùi'); }
    else if (g.chi === 'Mùi') { s += 2; reasons.push('Đồng tuổi năm Đinh Mùi'); }
    if (SINH[g.el] === host.el) { s += 3; reasons.push(g.el + ' sinh ' + host.el + ' (trợ gia chủ)'); }
    else if (g.el === host.el) { s += 2; reasons.push('Bình hòa mệnh ' + g.el); }
    else if (SINH[host.el] === g.el) { s += 1; }
    else if (KHAC[g.el] === host.el || KHAC[host.el] === g.el) { s -= 2; }
    if (g.el === 'Kim') { s += 2; reasons.push('Kim sinh Thủy (hợp năm 2027)'); }
    else if (g.el === 'Thủy') { s += 1; reasons.push('Hòa hợp Thiên Hà Thủy 2027'); }
    else if (g.el === 'Mộc') { s += 1; reasons.push('Thủy sinh Mộc (hanh thông)'); }
    if (HOP_2027[g.chi] === 3 && (host.chi === 'Sửu' || host.chi === 'Thìn' || host.chi === 'Tuất')) s += 2;
    if (!reasons.length) reasons.push('Hài hòa với năm Đinh Mùi');
    return { s: s, reasons: reasons.slice(0, 2).join(' · ') };
  }
  var sel = document.getElementById('xd-year');
  var ok = document.getElementById('xd-ok');
  var lastText = '';
  function render(y, push){
    var h = info(y);
    var cands = [];
    for (var gy = 1958; gy <= 2008; gy++){
      var g = info(gy);
      var r = scoreGuest(h, g);
      if (typeof r === 'object' && r.s >= 4) cands.push({ g: g, s: r.s, why: r.reasons });
    }
    cands.sort(function(a, b){ return b.s - a.s || a.g.y - b.g.y; });
    var picked = [], usedChi = {};
    for (var i = 0; i < cands.length && picked.length < 6; i++){
      var key = cands[i].g.chi + '_' + cands[i].g.el;
      if (usedChi[key]) continue;
      usedChi[key] = true;
      picked.push(cands[i]);
    }
    document.getElementById('xd-meta').innerHTML =
      '<span class="xd-pill">Gia chủ: ' + h.y + ' — ' + h.cc + '</span>' +
      '<span class="xd-pill">Mệnh: ' + h.napAm + ' (' + h.el + ')</span>' +
      '<span class="xd-pill">Năm 2027: Đinh Mùi (Thiên Hà Thủy)</span>';
    document.getElementById('xd-top').innerHTML = picked.map(function(p, idx){
      return '<div class="xd-item"><b>#' + (idx+1) + ' · ' + p.g.cc + ' (' + p.g.y + ')</b><span>Mệnh: ' + p.g.napAm + '<br>' + p.why + '</span></div>';
    }).join('');
    var tp = TEMPLES[h.chi];
    document.getElementById('xd-temple').innerHTML = '⛩ <b style="color:#f6dc96">Gợi ý đền phủ đi lễ đầu năm cho tuổi ' + h.chi + ':</b> <a href="' + tp[1] + '" style="color:#f6dc96;text-decoration:underline">' + tp[0] + '</a> · <a href="/vi/tra-cuu-di-le-2027/" style="color:#eadccd;text-decoration:underline">Tra cứu thêm 10 đền phủ</a>';
    ok.textContent = '';
    var shareUrl = location.origin + location.pathname + '?nam=' + h.y;
    lastText = 'Tra cứu Xông Đất Tết Đinh Mùi 2027 (Mùng 1: 06/02/2027)\nGia chủ: ' + h.y + ' (' + h.cc + ' — ' + h.napAm + ')\n\nTop tuổi đẹp xông đất:\n' +
      picked.map(function(p, i){ return (i+1) + '. ' + p.g.cc + ' (' + p.g.y + ') — ' + p.why; }).join('\n') +
      '\n\nHướng xuất hành Mùng 1: Hỷ Thần Tây Nam · Tài Thần Chính Đông\nGiờ đẹp sáng Mùng 1: Thìn (07–09h), Tỵ (09–11h)\nĐền gợi ý: ' + tp[0] +
      '\n\nXem chi tiết cho năm sinh của bạn: ' + shareUrl;
    if (push && history.replaceState) history.replaceState(null, '', '?nam=' + h.y);
  }
  function cp(s){
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(s).then(function(){ ok.textContent = '✓ Đã copy kết quả gửi Zalo!'; }).catch(function(){ fb(s); });
    } else fb(s);
  }
  function fb(s){
    var ta = document.createElement('textarea'); ta.value = s; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); ok.textContent = '✓ Đã copy kết quả gửi Zalo!'; } catch (e) { ok.textContent = 'Chạm giữ để sao chép.'; }
    document.body.removeChild(ta);
  }
  sel.addEventListener('change', function(){ render(parseInt(sel.value, 10), true); });
  document.getElementById('xd-zalo').addEventListener('click', function(){ cp(lastText); });
  var qp = parseInt(new URLSearchParams(location.search).get('nam'), 10);
  if (qp >= 1950 && qp <= 2010) { sel.value = String(qp); render(qp, false); }
  else render(1990, false);
})();
</script>
</article>`;

  ghi(TU_XD.slice(1) + 'index.html', trang('vi', TU_XD, { vi: URL_XD }, { title: TITLE_XD, description: DESC_XD, ogType: 'website' }, COVER_XD, ldXd, thanXd));
  sitemap.push({ alt: { vi: URL_XD }, pri: '0.97', img: abs(COVER_XD), imgTitle: TITLE_XD });

  /* ===================== MŨI 2: /vi/lich-mo-hoi-va-kieng-ky-di-le-dau-xuan-2027/ ===================== */
  const TU_DIS = '/vi/lich-mo-hoi-va-kieng-ky-di-le-dau-xuan-2027/';
  const URL_DIS = DOM + TU_DIS;
  const COVER_DIS = '/web/img/uploads/bai11-phu-tay-ho-west-lake-cover.webp';
  const TITLE_DIS = 'Lịch mở hội và 5 điều kiêng kỵ cần biết khi đi lễ Phủ Tây Hồ, Bà Chúa Kho đầu xuân Đinh Mùi 2027';
  const DESC_DIS = 'Tổng hợp chính xác lịch mở hội đầu xuân Đinh Mùi 2027 (Mùng 1 Tết: 06/02, Bà Chúa Kho 14/01: 19/02, Rằm tháng Giêng: 20/02) cùng 5 điều kiêng kỵ thực tế giúp đi lễ nhẹ nhàng, văn minh và không tốn kém.';

  const FAQS_DIS = [
    { q: 'Nên đi lễ Phủ Tây Hồ và Đền Bà Chúa Kho vào ngày nào để đỡ đông nhất?', a: 'Tránh các khung giờ cao điểm 8h30–11h00 sáng Mùng 1 (06/02/2027), 14/01 ÂL (19/02/2027) và Rằm tháng Giêng (20/02/2027). Thời điểm dễ chịu nhất là sáng sớm 6h00–7h30 hoặc ngày thường trong tuần sau Rằm.' },
    { q: 'Đi lễ đầu năm 2027 có bắt buộc mua vàng mã và đổi tiền lẻ không?', a: 'Hoàn toàn không. Một mâm lễ chay gọn nhẹ gồm hoa tươi, quả sạch, nước tinh khiết và lòng thành kính đã rất trang nghiêm, vừa tiết kiệm vừa bảo vệ môi trường.' },
    { q: 'Lỡ bận cuối năm chưa quay lại Đền Bà Chúa Kho tạ lễ có bị sao không?', a: 'Không sao. Tục "vay lộc" là ước lệ nhắc người làm ăn giữ kỷ luật và biết tri ân, không phải món nợ tâm linh khiến bạn lo sợ bị phạt.' }
  ];

  const ldDis = ldTag({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', '@id': URL_DIS + '#article', headline: TITLE_DIS, description: DESC_DIS, image: abs(COVER_DIS), datePublished: '2026-12-28', dateModified: '2026-12-28', inLanguage: HL.vi, author: ADELA_ORG, publisher: ADELA_ORG, mainEntityOfPage: URL_DIS, about: THUC_THE },
      ADELA_ORG,
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home('vi') },
        { '@type': 'ListItem', position: 2, name: 'Đi Lễ Đầu Năm 2027', item: DOM + '/vi/di-le-dau-nam-2027/' },
        { '@type': 'ListItem', position: 3, name: 'Lịch mở hội & 5 kiêng kỵ 2027', item: URL_DIS }
      ] },
      { '@type': 'FAQPage', mainEntity: FAQS_DIS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    ]
  });

  const faqDisHtml = FAQS_DIS.map(f => `<details style="background:rgba(36,16,16,.78);border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:12px 16px;margin-bottom:10px"><summary style="cursor:pointer;font-weight:600;color:#f6dc96">${esc(f.q)}</summary><p style="margin:8px 0 0;line-height:1.6">${esc(f.a)}</p></details>`).join('');

  const thanDis = `<article class="van">
<p class="ngay"><a href="${rel(TU_DIS, U.home('vi'))}">Đạo Mẫu</a> · <a href="${rel(TU_DIS, '/vi/di-le-dau-nam-2027/')}">Đi Lễ Đầu Năm 2027</a> · Cập nhật 28/12/2026</p>
<h1>${esc(TITLE_DIS)}</h1>
<p><b>Tóm tắt nhanh:</b> Mùa hành hương đầu xuân <b>Đinh Mùi 2027</b> mở màn từ <b>Thứ Bảy, 06/02/2027 (Mùng 1 Tết)</b>, cao điểm nối tiếp với <b>Đền Bà Chúa Kho (14/01 ÂL = Thứ Sáu, 19/02/2027)</b> và <b>Rằm tháng Giêng tại Phủ Tây Hồ (15/01 ÂL = Thứ Bảy, 20/02/2027)</b>. Trước khi lên đường, nắm rõ lịch mở hội và 5 lưu ý thực tế dưới đây sẽ giúp chuyến du xuân nhẹ nhàng, trang nghiêm và không bị mất tiền oan.</p>

<figure style="margin:14px 0 18px">
  <img src="${COVER_DIS}" alt="Không gian Phủ Tây Hồ thanh tịnh buổi sớm đầu xuân năm Đinh Mùi 2027 (Minh họa văn hóa tạo bằng AI)" width="1200" height="630" style="width:100%;height:auto;border-radius:14px">
  <figcaption>Không gian Phủ Tây Hồ thanh tịnh buổi sớm đầu xuân năm Đinh Mùi 2027 (Minh họa văn hóa tạo bằng AI).</figcaption>
</figure>

<div style="display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 22px">
  <a class="nut" href="${rel(TU_DIS, TU_XD)}">🧭 Tra cứu tuổi xông đất &amp; giờ tốt 2027 →</a>
  <a class="nut phu" href="${rel(TU_DIS, '/vi/van-khan/')}">Kho Văn Khấn (14 bài)</a>
  <a class="nut phu" href="${rel(TU_DIS, '/vi/tra-cuu-di-le-2027/')}">Tra cứu đền theo mong cầu</a>
</div>

<h2>1. Lịch Mở Hội &amp; Mốc Cao Điểm Đầu Xuân Đinh Mùi 2027</h2>
<div style="overflow-x:auto">
<table>
<thead><tr><th>Mốc lễ / Đền phủ</th><th>Ngày Âm lịch</th><th>Ngày Dương lịch 2027</th><th>Ghi chú di chuyển</th></tr></thead>
<tbody>
<tr><td><b>Mùng 1 Tết Đinh Mùi</b></td><td>01/01 ÂL</td><td><b>Thứ Bảy, 06/02/2027</b></td><td>Giờ đẹp xuất hành sáng: 07h00–08h59 (giờ Thìn)</td></tr>
<tr><td><b>Đền Chúa Thác Bờ (Hòa Bình)</b></td><td>07/01 ÂL</td><td><b>Thứ Sáu, 12/02/2027</b></td><td>Khai hội lòng hồ sông Đà; mặc áo phao khi đi thuyền</td></tr>
<tr><td><b>Đền Mẫu Đồng Đăng (Lạng Sơn)</b></td><td>10/01 ÂL</td><td><b>Thứ Hai, 15/02/2027</b></td><td>Thời tiết se lạnh vùng biên, nên mang áo ấm</td></tr>
<tr><td><b>Đền Bà Chúa Kho (Bắc Ninh)</b></td><td>14/01 ÂL</td><td><b>Thứ Sáu, 19/02/2027</b></td><td>Rất đông khách; nên đi sớm hoặc sang ngày thường</td></tr>
<tr><td><b>Rằm tháng Giêng (Phủ Tây Hồ)</b></td><td>15/01 ÂL</td><td><b>Thứ Bảy, 20/02/2027</b></td><td>Đi trước 7h30 sáng để tránh tắc đường Đặng Thai Mai</td></tr>
<tr><td><b>Hội Phủ Dầy (Nam Định)</b></td><td>03/03 ÂL</td><td><b>Thứ Sáu, 09/04/2027</b></td><td>Đại lễ Thánh Mẫu Liễu Hạnh lớn nhất năm</td></tr>
</tbody>
</table>
</div>

<h2>2. 5 Điều Kiêng Kỵ Thực Tế Khi Đi Lễ Phủ Tây Hồ &amp; Bà Chúa Kho 2027</h2>
<ol>
<li><b>Không đặt lễ mặn, vàng mã quá khổ hay rải tiền lẻ lên ban thờ chính:</b> Cả Phủ Tây Hồ lẫn Đền Bà Chúa Kho đều khuyến khích lễ chay thanh tịnh (hoa tươi, quả sạch, nước tinh khiết). Tiền công đức nên bỏ gọn vào hòm công đức chính thức.</li>
<li><b>Không biến tục “vay lộc” Bà Chúa Kho thành nỗi sợ nợ nần tâm linh:</b> Truyền thống làng Cổ Mễ tôn vinh tinh thần cần cù, tiết kiệm và giữ chữ tín — không có chuyện “vay phải trả lãi gấp đôi” hay bị phạt nếu cuối năm bận chưa quay lại.</li>
<li><b>Không tin lời chèo kéo xem bói, giải hạn hay mua “lộc” giá cao ngoài cổng:</b> Trước các khu di tích lớn dịp đầu xuân thường xuất hiện dịch vụ tư vấn tâm linh thu phí cao. Hãy giữ tinh thần tỉnh táo <i>“Kính mà không mê — Tin mà vẫn tự chủ”</i>.</li>
<li><b>Không đứng chắn cửa tam quan, quay livestream dí sát mặt người hành lễ:</b> Giữ giọng nói nhỏ nhẹ, lùi về sau vạch khi khấn để nhường không gian cho đoàn người đi sau.</li>
<li><b>Không mặc trang phục quá ngắn hoặc đốt nhiều hương khói trong điện gỗ kín:</b> Nên mặc quần dài, áo có tay lịch sự và chỉ thắp 1 nén hương hoặc chắp tay vái lễ tại khu vực quy định.</li>
</ol>

<h2>3. Chuẩn Bị Nhanh Trước Khi Lên Đường</h2>
<p>Để chuyến đi lễ đầu năm 2027 trọn vẹn và tiết kiệm thời gian, bạn có thể lưu sẵn 3 công cụ miễn phí của dự án Di sản Đạo Mẫu:</p>
<ul>
<li><a href="${rel(TU_DIS, TU_XD)}"><b>Tra cứu tuổi xông đất, hướng xuất hành &amp; giờ tốt Tết Đinh Mùi 2027</b></a> (có nút copy gửi Zalo cho cả nhà).</li>
<li><a href="${rel(TU_DIS, '/vi/van-khan/van-khan-phu-tay-ho-2027/')}"><b>Văn khấn Phủ Tây Hồ 2027</b></a> và <a href="${rel(TU_DIS, '/vi/van-khan/van-khan-den-ba-chua-kho-2027/')}"><b>Văn khấn Đền Bà Chúa Kho 2027</b></a> (copy toàn văn 1 chạm).</li>
<li><a href="${rel(TU_DIS, '/vi/tra-cuu-di-le-2027/')}"><b>Tra cứu 10 đền phủ theo mong cầu</b></a> (Tài lộc, Bình an, Công danh, Tình duyên).</li>
</ul>

<h2>4. Câu Hỏi Thường Gặp</h2>
${faqDisHtml}
</article>`;

  ghi(TU_DIS.slice(1) + 'index.html', trang('vi', TU_DIS, { vi: URL_DIS }, { title: TITLE_DIS, description: DESC_DIS, ogType: 'article' }, COVER_DIS, ldDis, thanDis));
  sitemap.push({ alt: { vi: URL_DIS }, pri: '0.95', img: abs(COVER_DIS), imgTitle: TITLE_DIS });
};
