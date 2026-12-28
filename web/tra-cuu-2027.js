/* Công cụ tương tác thuần JS (0 backend): Tra cứu Lịch Tiệc Đền Phủ & Văn Khấn Đi Lễ Đầu Xuân 2027 (kèm lọc theo mong cầu) */
module.exports = function buildTraCuu2027({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap }) {
  const tu = '/vi/tra-cuu-di-le-2027/';
  const url = DOM + tu;
  const COVER = '/web/img/uploads/bai6-offerings-tray.webp';
  const title = 'Tra Cứu Lịch Tiệc Đền Phủ & Văn Khấn Đầu Xuân 2027 (Lọc Theo Mong Cầu)';
  const desc = 'Công cụ tra cứu miễn phí 10 đền phủ Đạo Mẫu lớn nhất đầu xuân Đinh Mùi 2027 (Mùng 1 Tết: Thứ Bảy 06/02/2027 DL): lọc nhanh theo mong cầu (Cầu tài lộc, Cầu bình an, Cầu công danh, Cầu tình duyên), xem ngày chính tiệc và copy văn khấn/tóm tắt gửi Zalo 1 chạm.';

  const INTENTS = [
    { id: 'all', label: 'Tất cả (10 đền)' },
    { id: 'tai-loc', label: '💰 Cầu tài lộc' },
    { id: 'binh-an', label: '🙏 Cầu bình an' },
    { id: 'cong-danh', label: '🎓 Cầu công danh' },
    { id: 'tinh-duyen', label: '💛 Cầu tình duyên' }
  ];

  const TEMPLES = [
    {
      id: 'phu-day',
      name: 'Quần thể Phủ Dầy',
      province: 'Vụ Bản, Nam Định',
      lunar: '03/03 ÂL',
      solar: 'Thứ Sáu, 09/04/2027',
      intents: ['binh-an', 'tinh-duyen'],
      intentLabel: 'Bình an · Gia đạo & tình duyên',
      vkUrl: '/vi/van-khan/van-khan-phu-day-nam-dinh-2027/',
      note: 'Đại lễ lớn nhất năm của Đạo Mẫu ("Tháng Ba giỗ Mẹ"), tưởng nhớ Thánh Mẫu Liễu Hạnh tại Phủ Tiên Hương, Phủ Vân Cát và Lăng Mẫu.',
      offerings: 'Hoa cúc vàng hoặc hoa sen tươi, ngũ quả sạch, trầu cau têm gọn, nước tinh khiết và bánh oản chay (hạn chế vàng mã).',
      prayer: 'Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Đệ Nhất Thánh Mẫu Liễu Hạnh cùng chư vị Hội Đồng Tứ Phủ. Hôm nay ngày … tháng … năm Đinh Mùi (2027), tín chủ con là … ngụ tại …, thành tâm dâng hương hoa lễ chay tại quần thể Phủ Dầy. Con xin tri ân công đức che chở, cầu mong gia đạo bình an, sức khỏe dồi dào, tâm trí sáng suốt và sống ngay thẳng thiện lành. Lễ bạc tâm thành, cúi xin chứng giám!'
    },
    {
      id: 'ba-chua-kho',
      name: 'Đền Bà Chúa Kho',
      province: 'Vũ Ninh, TP. Bắc Ninh',
      lunar: '14/01 ÂL',
      solar: 'Thứ Sáu, 19/02/2027',
      intents: ['tai-loc', 'cong-danh'],
      intentLabel: 'Tài lộc · Kỷ luật làm ăn',
      vkUrl: '/vi/van-khan/van-khan-den-ba-chua-kho-2027/',
      note: 'Di tích lịch sử thời Lý tôn vinh người phụ nữ trông coi kho lương làng Cổ Mễ. Tục "vay lộc" là biểu tượng tinh thần cho sự chăm chỉ, tiết kiệm và giữ chữ tín.',
      offerings: 'Bó hoa tươi (cúc vàng hoặc huệ), trái cây theo mùa, trầu cau gọn, chai nước lọc và hộp trà hoặc bánh nhỏ.',
      prayer: 'Con kính lạy Bà Chúa Kho cùng chư vị tiền nhân bản đền Cổ Mễ. Hôm nay ngày … tháng … năm Đinh Mùi (2027), tín chủ con là … ngụ tại …, thành tâm dâng lễ chay thanh tịnh. Con xin noi gương đức chăm chỉ, tiết kiệm và minh bạch trong công việc; cầu cho gia đạo bình an, sức khỏe vững vàng, làm ăn chân chính và thuận lợi. Lễ bạc tâm thành, cúi xin chứng giám!'
    },
    {
      id: 'phu-tay-ho',
      name: 'Phủ Tây Hồ',
      province: 'Tây Hồ, Hà Nội',
      lunar: 'Rằm tháng Giêng (15/01 ÂL) & 03/03 ÂL',
      solar: 'Thứ Bảy, 20/02/2027 & Thứ Sáu, 09/04/2027',
      intents: ['binh-an', 'tai-loc', 'tinh-duyen'],
      intentLabel: 'Bình an · Tài lộc · Gia đạo',
      vkUrl: '/vi/van-khan/van-khan-phu-tay-ho-2027/',
      note: 'Điểm hành hương nổi tiếng nhất Hà Nội bên bờ Hồ Tây thờ Thánh Mẫu Liễu Hạnh. Nên đi sớm trước 7h30 sáng vào dịp Rằm tháng Giêng.',
      offerings: 'Hoa tươi (sen, cúc, huệ), quả sạch theo mùa, nước tinh khiết, bánh oản hoặc trà khô (giữ không gian thoáng đãng, ít khói).',
      prayer: 'Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Thánh Mẫu Liễu Hạnh cùng chư vị Hội Đồng Phủ Tây Hồ. Hôm nay ngày … tháng … năm Đinh Mùi (2027), tín chủ con là … ngụ tại …, thành tâm dâng hương hoa lễ vật thanh tịnh. Trước tạ ơn bình an năm cũ, sau nguyện năm mới sống thiện lành, kính trên nhường dưới; cúi mong gia đạo sức khỏe, bình an và mọi việc hanh thông.'
    },
    {
      id: 'mau-dong-dang',
      name: 'Đền Mẫu Đồng Đăng',
      province: 'Cao Lộc, Lạng Sơn',
      lunar: '10/01 ÂL',
      solar: 'Thứ Hai, 15/02/2027',
      intents: ['binh-an', 'tai-loc'],
      intentLabel: 'Bình an · Du xuân biên cương',
      vkUrl: '/vi/van-khan/van-khan-den-mau-dong-dang-2027/',
      note: 'Ngôi đền cổ kính nơi biên cương phía Bắc, điểm hội tụ lễ hội đầu xuân xứ Lạng với kiến trúc động đá tự nhiên độc đáo.',
      offerings: 'Hoa tươi, trái cây sạch, trà thơm vùng cao, nước lọc và lễ trầu cau gọn nhẹ.',
      prayer: 'Con kính lạy Tam Tòa Thánh Mẫu, kính lạy chư vị Hội Đồng Tứ Phủ và Sơn Trang bản đền Đồng Đăng. Hôm nay ngày … tháng … năm Đinh Mùi (2027), tín chủ con là … ngụ tại …, thành tâm dâng lễ chay đầu xuân. Cầu mong đất nước thanh bình, bản đền khói hương bền vững, gia đạo chúng con bình an, sức khỏe dồi dào và công việc thuận lợi.'
    },
    {
      id: 'ong-hoang-muoi',
      name: 'Đền Ông Hoàng Mười',
      province: 'Hưng Nguyên, Nghệ An',
      lunar: '10/10 ÂL (Đông khách cả tháng Giêng)',
      solar: 'Chủ Nhật, 07/11/2027',
      intents: ['cong-danh', 'tai-loc'],
      intentLabel: 'Công danh · Trí tuệ & học hành',
      vkUrl: '/vi/van-khan/van-khan-den-ong-hoang-muoi-2027/',
      note: 'Đại lễ vùng sông Lam tôn vinh vị Hoàng thuộc Địa Phủ (màu vàng — cõi mẹ đất sinh sôi), biểu tượng văn võ song toàn và lòng nhân nghĩa.',
      offerings: 'Hoa cúc vàng, trái cây sạch, oản chay, trà xanh hoặc cà phê đóng lon gọn gàng (tránh rác nhựa).',
      prayer: 'Con kính lạy Tam Tòa Thánh Mẫu, Hội Đồng Tứ Phủ và Quan Hoàng Mười trấn thủ Nghệ An. Hôm nay ngày … tháng … năm Đinh Mùi (2027), tín chủ con là … ngụ tại …, thành tâm dâng hương hoa lễ chay. Con nguyện giữ tâm sáng, học tập và lao động chân chính; cầu cho gia đình bình an, sức khỏe, trí tuệ minh mẫn và mọi sự hanh thông.'
    },
    {
      id: 'ong-hoang-bay',
      name: 'Đền Ông Hoàng Bảy (Bảo Hà)',
      province: 'Bảo Yên, Lào Cai',
      lunar: '17/07 ÂL (Mở hội đầu xuân 01/01–15/01 ÂL)',
      solar: 'Thứ Tư, 18/08/2027',
      intents: ['tai-loc', 'cong-danh'],
      intentLabel: 'Công danh · Làm ăn chân chính',
      vkUrl: '/vi/van-khan/van-khan-den-ong-hoang-bay-bao-ha-2027/',
      note: 'Di tích lịch sử ven sông Hồng tri ân danh tướng giữ yên biên cương Tây Bắc. Tuyệt đối đi lễ văn minh, không cầu chuyện đỏ đen may rủi.',
      offerings: 'Hoa tươi, trái cây sạch, trà xanh thơm, nước lọc và bánh oản chay giản dị.',
      prayer: 'Con kính lạy Tam Tòa Thánh Mẫu, Hội Đồng Tứ Phủ và danh tướng Quan Hoàng Bảy (Đền Bảo Hà). Hôm nay ngày … tháng … năm Đinh Mùi (2027), tín chủ con là … ngụ tại …, thành tâm dâng hương hoa tri ân công đức tiền nhân giữ yên biên ải. Con cầu mong gia đạo bình an, sức khỏe vững vàng, làm ăn chân chính và gặp nhiều điều lành.'
    },
    {
      id: 'song-son',
      name: 'Đền Sòng Sơn',
      province: 'Bỉm Sơn, Thanh Hóa',
      lunar: '26/02 ÂL & 03/03 ÂL',
      solar: 'Thứ Sáu, 02/04/2027 & Thứ Sáu, 09/04/2027',
      intents: ['binh-an', 'tinh-duyen'],
      intentLabel: 'Bình an · Tình duyên & gia đạo',
      vkUrl: '/vi/van-khan/van-khan-den-song-son-2027/',
      note: 'Ngôi đền cổ linh thiêng cửa ngõ xứ Thanh, gắn liền với huyền tích Thánh Mẫu Liễu Hạnh hiển linh nơi đèo Ba Dội.',
      offerings: 'Hoa sen hoặc hoa huệ trắng, trái cây sạch, trầu cau têm gọn và nước tinh khiết.',
      prayer: 'Con kính lạy Tam Tòa Thánh Mẫu, kính lạy Thánh Mẫu Liễu Hạnh và chư vị Hội Đồng Đền Sòng Sơn. Hôm nay ngày … tháng … năm Đinh Mùi (2027), tín chủ con là … ngụ tại …, thành tâm dâng lễ chay thanh tịnh. Cúi mong gia đình bình an, hòa thuận, sức khỏe dồi dào và tâm trí vững vàng trong năm mới.'
    },
    {
      id: 'bac-le',
      name: 'Đền Bắc Lệ',
      province: 'Hữu Lũng, Lạng Sơn',
      lunar: '20/09 ÂL (Đông khách cả đầu xuân)',
      solar: 'Chủ Nhật, 17/10/2027',
      intents: ['binh-an', 'tinh-duyen'],
      intentLabel: 'Bình an · Sức khỏe & hài hòa',
      vkUrl: '/vi/van-khan/van-khan-den-bac-le-2027/',
      note: 'Ngôi đền cổ trên đồi cao giữa rừng xanh xứ Lạng, phụng thờ Mẫu Thượng Ngàn (Nhạc Phủ — sắc xanh) cùng chư vị Sơn Trang.',
      offerings: 'Hoa tươi, trái cây rừng theo mùa, chè xanh, nước sạch (không xả rác ra khu vực đồi rừng).',
      prayer: 'Con kính lạy Đệ Nhị Thượng Ngàn Thánh Mẫu cùng chư vị Sơn Trang bản đền Bắc Lệ. Hôm nay ngày … tháng … năm Đinh Mùi (2027), tín chủ con là … ngụ tại …, thành tâm dâng lễ chay thanh sạch. Con xin tri ân thiên nhiên chở che, cầu cho gia đạo mạnh khỏe, bình an và cuộc sống hài hòa.'
    },
    {
      id: 'chua-thac-bo',
      name: 'Đền Chúa Thác Bờ',
      province: 'Đà Bắc / Cao Phong, Hòa Bình',
      lunar: '07/01 ÂL (Khai hội) & 12/04 ÂL (Chính tiệc)',
      solar: 'Thứ Sáu, 12/02/2027 & Thứ Hai, 17/05/2027',
      intents: ['binh-an', 'tai-loc'],
      intentLabel: 'Bình an · Thượng lộ thuận lợi',
      vkUrl: '/vi/van-khan/van-khan-den-chua-thac-bo-2027/',
      note: 'Nằm bên lòng hồ sông Đà thơ mộng, tôn vinh Hai Bà Chúa có công giúp dân vượt thác dữ và bảo vệ cuộc sống vùng Tây Bắc.',
      offerings: 'Hoa tươi, quả sạch, trà ấm và nước khoáng (mặc áo phao an toàn khi đi thuyền qua lòng hồ).',
      prayer: 'Con kính lạy Chúa Thác Bờ và chư vị bản đền bên sông Đà. Hôm nay ngày … tháng … năm Đinh Mùi (2027), tín chủ con là … ngụ tại …, thành tâm dâng lễ chay đầu xuân. Cầu mong mưa thuận gió hòa, đi lại bình an, gia đình khỏe mạnh và công việc thuận buồm xuôi gió.'
    },
    {
      id: 'quan-tuan-tranh',
      name: 'Đền Quan Lớn Tuần Tranh',
      province: 'Ninh Giang, Hải Dương',
      lunar: '14/02 ÂL (Tiệc Xuân) & 25/05 ÂL (Tiệc Chính)',
      solar: 'Chủ Nhật, 21/03/2027 & Thứ Hai, 28/06/2027',
      intents: ['cong-danh', 'binh-an'],
      intentLabel: 'Công danh · Chính trực & bình an',
      vkUrl: '/vi/van-khan/',
      note: 'Lưu ý đính chính chuẩn xác: Tiệc Xuân Quan Lớn Tuần Tranh đúng là 14/02 ÂL (21/03/2027), không phải 25/02 ÂL như nhiều trang chép sai.',
      offerings: 'Hoa tươi, trái cây theo mùa, trầu cau, trà xanh và bánh ngọt chay gọn gàng.',
      prayer: 'Con kính lạy Tam Tòa Thánh Mẫu, Hội Đồng Tứ Phủ và Quan Lớn Đệ Ngũ Tuần Tranh. Hôm nay ngày … tháng … năm Đinh Mùi (2027), tín chủ con là … ngụ tại …, thành tâm dâng hương hoa lễ chay. Con nguyện sống ngay thẳng, giữ tâm bình tĩnh và hướng thiện; cầu cho gia đạo bình an, sức khỏe dồi dào.'
    }
  ];

  const FAQS = [
    { q: 'Mùng 1 Tết Đinh Mùi 2027 là ngày nào dương lịch?', a: 'Mùng 1 Tết Nguyên Đán Đinh Mùi 2027 (01/01 ÂL) rơi vào Thứ Bảy, ngày 06/02/2027 Dương lịch (23 Chạp: 30/01/2027, đêm Giao thừa: 05/02/2027, Rằm tháng Giêng: 20/02/2027).' },
    { q: 'Nên chọn đền nào theo từng mong cầu đầu năm?', a: 'Bấm trực tiếp các nút lọc mong cầu phía trên (Tài lộc, Bình an, Công danh, Tình duyên). Tuy nhiên, trong tinh thần Đạo Mẫu chuẩn mực, sự bình an và nỗ lực chân chính mới là nền tảng của mọi điều tốt lành.' },
    { q: 'Công cụ tra cứu lịch tiệc 2027 có miễn phí không?', a: 'Hoàn toàn miễn phí, không thu thập dữ liệu cá nhân, không yêu cầu đăng nhập và chạy trực tiếp trên trình duyệt điện thoại.' }
  ];

  const ld = ldTag({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebApplication', '@id': url + '#app', name: title, description: desc, url, applicationCategory: 'ReferenceApplication', operatingSystem: 'All', inLanguage: HL.vi, isAccessibleForFree: true, image: abs(COVER), publisher: { '@id': DOM + '/#org' }, about: THUC_THE },
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home('vi') },
        { '@type': 'ListItem', position: 2, name: 'Đi Lễ Đầu Năm 2027', item: DOM + '/vi/di-le-dau-nam-2027/' },
        { '@type': 'ListItem', position: 3, name: 'Tra cứu lịch tiệc & văn khấn', item: url }
      ] },
      { '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    ]
  });

  const dataJson = JSON.stringify(TEMPLES).replace(/</g, '\\u003c');
  const intentBtnsHtml = INTENTS.map((it, i) => `<button type="button" class="tc-filter${i === 0 ? ' on' : ''}" data-intent="${it.id}">${esc(it.label)}</button>`).join('');
  const buttonsHtml = TEMPLES.map((t, i) => `<button type="button" class="tc-btn${i === 0 ? ' on' : ''}" data-id="${t.id}" data-intents="${t.intents.join(',')}">${esc(t.name)}</button>`).join('');
  const faqHtml = FAQS.map(f => `<details style="background:rgba(36,16,16,.78);border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:12px 16px;margin-bottom:10px"><summary style="cursor:pointer;font-weight:600;color:#f6dc96">${esc(f.q)}</summary><p style="margin:8px 0 0;line-height:1.6">${esc(f.a)}</p></details>`).join('');

  const than = `<article class="van">
<style>
.tc-filters{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 10px}
.tc-filter{background:rgba(28,12,11,.92);color:#f6dc96;border:1px solid rgba(230,181,82,.35);border-radius:8px;padding:7px 12px;font:600 .88rem/1.2 inherit;cursor:pointer;transition:all .15s}
.tc-filter:hover,.tc-filter.on{background:#e6b552;color:#2a1206;border-color:#e6b552}
.tc-grid{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 18px}
.tc-btn{background:rgba(36,16,16,.9);color:#eadccd;border:1px solid rgba(230,181,82,.42);border-radius:999px;padding:8px 14px;font:600 .92rem/1.2 inherit;cursor:pointer;transition:all .15s}
.tc-btn:hover,.tc-btn.on{background:linear-gradient(135deg,#8c1c1c,#521612);color:#f6dc96;border-color:#e6b552}
.tc-btn[hidden]{display:none !important}
.tc-card{background:rgba(28,12,11,.94);border:1px solid #e6b552;border-radius:16px;padding:20px;margin:0 0 22px;box-shadow:0 10px 28px rgba(0,0,0,.35)}
.tc-meta{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0 14px}
.tc-pill{background:rgba(230,181,82,.14);border:1px solid rgba(230,181,82,.38);color:#f6dc96;border-radius:8px;padding:6px 10px;font-size:.9rem}
.tc-prayer{background:rgba(255,244,214,.06);border-left:3px solid #e6b552;border-radius:8px;padding:14px 16px;font-style:italic;line-height:1.7;color:#f7eee0;margin:12px 0 14px;white-space:pre-line}
.tc-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.tc-status{color:#f6dc96;font-size:.9rem;font-weight:600}
</style>
<p class="ngay"><a href="${rel(tu, U.home('vi'))}">Đạo Mẫu</a> · <a href="${rel(tu, '/vi/di-le-dau-nam-2027/')}">Đi Lễ Đầu Năm 2027</a> · <a href="${rel(tu, '/vi/van-khan/')}">Kho Văn Khấn (14 bài)</a></p>
<h1>${esc(title)}</h1>
<p>Lọc nhanh theo mong cầu đầu xuân <b>Đinh Mùi 2027</b> (Mùng 1 Tết: <b>Thứ Bảy, 06/02/2027 Dương lịch</b>) rồi chọn ngôi đền bạn muốn ghé thăm để xem ngày chính tiệc Âm–Dương chuẩn xác, gợi ý lễ chay và sao chép lời khấn hoặc tóm tắt gửi Zalo/Facebook chỉ bằng 1 chạm.</p>

<p style="margin:12px 0 4px;font-size:.92rem;color:#f6dc96;font-weight:600">1. Lọc nhanh theo mong cầu:</p>
<div class="tc-filters" id="tc-filters" role="group" aria-label="Lọc theo mong cầu">${intentBtnsHtml}</div>

<p style="margin:10px 0 4px;font-size:.92rem;color:#f6dc96;font-weight:600">2. Chọn đền phủ:</p>
<div class="tc-grid" id="tc-list" role="tablist" aria-label="Chọn đền phủ">${buttonsHtml}</div>

<section class="tc-card" id="tc-result" aria-live="polite">
  <h2 id="tc-name" style="margin:0;color:#f6dc96">${esc(TEMPLES[0].name)}</h2>
  <div class="tc-meta">
    <span class="tc-pill" id="tc-loc">📍 ${esc(TEMPLES[0].province)}</span>
    <span class="tc-pill" id="tc-lunar">🌙 ${esc(TEMPLES[0].lunar)}</span>
    <span class="tc-pill" id="tc-solar">📅 ${esc(TEMPLES[0].solar)}</span>
    <span class="tc-pill" id="tc-intent">✨ ${esc(TEMPLES[0].intentLabel)}</span>
  </div>
  <p id="tc-note" style="margin:0 0 12px;line-height:1.65">${esc(TEMPLES[0].note)}</p>
  <p style="margin:0 0 6px"><b style="color:#f6dc96">Gợi ý sắm lễ chay thanh tịnh:</b> <span id="tc-offer">${esc(TEMPLES[0].offerings)}</span></p>
  <p style="margin:12px 0 4px"><b style="color:#f6dc96">Văn khấn ngắn gọn, dễ nhớ:</b></p>
  <div class="tc-prayer" id="tc-prayer">${esc(TEMPLES[0].prayer)}</div>
  <div class="tc-actions">
    <button type="button" class="nut" id="tc-copy" style="cursor:pointer">📋 Copy văn khấn 1 chạm</button>
    <button type="button" class="nut phu" id="tc-zalo" style="cursor:pointer">💬 Copy tóm tắt gửi Zalo/FB</button>
    <a class="nut phu" id="tc-full" href="${rel(tu, TEMPLES[0].vkUrl)}">Xem bài khấn đầy đủ →</a>
    <span class="tc-status" id="tc-status"></span>
  </div>
</section>

<div style="display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px">
  <a class="nut" href="${rel(tu, '/vi/van-khan/van-khan-ong-cong-ong-tao-2027/')}">23 Chạp (30/01)</a>
  <a class="nut phu" href="${rel(tu, '/vi/van-khan/van-khan-giao-thua-tet-2027/')}">Giao thừa (05/02)</a>
  <a class="nut phu" href="${rel(tu, '/vi/van-khan/van-khan-mung-1-tet-dinh-mui-2027/')}">Mùng 1 Tết (06/02)</a>
  <a class="nut phu" href="${rel(tu, '/vi/van-khan/van-khan-ram-thang-gieng-2027/')}">Rằm Giêng (20/02)</a>
</div>

<div style="display:flex;flex-wrap:wrap;gap:10px;margin:12px 0 24px">
  <a class="nut" href="${rel(tu, '/vi/xong-dat-xuat-hanh-2027/')}">🧭 Xông đất &amp; Xuất hành 2027 →</a>
  <a class="nut phu" href="${rel(tu, '/vi/van-khan/')}">📚 Kho Văn Khấn 2027 (14 bài)</a>
  <a class="nut phu" href="${rel(tu, '/vi/lich-mo-hoi-va-kieng-ky-di-le-dau-xuan-2027/')}">Lịch mở hội &amp; 5 kiêng kỵ</a>
  <a class="nut phu" href="${rel(tu, '/pl/')}?ngu=vi">Sân Đền 3D Tương Tác</a>
  <a class="nut phu" href="${rel(tu, '/vi/di-le-dau-nam-2027/')}">Cẩm nang đi lễ 2027</a>
  <a class="nut phu" href="${rel(tu, U.map('vi'))}">Bản đồ 100 Đền Phủ</a>
  <a class="nut phu" href="${rel(tu, U.festivals('vi'))}">Lịch Tiệc 2026–2028</a>
</div>

<h2>Câu Hỏi Thường Gặp</h2>
${faqHtml}

<script>
(function(){
  var DATA = ${dataJson};
  var list = document.getElementById('tc-list');
  var filters = document.getElementById('tc-filters');
  var status = document.getElementById('tc-status');
  var fullLink = document.getElementById('tc-full');
  var current = DATA[0];
  function show(id, push) {
    var t = DATA.find(function(x){ return x.id === id; }) || DATA[0];
    current = t;
    document.getElementById('tc-name').textContent = t.name;
    document.getElementById('tc-loc').textContent = '📍 ' + t.province;
    document.getElementById('tc-lunar').textContent = '🌙 ' + t.lunar;
    document.getElementById('tc-solar').textContent = '📅 ' + t.solar;
    document.getElementById('tc-intent').textContent = '✨ ' + t.intentLabel;
    document.getElementById('tc-note').textContent = t.note;
    document.getElementById('tc-offer').textContent = t.offerings;
    document.getElementById('tc-prayer').textContent = t.prayer;
    fullLink.setAttribute('href', t.vkUrl);
    status.textContent = '';
    var btns = list.querySelectorAll('.tc-btn');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i].getAttribute('data-id') === t.id);
    if (push && history.replaceState) history.replaceState(null, '', '?den=' + encodeURIComponent(t.id));
  }
  filters.addEventListener('click', function(e){
    var f = e.target.closest('.tc-filter');
    if (!f) return;
    var intent = f.getAttribute('data-intent');
    var fBtns = filters.querySelectorAll('.tc-filter');
    for (var i = 0; i < fBtns.length; i++) fBtns[i].classList.toggle('on', fBtns[i] === f);
    var btns = list.querySelectorAll('.tc-btn');
    var firstVisible = null;
    var currentVisible = false;
    for (var j = 0; j < btns.length; j++) {
      var listIntents = (btns[j].getAttribute('data-intents') || '').split(',');
      var ok = intent === 'all' || listIntents.indexOf(intent) !== -1;
      btns[j].hidden = !ok;
      if (ok && !firstVisible) firstVisible = btns[j].getAttribute('data-id');
      if (ok && btns[j].getAttribute('data-id') === current.id) currentVisible = true;
    }
    if (!currentVisible && firstVisible) show(firstVisible, true);
  });
  list.addEventListener('click', function(e){
    var b = e.target.closest('.tc-btn');
    if (b) show(b.getAttribute('data-id'), true);
  });
  function copyText(txt, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function(){ status.textContent = msg; }).catch(function(){ fallback(txt, msg); });
    } else fallback(txt, msg);
  }
  function fallback(txt, msg) {
    var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); status.textContent = msg; } catch (e) { status.textContent = 'Chạm giữ để sao chép.'; }
    document.body.removeChild(ta);
  }
  document.getElementById('tc-copy').addEventListener('click', function(){
    copyText(current.name + ' (' + current.solar + ')\n\n' + current.prayer, '✓ Đã sao chép văn khấn!');
  });
  document.getElementById('tc-zalo').addEventListener('click', function(){
    var link = location.origin + location.pathname + '?den=' + encodeURIComponent(current.id);
    var msg = current.name + ' (' + current.province + ')\n📅 ' + current.lunar + ' — ' + current.solar + '\n✨ ' + current.intentLabel + '\n\n' + current.prayer + '\n\nTra cứu thêm & copy 1 chạm: ' + link;
    copyText(msg, '✓ Đã copy tóm tắt gửi Zalo/FB!');
  });
  var qp = new URLSearchParams(location.search).get('den');
  if (qp) show(qp, false);
})();
</script>
</article>`;

  ghi(tu.slice(1) + 'index.html', trang('vi', tu, { vi: url }, { title, description: desc, ogType: 'website' }, COVER, ld, than));
  sitemap.push({ alt: { vi: url }, pri: '0.96', img: abs(COVER), imgTitle: 'Tra cứu Lịch Tiệc Đền Phủ & Văn Khấn Đầu Xuân 2027' });
};
