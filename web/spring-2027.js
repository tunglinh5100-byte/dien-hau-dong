/* Trang Hub đặc biệt Chiến dịch 60 ngày Xuân Đinh Mùi 2027 — Đi Lễ Đầu Năm & Lịch Tiệc Tứ Phủ */
module.exports = function buildSpring2027({ DOM, LANGS, HL, ORG, THUC_THE, U, rel, esc, en0, abs, ldTag, trang, ghi, sitemap }) {
  const URL_MAP = {
    vi: '/vi/di-le-dau-nam-2027/',
    en: '/en/vietnam-spring-temple-pilgrimage-2027/',
    zh: '/zh/vietnam-spring-temple-pilgrimage-2027/'
  };
  const alt = Object.fromEntries(LANGS.map(x => [x, DOM + URL_MAP[x]]));
  const COVER = '/web/img/uploads/bai10-phu-day-sanctuary-cover.webp';

  const DATES_2027 = [
    { lunar: '01/01 ÂL', solar: '06/02/2027', day: { vi: 'Thứ Bảy', en: 'Sat', zh: '周六' },
      vi: ['Mùng 1 Tết Đinh Mùi 2027', 'Đầu năm đi lễ chùa, đền gần nhà cầu bình an, sức khỏe (lưu ý: Tết 2027 là 06/02/2027, không phải 17/02 như năm 2026).'],
      en: ['Lunar New Year (Tết Đinh Mùi 2027)', 'First day of the Year of the Goat (confirmed 06 Feb 2027 — 11 days earlier than 2026).'],
      zh: ['2027丁未年春节（正月初一）', '农历新年祈福启岁（确切公历为2027年2月6日，较2026年提前11天）。'] },
    { lunar: '07/01 ÂL', solar: '12/02/2027', day: { vi: 'Thứ Sáu', en: 'Fri', zh: '周五' },
      vi: ['Lễ Khai Hạ & Tiệc Chúa Thác Bờ', 'Hành hương đầu xuân ven sông Đà (Hòa Bình), cầu mưa thuận gió hòa.'],
      en: ['Khai Hạ & Lady Thác Bờ Festival', 'Early-spring pilgrimage on the Đà River (Hòa Bình) for peace and safe travel.'],
      zh: ['开夏节与沱江岸主庙会', '和平省沱江初春祈福，祈求江河安澜。'] },
    { lunar: '14/01 ÂL', solar: '19/02/2027', day: { vi: 'Thứ Sáu', en: 'Fri', zh: '周五' },
      vi: ['Tiệc Đền Bà Chúa Kho (Bắc Ninh)', 'Dịp cao điểm đầu năm tri ân người giữ kho lương lịch sử, nhắc nhở tinh thần tiết kiệm, làm ăn chính trực.'],
      en: ['Lady Chúa Kho Feast (Bắc Ninh)', 'Popular spring feast honoring the historic granary guardian — celebrating thrift and integrity.'],
      zh: ['宝库夫人庙会（北宁）', '纪念历史粮仓守护者，倡导勤俭持家与诚信立业。'] },
    { lunar: '15/01 ÂL', solar: '20/02/2027', day: { vi: 'Thứ Bảy', en: 'Sat', zh: '周六' },
      vi: ['Rằm Tháng Giêng (Thượng Nguyên) & Tiệc Quan Lớn Đệ Nhất', 'Đêm rằm đầu tiên của năm mới — đông nhất tại Phủ Tây Hồ (Hà Nội) và các đền phủ lớn.'],
      en: ['First Full Moon (Thượng Nguyên) Feast', 'Peak spring gathering at Phủ Tây Hồ (Hanoi) and Northern Vietnamese sanctuaries.'],
      zh: ['上元节与第一尊官祭典', '正月十五河内西湖府及北方古庙祈福高峰。'] },
    { lunar: '14/02 ÂL', solar: '21/03/2027', day: { vi: 'Chủ Nhật', en: 'Sun', zh: '周日' },
      vi: ['Tiệc Xuân Quan Lớn Tuần Tranh (Đính chính chuẩn)', 'Lễ hội Đền Tranh (Hải Dương) — lưu ý đúng là 14/02 ÂL, không phải 25/02 như nhiều trang chép sai.'],
      en: ['Spring Feast of Fifth Mandarin Tuần Tranh', 'Verified lunar date is 14/02 lunar (21 Mar 2027) at Tranh Temple, Hải Dương.'],
      zh: ['第五尊官巡争春季祭典', '核实正确农历日期为二月十四（公历2027年3月21日）。'] },
    { lunar: '16/02 ÂL', solar: '23/03/2027', day: { vi: 'Thứ Ba', en: 'Tue', zh: '周二' },
      vi: ['Tiệc Chúa Nguyệt Hồ (Bắc Giang)', 'Tôn vinh vị Chúa miền sơn cước nổi tiếng lòng nhân hậu.'],
      en: ['Lady Nguyệt Hồ Feast (Bắc Giang)', 'Annual mountain-forest sanctuary celebration honoring compassion.'],
      zh: ['月湖主祭典（北江）', '北江省山林圣祠年度慈悲主题庙会。'] },
    { lunar: '03/03 ÂL', solar: '09/04/2027', day: { vi: 'Thứ Sáu', en: 'Fri', zh: '周五' },
      vi: ['Chính Tiệc Mẫu Liễu Hạnh — Hội Phủ Dầy (Nam Định)', 'Đại lễ lớn nhất năm của Đạo Mẫu ("Tháng Ba giỗ Mẹ") tại quần thể Phủ Dầy & Phủ Tây Hồ.'],
      en: ['Main Feast of Mother Liễu Hạnh (Phủ Dầy Festival)', 'The grandest annual celebration of Đạo Mẫu ("Third Month Mother\'s Feast") in Nam Định.'],
      zh: ['柳杏圣母大典（府曳庙会）', '越南母道年度最盛大庙会（“三月母忌”），于南定府曳庙群隆重举行。'] },
    { lunar: '17/07 ÂL', solar: '18/08/2027', day: { vi: 'Thứ Tư', en: 'Wed', zh: '周三' },
      vi: ['Tiệc Ông Hoàng Bảy — Đền Bảo Hà (Lào Cai)', 'Tri ân danh tướng giữ yên biên cương sông Hồng; đi lễ văn minh, không cầu đỏ đen.'],
      en: ['Ông Hoàng Bảy Feast (Bảo Hà, Lào Cai)', 'Honoring the northwest frontier commander in Lào Cai province.'],
      zh: ['七皇子保河庙大祭（老街）', '纪念镇守红河边疆的历史名将，倡导文明参拜。'] },
    { lunar: '10/10 ÂL', solar: '07/11/2027', day: { vi: 'Chủ Nhật', en: 'Sun', zh: '周日' },
      vi: ['Tiệc Ông Hoàng Mười — Nghệ An', 'Đại lễ vùng sông Lam tri ân vị văn võ song toàn thuộc Địa Phủ.'],
      en: ['Ông Hoàng Mười Feast (Nghệ An)', 'Major autumn festival along the Lam River honoring the scholarly hero of Earth Palace.'],
      zh: ['十皇子乂安庙大祭', '蓝江畔盛大秋祭，敬奉母道地府（大地母亲）文武名将。'] }
  ];

  const TEMPLES = [
    { name: { vi: 'Phủ Tây Hồ', en: 'Phủ Tây Hồ', zh: '河内西湖府' },
      loc: { vi: 'Tây Hồ, Hà Nội', en: 'West Lake, Hanoi', zh: '河内市西湖郡' },
      peak: { vi: 'Rằm tháng Giêng (20/02/2027) & 03/03 ÂL', en: '20 Feb 2027 & 09 Apr 2027', zh: '2027年2月20日 / 4月9日' },
      offer: { vi: 'Hoa tươi, trái cây sạch, bánh oản, nước lọc (hạn chế vàng mã).', en: 'Fresh flowers, fruit, water (minimal votive paper).', zh: '鲜花、鲜果与清水（倡导减少焚烧纸钱）。' },
      href: { vi: '/vi/di-san/phu-tay-ho-ha-noi-den-phu-tho-mau-lieu-hanh-kinh-nghiem-di-le/', en: '/en/heritage/phu-tay-ho-hanoi-sacred-lakeside-temple-mother-lieu-hanh/', zh: '/zh/heritage/phu-tay-ho-hanoi-sacred-lakeside-temple-mother-lieu-hanh/' } },
    { name: { vi: 'Quần thể Phủ Dầy', en: 'Phủ Dầy Sanctuary', zh: '南定府曳庙群' },
      loc: { vi: 'Vụ Bản, Nam Định', en: 'Vụ Bản, Nam Định', zh: '南定省务本县' },
      peak: { vi: '03/03 ÂL (09/04/2027)', en: '09 Apr 2027 (03/03 lunar)', zh: '2027年4月9日（农历三月初三）' },
      offer: { vi: 'Lễ chay thanh sạch, trầu cau, hoa cúc vàng, giữ gìn sân phủ.', en: 'Vegetarian tray, betel, yellow chrysanthemums.', zh: '清净素供、槟榔与黄菊。' },
      href: { vi: '/vi/di-san/phu-day-nam-dinh-le-hoi-den-phu-thang-ba-tiec-mau/', en: '/en/heritage/phu-day-temple-march-mother-goddess-festival-vietnam/', zh: '/zh/heritage/phu-day-temple-march-mother-goddess-festival-vietnam/' } },
    { name: { vi: 'Đền Bà Chúa Kho', en: 'Bà Chúa Kho Temple', zh: '北宁宝库夫人庙' },
      loc: { vi: 'TP. Bắc Ninh, Bắc Ninh', en: 'Bắc Ninh City', zh: '北宁省北宁市' },
      peak: { vi: '14/01 ÂL (19/02/2027)', en: '19 Feb 2027 (14/01 lunar)', zh: '2027年2月19日（正月十四）' },
      offer: { vi: 'Hoa quả tươi, trà, hương nhẹ; đi sớm tránh chen lấn.', en: 'Fruit, tea, light incense; visit early.', zh: '素果、清茶与轻香，建议错峰出行。' },
      href: { vi: '/vi/ban-do/', en: '/en/map/', zh: '/zh/map/' } },
    { name: { vi: 'Đền Ông Hoàng Bảy (Bảo Hà)', en: 'Bảo Hà Temple (Ông Hoàng Bảy)', zh: '老街保河庙（七皇子）' },
      loc: { vi: 'Bảo Yên, Lào Cai', en: 'Bảo Yên, Lào Cai', zh: '老街省保安县' },
      peak: { vi: '17/07 ÂL (18/08/2027)', en: '18 Aug 2027 (17/07 lunar)', zh: '2027年8月18日（七月十七）' },
      offer: { vi: 'Trà xanh, trái cây, hoa tươi; tuyệt đối không biến thành nơi cầu cờ bạc.', en: 'Green tea, fruit, flowers — honor his patriotic legacy.', zh: '绿茶、水果与鲜花，敬仰守边英灵。' },
      href: { vi: '/vi/di-san/so-sanh-ong-hoang-bay-bao-ha-va-ong-hoang-muoi-nghe-an-lich-su-bieu-tuong/', en: '/en/heritage/ong-hoang-bay-vs-ong-hoang-muoi-comparing-vietnam-sacred-princes/', zh: '/zh/heritage/ong-hoang-bay-vs-ong-hoang-muoi-comparing-vietnam-sacred-princes/' } },
    { name: { vi: 'Đền Ông Hoàng Mười', en: 'Ông Hoàng Mười Temple', zh: '乂安十皇子庙' },
      loc: { vi: 'Hưng Nguyên, Nghệ An', en: 'Hưng Nguyên, Nghệ An', zh: '乂安省兴元县' },
      peak: { vi: '10/10 ÂL (07/11/2027)', en: '07 Nov 2027 (10/10 lunar)', zh: '2027年11月7日（十月初十）' },
      offer: { vi: 'Hoa cúc vàng, oản quả, chè sạch, trang phục kín đáo lịch sự.', en: 'Yellow flowers, fruit, tea, modest attire.', zh: '黄菊、素果、清茶与端庄衣着。' },
      href: { vi: '/vi/di-san/so-sanh-ong-hoang-bay-bao-ha-va-ong-hoang-muoi-nghe-an-lich-su-bieu-tuong/', en: '/en/heritage/ong-hoang-bay-vs-ong-hoang-muoi-comparing-vietnam-sacred-princes/', zh: '/zh/heritage/ong-hoang-bay-vs-ong-hoang-muoi-comparing-vietnam-sacred-princes/' } },
    { name: { vi: 'Đền Sòng Sơn', en: 'Sòng Sơn Temple', zh: '清化松山庙' },
      loc: { vi: 'Bỉm Sơn, Thanh Hóa', en: 'Bỉm Sơn, Thanh Hóa', zh: '清化省比姆山' },
      peak: { vi: 'Tháng 2 ÂL & 03/03 ÂL', en: 'Feb lunar & 09 Apr 2027', zh: '农历二月及2027年4月9日' },
      offer: { vi: 'Lễ chay thanh tịnh, hoa sen hoặc hoa huệ trắng.', en: 'Vegetarian tray with lotus or white lilies.', zh: '清净素供与莲花白百合。' },
      href: { vi: '/vi/di-san/den-bao-ha-lao-cai-va-den-song-son-thanh-hoa-den-phu-hanh-huong/', en: '/en/heritage/bao-ha-and-song-son-temples-sacred-pilgrimage-landmarks-vietnam/', zh: '/zh/heritage/bao-ha-and-song-son-temples-sacred-pilgrimage-landmarks-vietnam/' } }
  ];

  const FAQS = {
    vi: [
      { q: 'Mùng 1 Tết Nguyên Đán Đinh Mùi 2027 rơi vào ngày nào dương lịch?', a: 'Theo Lịch Vạn Niên, mùng 1 Tết Đinh Mùi 2027 rơi vào Thứ Bảy, ngày 06/02/2027 Dương lịch (đêm Giao thừa là 05/02/2027), sớm hơn năm Bính Ngọ 2026 đúng 11 ngày.' },
      { q: 'Rằm tháng Giêng 2027 và Hội Phủ Dầy 2027 là ngày nào dương lịch?', a: 'Rằm tháng Giêng (15/01 ÂL) rơi vào Thứ Bảy 20/02/2027. Chính tiệc Thánh Mẫu Liễu Hạnh tại Phủ Dầy (03/03 ÂL) rơi vào Thứ Sáu 09/04/2027.' },
      { q: 'Đi lễ đầu năm nên chuẩn bị lễ vật thế nào cho văn minh?', a: 'Bạn chỉ cần lễ chay thanh sạch gồm hoa tươi, trái cây theo mùa, nước lọc, chút bánh oản hoặc trà khô. Hạn chế tối đa vàng mã và tuyệt đối không rải tiền lẻ bừa bãi.' },
      { q: 'Không thuộc bài văn khấn dài thì khấn thế nào?', a: 'Lòng thành và sự rõ ràng quan trọng hơn lời văn cầu kỳ. Chỉ cần chắp tay trang nghiêm, xưng họ tên, địa chỉ, bày tỏ lòng biết ơn tiền nhân và cầu sức khỏe, bình an, trí tuệ sáng suốt.' },
      { q: 'Trang web daomau.adela.com.vn có nhận dịch vụ cúng lễ hay đặt sớ không?', a: 'Hoàn toàn không. Đây là nền tảng giáo dục và bảo tồn di sản UNESCO 2016 miễn phí, không thu phí, không nhận quyên góp và không cung cấp dịch vụ bói toán hay tâm linh thương mại.' }
    ],
    en: [
      { q: 'When is Vietnamese Lunar New Year (Tết Đinh Mùi 2027)?', a: 'The first day of Tết Đinh Mùi 2027 falls on Saturday, February 6, 2027 (New Year’s Eve is February 5, 2027), eleven days earlier than Tết 2026.' },
      { q: 'What are the 2027 solar dates for the First Full Moon and Phủ Dầy Festival?', a: 'The First Full Moon (15/01 lunar) falls on Saturday, February 20, 2027. The Phủ Dầy Festival honoring Mother Liễu Hạnh (03/03 lunar) falls on Friday, April 9, 2027.' },
      { q: 'What offerings should visitors bring to Đạo Mẫu temples?', a: 'Respectful vegetarian offerings—fresh flowers, seasonal fruit, clean water, or tea—are welcomed everywhere. Avoid excessive votive paper burning and dress modestly.' },
      { q: 'Can foreign travelers visit these temples independently?', a: 'Yes. All six listed temples welcome respectful cultural visitors. Check GPS coordinates on our Interactive 100-Temple Map and follow quiet etiquette rules.' },
      { q: 'Is this digital heritage guide commercial?', a: 'No. daomau.adela.com.vn is a free, non-commercial educational archive preserving Vietnam’s UNESCO 2016 Đạo Mẫu intangible cultural heritage.' }
    ],
    zh: [
      { q: '2027年越南丁未年春节（正月初一）是公历哪一天？', a: '据万年历核实，2027年丁未年正月初一为公历2027年2月6日（周六），除夕为2月5日，比2026年春节提前11天。' },
      { q: '2027年上元节（正月十五）与南定府曳庙会是哪天？', a: '正月十五上元节为2027年2月20日（周六）；越南母道最大庙会——府曳圣母大典（农历三月初三）为2027年4月9日（周五）。' },
      { q: '春季参访越南母道庙宇该准备什么供品？', a: '推荐简约环保的素供：鲜花、时令水果、清水与清茶。建议减少焚烧纸钱，保持衣着端庄、轻声慢行。' },
      { q: '越南母道中的“地府（Địa Phủ）”是什么意思？', a: '在越南母道四府信仰中，“地府（Địa Phủ）”指滋养万物的丰饶大地母亲（象征明黄色），绝非阴间地狱。' },
      { q: 'daomau.adela.com.vn 是否提供收费祈福或商业服务？', a: '完全不提供。本站是免费、非营利的数字文化档案与3D体验平台，致力于保护2016年联合国教科文组织非遗“越南母道”。' }
    ]
  };

  for (const l of LANGS) {
    const tu = URL_MAP[l];
    const url = DOM + tu;
    const title = en0(
      l,
      'Vietnam Spring Temple Pilgrimage 2027 & Đạo Mẫu Festival Calendar',
      'Đi Lễ Đầu Năm 2027 & Lịch Tiệc Tứ Phủ Đinh Mùi (Chuẩn Âm–Dương)',
      '2027越南春节祈福朝圣指南与母道四府庙会公历日历'
    );
    const desc = en0(
      l,
      'Verified 2027 Lunar-to-Solar Đạo Mẫu festival calendar (Tết 06 Feb 2027, First Full Moon 20 Feb, Phủ Dầy 09 Apr), top 6 pilgrimage temples, respectful etiquette, 100-temple GPS map & free 3D experience.',
      'Cẩm nang đi lễ đầu năm Đinh Mùi 2027 đầy đủ nhất: Lịch tiệc Âm–Dương chuẩn xác (Tết 06/02/2027, Rằm 20/02, Phủ Dầy 09/04), 6 đền phủ lớn nhất, hướng dẫn lễ vật & khấn chuẩn mực.',
      '2027年丁未年越南母道春节朝圣全攻略：确切农历转公历庙会日历（春节2月6日、上元节2月20日、府曳庙会4月9日）、六大著名圣殿及文明参拜礼仪。'
    );

    const ld = ldTag({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Article', '@id': url + '#article', headline: title, description: desc, image: abs(COVER), datePublished: '2026-12-26', dateModified: '2026-12-26', inLanguage: HL[l], author: { '@id': DOM + '/#org' }, publisher: { '@id': DOM + '/#org' }, mainEntityOfPage: url, about: THUC_THE },
        ORG,
        { '@type': 'Event', name: en0(l, 'Tết Đinh Mùi 2027 — Vietnamese Lunar New Year', 'Tết Nguyên Đán Đinh Mùi 2027', '2027越南丁未年春节'), description: en0(l, 'Opening of the Vietnamese Lunar New Year (Year of the Fire Goat, Đinh Mùi 2027), marking the start of the traditional spring temple pilgrimage season across Northern Vietnam.', 'Mùng 1 Tết Nguyên Đán Đinh Mùi 2027 (Thứ Bảy 06/02/2027 DL), mở đầu mùa lễ hội đi lễ đền phủ Đạo Mẫu đầu xuân trên cả nước.', '2027年丁未年越南春节正月初一（公历2027年2月6日星期六），开启越南春季庙宇祈福朝圣季。'), image: [abs(COVER)], eventStatus: 'https://schema.org/EventScheduled', startDate: '2027-02-06', endDate: '2027-02-08', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: 'Vietnam', address: { '@type': 'PostalAddress', addressCountry: 'VN' } }, organizer: { '@id': DOM + '/#org' } },
        { '@type': 'Event', name: en0(l, 'Phủ Dầy Mother Goddess Festival 2027 (03/03 Lunar)', 'Lễ hội Phủ Dầy — Chính Tiệc Mẫu Liễu Hạnh 2027', '2027南定府曳柳杏圣母庙会'), description: en0(l, 'The largest annual festival of Vietnam’s UNESCO-listed Đạo Mẫu heritage honoring Saint Mother Liễu Hạnh at Phủ Dầy Sanctuary, Vụ Bản, Nam Định on 03/03 lunar (09 April 2027).', 'Đại lễ lớn nhất năm của tín ngưỡng Đạo Mẫu (UNESCO 2016) tưởng nhớ Thánh Mẫu Liễu Hạnh tại quần thể Phủ Dầy, Vụ Bản, Nam Định vào ngày 03/03 ÂL (Thứ Sáu 09/04/2027 DL).', '越南UNESCO非遗道母信仰年度最大庙会，于农历三月初三（公历2027年4月9日星期五）在南定省务本县府曳庙群纪念柳杏圣母。'), image: [abs(COVER)], eventStatus: 'https://schema.org/EventScheduled', startDate: '2027-04-09', endDate: '2027-04-09', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', location: { '@type': 'Place', name: 'Phủ Dầy Sanctuary, Vụ Bản, Nam Định', address: { '@type': 'PostalAddress', addressLocality: 'Nam Định', addressCountry: 'VN' } }, organizer: { '@id': DOM + '/#org' } },
        { '@type': 'ItemList', name: en0(l, 'Top 6 Đạo Mẫu Spring Pilgrimage Temples 2027', '6 Đền Phủ Đi Lễ Đầu Năm 2027 Lớn Nhất', '2027越南六大母道春节祈福庙宇'), itemListElement: TEMPLES.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name[l], url: DOM + t.href[l] })) },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home(l) }, { '@type': 'ListItem', position: 2, name: title, item: url }] },
        { '@type': 'FAQPage', mainEntity: FAQS[l].map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
      ]
    });

    const dateRows = DATES_2027.map(d => `<tr><td><b>${esc(d.lunar)}</b></td><td><b>${esc(d.solar)}</b><br><small style="opacity:.8">${esc(d.day[l])}</small></td><td><b>${esc(d[l][0])}</b><br><span style="opacity:.9;font-size:.93em">${esc(d[l][1])}</span></td></tr>`).join('');
    const templeCards = TEMPLES.map(t => `<div style="background:rgba(36,16,16,.86);border:1px solid rgba(230,181,82,.35);border-radius:14px;padding:16px"><h3 style="margin:0 0 6px;color:#f6dc96;font-size:1.12rem">${esc(t.name[l])}</h3><p style="margin:0 0 6px;font-size:.9rem;opacity:.85">📍 ${esc(t.loc[l])} · 📅 ${esc(t.peak[l])}</p><p style="margin:0 0 10px;font-size:.93rem;line-height:1.55">${esc(t.offer[l])}</p><a href="${rel(tu, t.href[l])}" style="color:#f6dc96;font-weight:600;text-decoration:none">${en0(l, 'View guide & map →', 'Xem cẩm nang & bản đồ →', '查看指南与地图 →')}</a></div>`).join('');
    const faqHtml = FAQS[l].map(f => `<details style="background:rgba(36,16,16,.78);border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:12px 16px;margin-bottom:10px"><summary style="cursor:pointer;font-weight:600;color:#f6dc96">${esc(f.q)}</summary><p style="margin:8px 0 0;line-height:1.6">${esc(f.a)}</p></details>`).join('');

    const than = `<article class="van">
<p class="ngay"><a href="${rel(tu, U.home(l))}">Đạo Mẫu</a> · ${en0(l, 'Spring 2027 Campaign Hub', 'Cẩm nang Xuân Đinh Mùi 2027', '2027丁未春祈福专题')}</p>
<h1>${esc(title)}</h1>
<p><b>${en0(l, 'Quick Fact Check:', 'Lưu ý ngày chuẩn 2027:', '重要日期核实：')}</b> ${en0(
  l,
  'Tết Đinh Mùi 2027 (Lunar New Year) falls on Saturday, <b>06 February 2027</b> (11 days earlier than 2026). This mobile-friendly hub gathers verified 2027 feast dates, top 6 temples, dignified offering etiquette, and interactive heritage tools — 100% free & non-commercial.',
  'Mùng 1 Tết Nguyên Đán Đinh Mùi 2027 rơi vào <b>Thứ Bảy, 06/02/2027 Dương lịch</b> (sớm hơn 11 ngày so với năm 2026). Trang tổng hợp lịch tiệc Âm–Dương đã kiểm chứng, 6 đền phủ lớn nhất, nguyên tắc đi lễ – khấn chuẩn mực và công cụ tương tác miễn phí.',
  '2027年丁未年正月初一为<b>公历2027年2月6日（周六）</b>，较2026年提前11天。本页汇集已核实的2027年庙会日期、六大朝圣古庙、文明祈福礼仪与免费互动工具。'
)}</p>

<div style="display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 24px">
  <a class="nut" href="${rel(tu, '/vi/xong-dat-xuat-hanh-2027/')}">${en0(l, 'First-Footer & Good Hours 2027 (VI)', '🧭 Xông đất & Xuất hành 2027', '2027新春拜年吉时查询（越语）')} →</a>
  <a class="nut phu" href="${rel(tu, '/vi/tra-cuu-di-le-2027/')}">${en0(l, 'Quick Prayer & Date Tool', 'Tra cứu lịch tiệc & văn khấn 1 chạm', '一键查庙会日期与祷词')}</a>
  <a class="nut phu" href="${rel(tu, '/vi/van-khan/')}">${en0(l, '2027 Prayer Library (VI)', 'Kho Văn Khấn Đền Phủ 2027', '2027祈福祷词库（越语）')}</a>
  <a class="nut phu" href="${rel(tu, '/vi/lich-mo-hoi-va-kieng-ky-di-le-dau-xuan-2027/')}">${en0(l, '2027 Festival Dates & 5 Taboos (VI)', 'Lịch mở hội & 5 kiêng kỵ 2027', '2027庙会时间与五大礼仪禁忌')}</a>
  <a class="nut phu" href="${rel(tu, '/pl/')}?ngu=${l}">${en0(l, 'Enter 3D Temple Courtyard', 'Chơi Hầu Đồng Online (3D)', '进入3D互动古庙')}</a>
  <a class="nut phu" href="${rel(tu, U.map(l))}">${en0(l, '100-Temple GPS Map', 'Bản đồ 100 Đền Phủ', '100座古庙地图')}</a>
  <a class="nut phu" href="${rel(tu, U.festivals(l))}">${en0(l, 'Full 2026–2028 Calendar', 'Lịch Tiệc 2026–2028', '完整2026–2028日历')}</a>
  <button type="button" class="nut phu" onclick="navigator.clipboard&&navigator.clipboard.writeText('${url}');this.textContent='${en0(l,'Copied!','Đã copy link!','已复制链接!')}'" style="cursor:pointer">${en0(l, 'Copy Link', 'Copy link chia sẻ', '复制链接')}</button>
  <a class="nut phu" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}">${en0(l, 'Share Facebook', 'Chia sẻ Facebook', '分享到 Facebook')}</a>
</div>

<figure style="margin:0 0 24px">
  <img src="${COVER}" alt="${en0(l, 'Historic Northern Vietnamese Đạo Mẫu sanctuary welcoming spring pilgrimage (AI-generated cultural illustration)', 'Không gian quần thể đền phủ Đạo Mẫu đón mùa lễ hội đầu xuân (Minh họa văn hóa tạo bằng AI)', '越南母道古庙迎春朝圣景观（AI生成文化插画）')}" width="1200" height="630" style="width:100%;height:auto;border-radius:14px">
  <figcaption>${en0(l, 'UNESCO 2016 Đạo Mẫu sanctuary atmosphere welcoming the 2027 spring festival season (AI-generated cultural illustration).', 'Không khí lễ hội mùa xuân Đinh Mùi 2027 tại không gian di sản Đạo Mẫu UNESCO 2016 (Minh họa văn hóa tạo bằng AI).', '迎接2027春季庙会的越南母道非遗古庙氛围（AI生成文化插画）。')}</figcaption>
</figure>

<h2>${en0(l, '1. Verified 2027 Lunar-to-Solar Festival Calendar (GMT+7)', '1. Lịch Tiệc Tứ Phủ & Ngày Đẹp Đi Lễ Đầu Năm 2027 (Chuẩn GMT+7)', '1. 2027年母道四府庙会农历转公历一览表')}</h2>
<div style="overflow-x:auto">
<table>
<thead><tr><th>${en0(l, 'Lunar Date', 'Âm lịch', '农历')}</th><th>${en0(l, 'Solar Date (2027)', 'Dương lịch 2027', '2027公历')}</th><th>${en0(l, 'Festival & Cultural Note', 'Sự kiện & Lưu ý chuẩn', '节庆与说明')}</th></tr></thead>
<tbody>${dateRows}</tbody>
</table>
</div>

<h2>${en0(l, '2. Top 6 Most-Searched Pilgrimage Temples (2027)', '2. Danh Mục 6 Đền Phủ Có Lượng Tìm Kiếm Lớn Nhất', '2. 六大热门朝圣庙宇指南')}</h2>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px;margin:14px 0 24px">${templeCards}</div>

<h2>${en0(l, '3. Respectful Prayer Guide — “Reverence Without Superstition”', '3. Nguyên Tắc Khấn Chuẩn Mực (“Kính mà không mê — Tin mà vẫn tự chủ”)', '3. 文明祈福与礼仪准则（“敬而不迷，信而自主”）')}</h2>
<ul>
<li>${en0(l, '<b>Step 1 — Dress modestly & enter calmly:</b> Cover shoulders and knees, enter via side gates, keep voices soft.', '<b>Bước 1 — Trang phục & lối vào:</b> Ăn mặc kín đáo lịch sự, đi vào bằng cổng phụ (tả/hữu), giữ trật tự nhẹ nhàng.', '<b>第一步——端庄进庙：</b>衣着得体，由侧门进入，轻声慢行。')}</li>
<li>${en0(l, '<b>Step 2 — Simple clean offerings:</b> Fresh flowers, seasonal fruit, clean water, tea. Avoid excessive votive paper burning.', '<b>Bước 2 — Lễ vật thanh sạch:</b> Ưu tiên lễ chay (hoa tươi, trái cây sạch, nước lọc, trà). Hạn chế đốt vàng mã và không rải tiền lẻ.', '<b>第二步——清净素供：</b>优先鲜花、水果、清水与清茶，倡导环保少烧纸钱。')}</li>
<li>${en0(l, '<b>Step 3 — Short sincere prayer:</b> State your name, hometown, express gratitude to ancestors and nature, and wish for health, clarity, and goodwill (no superstition or greedy bargaining).', '<b>Bước 3 — Bài khấn ngắn gọn, thành tâm:</b> “Con tên là…, ngụ tại…. Hôm nay đầu xuân Đinh Mùi 2027, con thành tâm kính lễ chư vị tiền nhân và Tam Tòa Thánh Mẫu. Kính mong gia đạo bình an, sức khỏe dồi dào, tâm trí sáng suốt, làm việc ngay thẳng thiện lành.”', '<b>第三步——诚心简祷：</b>报明姓名籍贯，感恩先贤与自然，祈求家人健康平安、心智清明与向善前行。')}</li>
</ul>

<h2>${en0(l, '4. Frequently Asked Questions (2027)', '4. Câu Hỏi Thường Gặp Về Đi Lễ Đầu Năm 2027', '4. 2027春节祈福常见问题')}</h2>
${faqHtml}

<p style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px">
  <a class="nut" href="${rel(tu, '/pl/')}?ngu=${l}">${en0(l, 'Play Hầu Đồng Online', 'Vào Sân Đền 3D Tương Tác', '进入3D互动古庙')} →</a>
  <a class="nut phu" href="${rel(tu, U.posts(l))}">${en0(l, 'Read All Heritage Guides', 'Đọc thêm bài viết di sản', '阅读更多文化指南')} →</a>
</p>
</article>`;

    ghi(tu.slice(1) + 'index.html', trang(l, tu, alt, { title, description: desc, ogType: 'article' }, COVER, ld, than));
  }

  sitemap.push({ alt, pri: '0.95', img: abs(COVER), imgTitle: 'Đi Lễ Đầu Năm 2027 & Lịch Tiệc Tứ Phủ Đinh Mùi' });
};
