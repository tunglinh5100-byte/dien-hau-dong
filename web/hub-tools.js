'use strict';
/* Interactive SEO/AEO/GEO Hub Generator for daomau.adela.com.vn:
   1. Trilingual Lunar-Solar Festival Calendar (2026-2028) + Countdown + .ics + Event JSON-LD
   2. Trilingual Interactive 14-Shrine Map (Leaflet + OpenStreetMap) + GeoCoordinates ItemList
   3. Trilingual Open Cultural Heritage Dataset (CC BY 4.0) + JSON/CSV downloads + Dataset JSON-LD */

const FEASTS = [
  { id: 'khaiha-thacbo', lunar: '07/01', palace: 'nhac', color: '#2f8f5b', geo: 'chuatb',
    s: { 2026: '2026-02-23', 2027: '2027-02-12', 2028: '2028-02-01' },
    vi: ['Lễ Khai Hạ & Tiệc Chúa Thác Bờ', 'Lễ hội đầu xuân tại Đền Chúa Thác Bờ (Hòa Bình), cầu bình an, mưa thuận gió hòa trên sông Đà.'],
    en: ['Khai Hạ & Lady Thác Bờ Festival', 'Early-spring pilgrimage at Chúa Thác Bờ Temple (Hòa Bình), honoring the guardian Lady of the Đà River rapids.'],
    zh: ['开夏节与沱江岸主庙会', '和平省沱江岸主庙初春朝圣，祈求江河安澜与新年顺遂。'] },
  { id: 'thuong-nguyen', lunar: '15/01', palace: 'thien', color: '#c83e3b', geo: 'phutayho',
    s: { 2026: '2026-03-03', 2027: '2027-02-20', 2028: '2028-02-09' },
    vi: ['Rằm Tháng Giêng (Thượng Nguyên) & Tiệc Quan Lớn Đệ Nhất', 'Đầu năm lễ Phủ Tây Hồ và các đền phủ lớn cầu an, mừng lễ Thượng Nguyên.'],
    en: ['First Full Moon (Thượng Nguyên) & First Great Mandarin Feast', 'Major spring gathering at Phủ Tây Hồ (Hanoi) and Northern temples for peace and new-year blessings.'],
    zh: ['上元节与第一尊官祭典', '河内西湖府及北方圣殿正月十五盛大祈福。'] },
  { id: 'chua-nguyet-ho', lunar: '16/02', palace: 'nhac', color: '#2f8f5b', geo: 'chuanh',
    s: { 2026: '2026-04-03', 2027: '2027-03-23', 2028: '2028-03-11' },
    vi: ['Tiệc Chúa Nguyệt Hồ (Bắc Giang)', 'Ngày tiệc chính tại Đền Từ Linh Nguyệt Hồ, tôn vinh vị Chúa miền sơn cước nổi tiếng về lòng nhân hậu.'],
    en: ['Lady Nguyệt Hồ Feast Day', 'Annual festival at Nguyệt Hồ Temple (Bắc Giang), honoring the mountain-forest guardian spirit.'],
    zh: ['月湖主祭典（北江）', '北江省月湖灵祠年度祭典，纪念山林护佑圣灵。'] },
  { id: 'quan-tuan-xuan', lunar: '25/02', palace: 'thoai', color: '#d8dee9', geo: 'quanngu',
    s: { 2026: '2026-04-12', 2027: '2027-04-01', 2028: '2028-03-20' },
    vi: ['Tiệc Xuân Quan Lớn Tuần Tranh (Đền Tranh)', 'Lễ hội mùa xuân tại Đền Tranh (Ninh Giang, Hải Dương) tưởng nhớ Quan Lớn Đệ Ngũ Tuần Tranh.'],
    en: ['Spring Feast of Fifth Great Mandarin Tuần Tranh', 'Spring pilgrimage at Tranh Temple (Hải Dương) honoring the Fifth Mandarin of the Water & River realm.'],
    zh: ['第五尊官巡争春季祭典', '海阳省争庙春季庙会，敬奉第五尊官巡争。'] },
  { id: 'mau-lieu-hanh', lunar: '03/03', palace: 'thien', color: '#c83e3b', geo: 'tamtoa',
    s: { 2026: '2026-04-19', 2027: '2027-04-09', 2028: '2028-03-28' },
    vi: ['Chính Tiệc Thánh Mẫu Liễu Hạnh — Lễ hội Phủ Dầy', 'Đại lễ lớn nhất năm của Đạo Mẫu ("Tháng Ba giỗ Mẹ") tại quần thể Phủ Dầy (Nam Định) và Phủ Tây Hồ (Hà Nội).'],
    en: ['Main Feast of Holy Mother Liễu Hạnh (Phủ Dầy Festival)', 'The grandest annual celebration of Đạo Mẫu ("Third Month Mother\'s Feast") at Phủ Dầy (Nam Định) and Phủ Tây Hồ (Hanoi).'],
    zh: ['柳杏圣母大典（府曳庙会）', '越南母道年度最盛大庙会（“三月母忌”），于南定府曳庙群与河内西湖府隆重举行。'] },
  { id: 'quan-de-nhi', lunar: '10/05', palace: 'nhac', color: '#2f8f5b', geo: 'chaudn',
    s: { 2026: '2026-06-24', 2027: '2027-06-14', 2028: '2028-06-02' },
    vi: ['Tiệc Quan Lớn Đệ Nhị Giám Sát', 'Ngày tiệc tưởng nhớ Quan Lớn Đệ Nhị Thượng Ngàn, vị quan cai quản miền sơn lâm hùng vĩ.'],
    en: ['Second Great Mandarin (Giám Sát) Feast', 'Commemoration of the Second Great Mandarin overseeing the Forest & Mountain Palace (Nhạc Phủ).'],
    zh: ['第二尊官监察祭典', '纪念掌管岳府山林的第二尊官。'] },
  { id: 'quan-tuan-he', lunar: '25/05', palace: 'thoai', color: '#d8dee9', geo: 'quanngu',
    s: { 2026: '2026-07-09', 2027: '2027-06-29', 2028: '2028-06-17' },
    vi: ['Tiệc Hạ Quan Lớn Đệ Ngũ Tuần Tranh', 'Chính tiệc mùa hè tại Đền Tranh (Hải Dương) với nghi thức rước nước và diễn xướng Chầu Văn.'],
    en: ['Summer Main Feast of Mandarin Tuần Tranh', 'Major summer festival at Tranh Temple featuring river water processions and Chầu Văn performances.'],
    zh: ['第五尊官巡争夏季大典', '海阳争庙夏季主祭，举行迎圣水与朝文歌演唱。'] },
  { id: 'co-bo-thoai', lunar: '12/06', palace: 'thoai', color: '#d8dee9', geo: 'cobo',
    s: { 2026: '2026-07-25', 2027: '2027-07-15', 2028: '2028-08-02' },
    vi: ['Tiệc Cô Bơ Thoải Phủ (Đền Ba Bông)', 'Ngày tiệc chính tại Đền Cô Bơ (Hà Trung, Thanh Hóa) tôn vinh vị Thánh Cô áo trắng miền sông nước.'],
    en: ['Third Damsel Cô Bơ Water Palace Feast', 'Annual festival at Ba Bông Temple (Thanh Hóa) celebrating Cô Bơ in flowing white silk robes.'],
    zh: ['水府三姑（波姑）祭典', '清化省波姑庙年度庆典，纪念身着素白丝袍的水府女神。'] },
  { id: 'quan-de-tam', lunar: '24/06', palace: 'thoai', color: '#d8dee9', geo: 'quantam',
    s: { 2026: '2026-08-06', 2027: '2027-07-27', 2028: '2028-08-14' },
    vi: ['Tiệc Quan Lớn Đệ Tam Thoải Phủ (Đền Lảnh Giang)', 'Đại lễ mùa hè tại Đền Lảnh Giang (Hà Nam) bên bờ sông Hồng tưởng nhớ vị Quan lớn Thoải Phủ.'],
    en: ['Third Great Mandarin of Water Palace Feast', 'Summer pilgrimage at Lảnh Giang Temple (Hà Nam) along the Red River honoring the Third Mandarin.'],
    zh: ['水府第三尊官祭典（冷江庙）', '河南省红河畔冷江庙夏季盛典。'] },
  { id: 'ong-hoang-bay', lunar: '17/07', palace: 'nhac', color: '#7b5ea7', geo: 'ongbay',
    s: { 2026: '2026-08-29', 2027: '2027-08-18', 2028: '2028-09-05' },
    vi: ['Chính Tiệc Ông Hoàng Bảy (Đền Bảo Hà)', 'Một trong những ngày hội lớn nhất miền Bắc tại Đền Bảo Hà (Lào Cai), tưởng nhớ danh tướng trấn ải biên cương.'],
    en: ['Seventh Prince Ông Hoàng Bảy Feast (Bảo Hà Temple)', 'Major Northern pilgrimage at Bảo Hà Temple (Lào Cai), honoring the historical frontier defender.'],
    zh: ['七皇子祭典（老街保河庙）', '老街省保河庙盛大庙会，纪念镇守边疆的历史名将七皇子。'] },
  { id: 'duc-thanh-tran', lunar: '20/08', palace: 'tran', color: '#c83e3b', geo: 'tamtoa',
    s: { 2026: '2026-09-30', 2027: '2027-09-20', 2028: '2028-10-08' },
    vi: ['Tiệc Đức Thánh Trần Hưng Đạo ("Tháng Tám giỗ Cha")', 'Đại lễ tưởng niệm Quốc công Tiết chế Trần Hưng Đạo tại Đền Kiếp Bạc và hệ thống đền thờ Trần Triều toàn quốc.'],
    en: ['Feast of Saint Trần Hưng Đạo ("Eighth Month Father\'s Feast")', 'National cultural commemoration of 13th-century hero Trần Hưng Đạo across Northern Vietnam sanctuaries.'],
    zh: ['陈兴道圣父祭典（“八月父忌”）', '纪念十三世纪抗元民族英雄陈兴道的盛大传统庙会。'] },
  { id: 'den-dong-bang', lunar: '22/08', palace: 'thoai', color: '#d8dee9', geo: 'quannhat',
    s: { 2026: '2026-10-02', 2027: '2027-09-22', 2028: '2028-10-10' },
    vi: ['Lễ hội Đền Đồng Bằng (Vua Cha Bát Hải Động Đình)', 'Đại lễ truyền thống tại Đền Đồng Bằng (Quỳnh Phụ, Thái Bình) với nghi thức rước và diễn xướng cổ.'],
    en: ['Đồng Bằng Temple Festival (King Bát Hải Động Đình)', 'Historic autumn festival at Đồng Bằng Temple (Thái Bình) celebrating the sovereign of the Water Realm.'],
    zh: ['同平庙会（八海洞庭父王）', '太平省同平古庙秋季传统庙会与巡游仪式。'] },
  { id: 'co-chin-song-son', lunar: '09/09', palace: 'thien', color: '#e07a9a', geo: 'cochin',
    s: { 2026: '2026-10-18', 2027: '2027-10-08', 2028: '2028-10-26' },
    vi: ['Tiệc Cô Chín Sòng Sơn (Đền Cô Chín Giếng)', 'Ngày tiệc chính tại Đền Cô Chín Giếng – Đền Sòng Sơn (Bỉm Sơn, Thanh Hóa), nổi tiếng với dòng suối thiêng.'],
    en: ['Ninth Damsel Cô Chín Feast (Sòng Sơn)', 'Annual celebration at Cô Chín Giếng & Sòng Sơn Temple (Thanh Hóa), famed for its clear mountain spring.'],
    zh: ['九姑祭典（清化松庙）', '清化省九姑井与松庙年度祭典，以清澈圣泉闻名。'] },
  { id: 'chau-be-bac-le', lunar: '20/09', palace: 'nhac', color: '#2f8f5b', geo: 'chaube',
    s: { 2026: '2026-10-29', 2027: '2027-10-19', 2028: '2028-11-06' },
    vi: ['Lễ hội Đền Bắc Lệ — Tiệc Chầu Bé Thượng Ngàn', 'Lễ hội lớn vùng Đông Bắc tại Đền Bắc Lệ (Hữu Lũng, Lạng Sơn) tôn vinh Mẫu Thượng Ngàn và Chầu Bé.'],
    en: ['Bắc Lệ Temple Festival (Chầu Bé Thượng Ngàn)', 'Major highland festival at Bắc Lệ Temple (Lạng Sơn) celebrating the Mountain Palace Ladies.'],
    zh: ['北丽庙会（上千小夫人）', '谅山省北丽古庙盛大庙会，敬奉上千圣母与岳府诸位夫人。'] },
  { id: 'ong-hoang-muoi', lunar: '10/10', palace: 'dia', color: '#e6b552', geo: 'ongmuoi',
    s: { 2026: '2026-11-18', 2027: '2027-11-07', 2028: '2028-11-25' },
    vi: ['Chính Tiệc Ông Hoàng Mười (Nghệ An)', 'Đại lễ mùa đông tại Đền Ông Hoàng Mười (Hưng Nguyên, Nghệ An), tôn vinh vị văn võ song toàn xứ Nghệ.'],
    en: ['Tenth Prince Ông Hoàng Mười Feast (Nghệ An)', 'Grand festival at Ông Hoàng Mười Temple (Nghệ An), celebrating the scholar-warrior prince of Central Vietnam.'],
    zh: ['十皇子祭典（义安省）', '义安省十皇子庙盛大祭典，纪念文武双全的义安英豪。'] },
  { id: 'chau-de-nhi', lunar: '10/11', palace: 'nhac', color: '#2f8f5b', geo: 'chaudn',
    s: { 2026: '2026-12-18', 2027: '2027-12-07', 2028: '2028-12-25' },
    vi: ['Tiệc Chầu Đệ Nhị Thượng Ngàn (Đền Đông Cuông)', 'Ngày tiệc cuối năm tại Đền Đông Cuông (Văn Yên, Yên Bái) bên bờ sông Hồng, nổi tiếng với lễ rước Mẫu Thượng Ngàn.'],
    en: ['Second Lady Chầu Đệ Nhị Feast (Đông Cuông Temple)', 'Year-end celebration at Đông Cuông Temple (Yên Bái) along the Red River honoring the Mountain Mother & Second Lady.'],
    zh: ['上千二夫人祭典（东光庙）', '安沛省红河畔东光古庙岁末大典，敬奉上千圣母与第二夫人。'] }
];

const PALACE_META = {
  thien: { color: '#c83e3b', en: 'Heaven Palace (Thiên Phủ)', vi: 'Thiên Phủ', zh: '天府' },
  nhac:  { color: '#2f8f5b', en: 'Forest & Mountain (Nhạc Phủ)', vi: 'Nhạc Phủ', zh: '岳府' },
  thoai: { color: '#9ab0c7', en: 'Water Palace (Thoải Phủ)', vi: 'Thoải Phủ', zh: '水府' },
  dia:   { color: '#e6b552', en: 'Earth Palace (Địa Phủ)', vi: 'Địa Phủ', zh: '地府' },
  tran:  { color: '#d4733b', en: 'Trần Dynasty Saints', vi: 'Trần Triều', zh: '陈朝圣系' }
};

const SHRINE_PALACE = {
  tamtoa: 'thien', phutayho: 'thien', chuanh: 'nhac', chuatb: 'nhac', quannhat: 'thoai',
  quantam: 'thoai', quanngu: 'thoai', chaudn: 'nhac', chaulu: 'nhac', chaube: 'nhac',
  ongbay: 'nhac', ongmuoi: 'dia', cobo: 'thoai', cosau: 'nhac', cochin: 'thien'
};

module.exports = function buildTools(ctx) {
  const { DOM, LANGS, HL, ORG, THUC_THE, GEO_DEN, GLOSSARY, U, rel, esc, en0, abs, ldTag, trang, ghi, sitemap, w, RIT } = ctx;

  /* ========================================================================
     1. INTERACTIVE FESTIVAL CALENDAR (2026-2028) + COUNTDOWN + .ICS + EVENT LD
     ======================================================================== */
  const altF = Object.fromEntries(LANGS.map(x => [x, DOM + U.festivals(x)]));
  for (const l of LANGS) {
    const tu = U.festivals(l), url = DOM + tu;
    const title = en0(l,
      'Đạo Mẫu Festival Calendar 2026–2028 (Lunar to Solar & .ics)',
      'Lịch Tiệc Đạo Mẫu 2026–2028: Quy Đổi Âm – Dương & Đếm Ngược',
      '越南母道庙会日历 2026–2028（农历公历自动换算与倒计时）'
    );
    const desc = en0(l,
      'Interactive Đạo Mẫu festival calendar (2026–2028) converting 16 major Vietnamese lunar feast days (Phủ Dầy 3/3, Bảo Hà 17/7, Ông Hoàng Mười 10/10) to exact GMT+7 solar dates with free .ics download.',
      'Tra cứu tự động 16 ngày đại tiệc Đạo Mẫu năm 2026, 2027, 2028 (Phủ Dầy 3/3 ÂL, Bảo Hà 17/7 ÂL, Ông Hoàng Mười 10/10 ÂL) quy đổi chuẩn Dương lịch GMT+7, đếm ngược và tải lịch .ics miễn phí.',
      '2026至2028年越南道母16大传统庙会（府曳三月三、保河七月十七、十皇子十月初十）农历转公历精准换算表，支持倒计时与免费 .ics 日历下载。'
    );

    const eventsLd = FEASTS.map(f => {
      const g = GEO_DEN[f.geo];
      const solar = f.s[2026] >= '2026-12-08' ? f.s[2026] : f.s[2027];
      return {
        '@type': 'Event',
        name: f[l][0],
        description: f[l][1],
        startDate: solar,
        endDate: solar,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        isAccessibleForFree: true,
        location: g ? { '@type': 'LandmarksOrHistoricalBuildings', name: l === 'vi' ? g.name : g.en, address: { '@type': 'PostalAddress', addressLocality: g.loc, addressCountry: 'VN' }, geo: { '@type': 'GeoCoordinates', latitude: g.lat, longitude: g.lng } } : { '@type': 'Place', name: 'Northern Vietnam' },
        organizer: { '@id': DOM + '/#org' },
        url
      };
    });

    const faqItems = l === 'vi' ? [
      ['Lịch tiệc Đạo Mẫu tính theo Âm lịch hay Dương lịch?', 'Toàn bộ các ngày tiệc Đạo Mẫu (như 3/3 Tiệc Mẫu Liễu Hạnh, 17/7 Tiệc Ông Hoàng Bảy, 10/10 Tiệc Ông Hoàng Mười) đều cố định theo Âm lịch Việt Nam (múi giờ GMT+7). Công cụ này tự động quy đổi sang ngày Dương lịch chính xác cho các năm 2026, 2027 và 2028.'],
      ['Hai đại lễ lớn nhất trong năm của Đạo Mẫu là khi nào?', 'Dân gian có câu "Tháng Tám giỗ Cha, tháng Ba giỗ Mẹ": mùng 3 tháng 3 Âm lịch là chính tiệc Thánh Mẫu Liễu Hạnh tại Phủ Dầy (Nam Định), và 20 tháng 8 Âm lịch là chính tiệc Đức Thánh Trần Hưng Đạo.'],
      ['Có thể thêm Lịch Tiệc Đạo Mẫu vào Google Calendar trên điện thoại không?', 'Có. Chỉ cần bấm nút "Thêm lịch (.ics)" ở từng ngày tiệc hoặc tải trọn bộ lịch của năm — điện thoại iPhone, Android và Google Calendar đều tự nhận đúng ngày Dương lịch miễn phí.'],
      ['Năm 2028 có tháng nhuận Âm lịch có ảnh hưởng đến ngày tiệc không?', 'Có. Năm 2028 nhuận tháng 5 Âm lịch nên các ngày tiệc từ tháng 6 Âm lịch trở đi (Cô Bơ, Ông Hoàng Bảy, Đức Thánh Trần, Ông Hoàng Mười...) sẽ lùi sâu hơn theo Dương lịch so với năm 2026–2027. Bảng quy đổi trên trang đã tính chính xác theo lịch Việt Nam GMT+7.']
    ] : l === 'zh' ? [
      ['越南母道庙会按农历还是公历计算？', '所有道母传统庙会（如三月三柳杏圣母、七月十七保河七皇子、十月初十十皇子）均固定按越南农历（GMT+7）举行，本工具已精准换算2026–2028年公历日期。'],
      ['一年中最盛大的两个道母传统祭典是哪天？', '越南民谚云“八月父忌、三月母忌”：农历三月初三为南定府曳柳杏圣母大典，农历八月二十为陈兴道圣父大典。'],
      ['能否一键导入手机或 Google 日历？', '可以。点击任一庙会旁的“.ics”按钮或整年下载按钮，即可免费导入 iPhone、Android 或 Google Calendar。'],
      ['2028年农历闰五月会影响下半年庙会日期吗？', '会。2028年越南农历闰五月，因此农历六月之后的庙会公历日期会相对推后，本页换算已严格按越南天文历法处理。']
    ] : [
      ['Are Đạo Mẫu festivals based on the Lunar or Solar calendar?', 'All traditional Đạo Mẫu feast days follow the Vietnamese Lunar Calendar (GMT+7). This interactive tool converts 16 major festivals into exact solar dates for 2026, 2027, and 2028.'],
      ['What are the two biggest annual festivals in Đạo Mẫu?', 'As the classic proverb says—"Eighth Month Father\'s Feast, Third Month Mother\'s Feast"—the 3rd day of the 3rd lunar month honors Holy Mother Liễu Hạnh (Phủ Dầy), and the 20th day of the 8th lunar month honors Saint Trần Hưng Đạo.'],
      ['Can I add Đạo Mẫu feast dates to Google Calendar or Apple Calendar?', 'Yes. Click the ".ics" button next to any feast day—or download the full annual .ics file—for instant, free import into Google Calendar, iOS, or Outlook.'],
      ['Does the 2028 lunar leap month shift festival dates?', 'Yes. 2028 includes a Vietnamese leap 5th lunar month, shifting lunar months 6 through 12 later in the Gregorian calendar—already accurately reflected in the 2028 tab above.']
    ];

    const ld = ldTag({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', '@id': url + '#page', url, name: title, description: desc, inLanguage: HL[l], isPartOf: { '@id': DOM + '/#site' }, about: THUC_THE },
      ...eventsLd,
      { '@type': 'FAQPage', mainEntity: faqItems.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home(l) }, { '@type': 'ListItem', position: 2, name: en0(l, 'Festival Calendar', 'Lịch Tiệc Âm–Dương', '庙会日历'), item: url }] }
    ] });

    const clientData = FEASTS.map(f => {
      const g = GEO_DEN[f.geo];
      return { id: f.id, lunar: f.lunar, palace: f.palace, color: f.color, s: f.s, name: f[l][0], desc: f[l][1], shrine: g ? (l === 'vi' ? g.name : g.en) : 'Northern Vietnam', loc: g ? g.loc : 'Vietnam', lat: g ? g.lat : 21.0285, lng: g ? g.lng : 105.8542 };
    });

    const rowsHtml = clientData.map(f => {
      const pm = PALACE_META[f.palace];
      return `<tr data-palace="${f.palace}" data-id="${f.id}">
        <td><b>${esc(f.lunar)} ${en0(l, 'Lunar', 'ÂL', '农历')}</b><br><span class="sol-val" data-y2026="${f.s[2026]}" data-y2027="${f.s[2027]}" data-y2028="${f.s[2028]}">${f.s[2026]}</span></td>
        <td><b>${esc(f.name)}</b><br><small style="color:var(--mo)">${esc(f.desc)}</small></td>
        <td><span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:12px;border:1px solid ${f.color};color:var(--chu)">${esc(pm[l])}</span><br><small style="color:var(--mo)">${esc(f.shrine)} · ${esc(f.loc)}</small></td>
        <td><button type="button" class="ics-btn" data-id="${f.id}" style="background:transparent;color:var(--vang2);border:1px solid var(--vien);border-radius:8px;padding:6px 10px;cursor:pointer;font:600 12px var(--sans)">+ .ics</button></td>
      </tr>`;
    }).join('');

    const than = `<article class="van" style="max-width:940px">
<p class="ngay"><a href="${rel(tu, U.home(l))}">Đạo Mẫu</a> · ${en0(l, 'Interactive Cultural Utility (GMT+7)', 'Công cụ tra cứu Âm – Dương lịch chuẩn Việt Nam (GMT+7)', '越南农历公历交互工具（GMT+7）')}</p>
<h1>${esc(title)}</h1>
<p>${esc(desc)}</p>

<div id="next-feast" style="background:var(--nen2);border:1px solid var(--vang);border-radius:14px;padding:16px 20px;margin:18px 0">
  <div style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--vang2)">${en0(l, 'Upcoming Feast Countdown', 'Đếm ngược đại tiệc sắp tới', '下一场大典倒计时')}</div>
  <div id="nf-body" style="font:700 20px var(--serif);color:var(--chu);margin-top:4px">${esc(FEASTS[15][l][0])} — ${FEASTS[15].lunar} (${FEASTS[15].s[2026]})</div>
</div>

<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin:16px 0">
  <div class="yr-tabs" style="display:flex;gap:8px;flex-wrap:wrap">
    <button type="button" class="yr-btn on" data-yr="2026" style="padding:8px 14px;border-radius:10px;border:1px solid var(--vang);background:var(--vang);color:#2a1206;font-weight:700;cursor:pointer">2026</button>
    <button type="button" class="yr-btn" data-yr="2027" style="padding:8px 14px;border-radius:10px;border:1px solid var(--vien);background:transparent;color:var(--chu);font-weight:600;cursor:pointer">2027</button>
    <button type="button" class="yr-btn" data-yr="2028" style="padding:8px 14px;border-radius:10px;border:1px solid var(--vien);background:transparent;color:var(--chu);font-weight:600;cursor:pointer">2028</button>
  </div>
  <div style="display:flex;gap:8px;flex-wrap:wrap">
    <select id="pal-filter" aria-label="Filter palace" style="background:var(--nen2);color:var(--chu);border:1px solid var(--vien);border-radius:10px;padding:8px 12px;font:500 14px var(--sans)">
      <option value="all">${en0(l, 'All Palaces (16 feasts)', 'Tất cả các Phủ (16 tiệc)', '全部四府（16场）')}</option>
      ${Object.entries(PALACE_META).map(([k, v]) => `<option value="${k}">${esc(v[l])}</option>`).join('')}
    </select>
    <button type="button" id="dl-all-ics" style="background:var(--vang);color:#2a1206;border:none;border-radius:10px;padding:8px 14px;font:700 13px var(--sans);cursor:pointer">${en0(l, 'Download Full Year (.ics)', 'Tải trọn bộ lịch năm (.ics)', '下载全年日历 (.ics)')}</button>
  </div>
</div>

<div style="overflow-x:auto">
<table class="tt" id="feast-tbl">
<thead><tr><th>${en0(l, 'Lunar / Solar', 'Âm / Dương lịch', '农历 / 公历')}</th><th>${en0(l, 'Festival & Meaning', 'Tên tiệc & Ý nghĩa', '庙会名称与寓意')}</th><th>${en0(l, 'Palace & Main Shrine', 'Phủ & Đền chính', '所属府别与圣地')}</th><th>${en0(l, 'Calendar', 'Lưu lịch', '日历')}</th></tr></thead>
<tbody>${rowsHtml}</tbody>
</table>
</div>

<h2>${en0(l, 'Frequently Asked Questions', 'Câu hỏi thường gặp về Lịch Tiệc Đạo Mẫu', '常见问题')}</h2>
<dl class="gl-list">${faqItems.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>

<p style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px">
  <a class="nut" href="${rel(tu, U.map(l))}">${en0(l, 'Explore 14 Shrines Map', 'Xem Bản đồ 14 Đền Phủ', '浏览14座古庙地图')} →</a>
  <a class="nut" style="background:transparent;color:var(--vang2);border:1px solid var(--vang)" href="${rel(tu, U.dataset(l))}">${en0(l, 'Open Heritage Dataset (JSON/CSV)', 'Kho Dữ liệu Mở (JSON/CSV)', '开放文化遗产数据集')} →</a>
</p>

<script>
(function(){
  var DATA=${JSON.stringify(clientData).replace(/</g, '\\u003c')};
  var curYr='2026', txtDays=${JSON.stringify(en0(l, 'days left', 'ngày nữa', '天后'))}, txtToday=${JSON.stringify(en0(l, 'Today!', 'Hôm nay!', '就是今天！'))};
  function fmtSolar(iso){var p=iso.split('-');return p[2]+'/'+p[1]+'/'+p[0];}
  function updateCountdown(){
    var now=new Date(), todayIso=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
    var best=null;
    ['2026','2027','2028'].forEach(function(y){
      DATA.forEach(function(f){
        var d=f.s[y];
        if(d>=todayIso && (!best || d<best.d)) best={d:d,f:f};
      });
    });
    if(best){
      var diff=Math.round((new Date(best.d+'T00:00:00')-new Date(todayIso+'T00:00:00'))/86400000);
      var badge=diff===0?txtToday:diff+' '+txtDays;
      document.getElementById('nf-body').textContent=best.f.name+' — '+best.f.lunar+' ('+fmtSolar(best.d)+') · '+badge;
    }
  }
  function setYear(yr){
    curYr=String(yr);
    document.querySelectorAll('.yr-btn').forEach(function(b){
      var on=b.getAttribute('data-yr')===curYr;
      b.style.background=on?'var(--vang)':'transparent';
      b.style.color=on?'#2a1206':'var(--chu)';
      b.style.borderColor=on?'var(--vang)':'var(--vien)';
    });
    document.querySelectorAll('.sol-val').forEach(function(sp){
      var iso=sp.getAttribute('data-y'+curYr);
      if(iso) sp.textContent=fmtSolar(iso);
    });
  }
  function makeIcs(items, fname){
    var lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ADELA//DaoMau Festival Calendar//EN','CALSCALE:GREGORIAN'];
    items.forEach(function(f){
      var iso=f.s[curYr]; if(!iso) return;
      var dt=iso.replace(/-/g,'');
      lines.push('BEGIN:VEVENT','UID:'+f.id+'-'+curYr+'@daomau.adela.com.vn','DTSTART;VALUE=DATE:'+dt,'SUMMARY:'+f.name+' ('+f.lunar+' AL)','LOCATION:'+f.shrine+', '+f.loc,'DESCRIPTION:'+f.desc+' — https://daomau.adela.com.vn','END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    var blob=new Blob([lines.join('\\r\\n')],{type:'text/calendar;charset=utf-8'});
    var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=fname; a.click();
  }
  document.querySelectorAll('.yr-btn').forEach(function(b){b.addEventListener('click',function(){setYear(b.getAttribute('data-yr'));});});
  document.getElementById('pal-filter').addEventListener('change',function(e){
    var v=e.target.value;
    document.querySelectorAll('#feast-tbl tbody tr').forEach(function(tr){tr.style.display=(v==='all'||tr.getAttribute('data-palace')===v)?'':'none';});
  });
  document.querySelectorAll('.ics-btn').forEach(function(b){
    b.addEventListener('click',function(){
      var f=DATA.find(function(x){return x.id===b.getAttribute('data-id');});
      if(f) makeIcs([f],'daomau-'+f.id+'-'+curYr+'.ics');
    });
  });
  document.getElementById('dl-all-ics').addEventListener('click',function(){makeIcs(DATA,'daomau-festivals-'+curYr+'.ics');});
  setYear(new Date().getFullYear()>=2027 && new Date().getFullYear()<=2028 ? new Date().getFullYear() : 2026);
  updateCountdown();
})();
</script>
</article>`;

    ghi(tu.slice(1) + 'index.html', trang(l, tu, altF, { title, description: desc, ogType: 'website' }, '/web/img/uploads/bai6-temple-etiquette-cover.webp', ld, than));
  }
  sitemap.push({ alt: altF, pri: '0.9', img: abs('/web/img/uploads/bai6-temple-etiquette-cover.webp'), imgTitle: 'Đạo Mẫu Festival Calendar 2026-2028' });

  /* ========================================================================
     2. INTERACTIVE 14-SHRINE SACRED MAP (LEAFLET + OSM + GEO ITEMLIST LD)
     ======================================================================== */
  const altM = Object.fromEntries(LANGS.map(x => [x, DOM + U.map(x)]));
  const shrineList = Object.entries(GEO_DEN).map(([id, d]) => ({
    id, name_vi: d.name, name_en: d.en, loc: d.loc, lat: d.lat, lng: d.lng,
    palace: SHRINE_PALACE[id] || 'thien',
    color: (PALACE_META[SHRINE_PALACE[id] || 'thien'] || PALACE_META.thien).color,
    gmaps: `https://www.google.com/maps/search/?api=1&query=${d.lat},${d.lng}`
  }));

  for (const l of LANGS) {
    const tu = U.map(l), url = DOM + tu;
    const title = en0(l,
      'Interactive Đạo Mẫu Sacred Temples Map: 14 Historic Shrines GPS',
      'Bản Đồ Đền Phủ Đạo Mẫu Tương Tác: Tọa Độ GPS 14 Di Tích Linh Thiêng',
      '越南道母圣地互动地图：14座历史古庙GPS坐标导览'
    );
    const desc = en0(l,
      'Explore 14 historic Đạo Mẫu Mother Goddess temples across Northern & Central Vietnam on an interactive map with verified WGS84 GPS coordinates and Google Maps directions.',
      'Bản đồ tương tác 14 đền phủ Đạo Mẫu tiêu biểu miền Bắc & Bắc Trung Bộ (Phủ Dầy, Phủ Tây Hồ, Đền Bảo Hà, Đền Bắc Lệ, Đền Ông Hoàng Mười...) kèm tọa độ GPS chuẩn và chỉ đường Google Maps.',
      '交互式探索越南北部与中北部14座标志性道母圣殿（府曳、西湖府、保河庙、北丽庙、十皇子庙等），附精准WGS84地理坐标与谷歌地图导航。'
    );

    const ld = ldTag({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', '@id': url + '#map', url, name: title, description: desc, inLanguage: HL[l], isPartOf: { '@id': DOM + '/#site' }, about: THUC_THE,
        mainEntity: { '@type': 'ItemList', numberOfItems: shrineList.length, itemListElement: shrineList.map((s, idx) => ({
          '@type': 'ListItem', position: idx + 1,
          item: { '@type': 'LandmarksOrHistoricalBuildings', name: l === 'vi' ? s.name_vi : s.name_en, address: { '@type': 'PostalAddress', addressLocality: s.loc, addressCountry: 'VN' }, geo: { '@type': 'GeoCoordinates', latitude: s.lat, longitude: s.lng }, hasMap: s.gmaps }
        })) } },
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home(l) }, { '@type': 'ListItem', position: 2, name: en0(l, 'Sacred Temples Map', 'Bản đồ Đền Phủ', '圣殿地图'), item: url }] }
    ] });

    const cardsHtml = shrineList.map(s => {
      const pm = PALACE_META[s.palace];
      const sName = l === 'vi' ? s.name_vi : s.name_en;
      return `<li style="list-style:none;background:var(--nen2);border:1px solid var(--vien);border-radius:14px;padding:14px 16px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><span style="width:10px;height:10px;border-radius:50%;background:${s.color};display:inline-block"></span><small style="color:var(--vang2)">${esc(pm[l])}</small></div>
        <b style="display:block;font:700 17px var(--serif);color:var(--chu)">${esc(sName)}</b>
        <div style="font-size:13.5px;color:var(--mo);margin:4px 0">${esc(s.loc)} · GPS: <code>${s.lat}, ${s.lng}</code></div>
        <a href="${s.gmaps}" target="_blank" rel="noopener" style="font-size:13px;color:var(--vang2);text-decoration:none">${en0(l, 'Open in Google Maps', 'Chỉ đường Google Maps', '在谷歌地图中打开')} →</a>
      </li>`;
    }).join('');

    const mapData = shrineList.map(s => ({ id: s.id, name: l === 'vi' ? s.name_vi : s.name_en, loc: s.loc, lat: s.lat, lng: s.lng, color: s.color, palace: PALACE_META[s.palace][l], gmaps: s.gmaps }));

    const than = `<article class="van" style="max-width:960px">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossorigin="">
<p class="ngay"><a href="${rel(tu, U.home(l))}">Đạo Mẫu</a> · ${en0(l, 'Sacred Geography (WGS84 Verified)', 'Bản đồ Địa linh Tứ Phủ (Tọa độ WGS84)', '四府圣地地理坐标')}</p>
<h1>${esc(title)}</h1>
<p>${esc(desc)}</p>

<div id="dm-map" style="height:460px;width:100%;border-radius:16px;border:1px solid var(--vang);margin:18px 0;background:#1f100e;z-index:1"></div>

<h2>${en0(l, 'Directory of 14 Historic Đạo Mẫu Sanctuaries', 'Danh bạ 14 Đền Phủ Đạo Mẫu tiêu biểu', '14座标志性道母古庙名录')}</h2>
<ul style="display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px;padding:0;margin:16px 0">${cardsHtml}</ul>

<p style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px">
  <a class="nut" href="${rel(tu, U.festivals(l))}">${en0(l, 'View Festival Calendar 2026–2028', 'Xem Lịch Tiệc 2026–2028', '查看庙会日历')} →</a>
  <a class="nut" style="background:transparent;color:var(--vang2);border:1px solid var(--vang)" href="${rel(tu, '/pl/')}?ngu=${l}">${en0(l, 'Walk Inside 3D Temple Courtyard', 'Vào Sân Đền Tương Tác 3D', '进入3D互动圣殿')} →</a>
</p>

<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" crossorigin=""></script>
<script>
(function(){
  if(!window.L) return;
  var SH=${JSON.stringify(mapData).replace(/</g, '\\u003c')};
  var lblDir=${JSON.stringify(en0(l, 'Google Maps Directions', 'Chỉ đường Google Maps', '谷歌地图导航'))};
  var map=L.map('dm-map').setView([20.65,105.75],7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; OpenStreetMap contributors'}).addTo(map);
  SH.forEach(function(s){
    var m=L.circleMarker([s.lat,s.lng],{radius:8,fillColor:s.color,color:'#f6dc96',weight:2,opacity:1,fillOpacity:0.92}).addTo(map);
    m.bindPopup('<div style="color:#160807;font-family:sans-serif;min-width:190px"><b>'+s.name+'</b><br><span style="font-size:12px;color:#555">'+s.palace+' · '+s.loc+'</span><br><span style="font-size:11px">GPS: '+s.lat+', '+s.lng+'</span><br><a href="'+s.gmaps+'" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;font-weight:700;color:#8a2a1e">'+lblDir+' &rarr;</a></div>');
  });
})();
</script>
</article>`;

    ghi(tu.slice(1) + 'index.html', trang(l, tu, altM, { title, description: desc, ogType: 'website' }, '/web/img/uploads/bai6-temple-etiquette-cover.webp', ld, than));
  }
  sitemap.push({ alt: altM, pri: '0.9', img: abs('/web/img/uploads/bai6-temple-etiquette-cover.webp'), imgTitle: 'Interactive Map of 14 Đạo Mẫu Sacred Temples in Vietnam' });

  /* ========================================================================
     3. OPEN CULTURAL HERITAGE DATASET (JSON + CSV + DATASET JSON-LD)
     ======================================================================== */
  const datasetObj = {
    name: 'Vietnamese Đạo Mẫu (Mother Goddess Worship) Open Cultural Heritage Dataset',
    version: '1.0.0',
    license: 'CC-BY-4.0 (https://creativecommons.org/licenses/by/4.0/)',
    publisher: { name: ORG.name, url: DOM + '/en/', email: ORG.email },
    unesco_reference: 'https://ich.unesco.org/en/RL/practices-related-to-the-viet-beliefs-in-the-mother-goddesses-of-three-realms-01064',
    wikidata_entities: { dao_mau: 'Q5221505', len_dong: 'Q6711248', chau_van: 'Q5119040' },
    updated: new Date().toISOString().slice(0, 10),
    counts: { spirits: w.DM_GIA.length, shrines: shrineList.length, glossary_terms: GLOSSARY.length, festivals: FEASTS.length },
    spirits: w.DM_GIA.map(g => {
      const r = RIT[g.id] || {};
      return { id: g.id, name_en: g.en, name_vi: g.vi, name_zh: g.zh || g.en, group: g.nhom, robe_hex: g.ao, palace: r.palace || null, url_en: DOM + U.gia('en', g), url_vi: DOM + U.gia('vi', g), url_zh: DOM + U.gia('zh', g) };
    }),
    shrines: shrineList.map(s => ({ id: s.id, name_vi: s.name_vi, name_en: s.name_en, location: s.loc, palace: s.palace, latitude: s.lat, longitude: s.lng, google_maps: s.gmaps })),
    glossary: GLOSSARY.map(g => ({ id: g.id, en: { term: g.en[0], definition: g.en[1] }, vi: { term: g.vi[0], definition: g.vi[1] }, zh: { term: g.zh[0], definition: g.zh[1] } })),
    festivals_2026_2028: FEASTS.map(f => ({ id: f.id, lunar_dd_mm: f.lunar, palace: f.palace, solar_gmt7: f.s, name_en: f.en[0], name_vi: f.vi[0], name_zh: f.zh[0], shrine_id: f.geo }))
  };
  ghi('data/daomau-heritage-dataset.json', JSON.stringify(datasetObj, null, 2) + '\n');

  const csvEsc = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const csvLines = ['id,name_vi,name_en,location,palace,latitude,longitude,google_maps_url'].concat(
    shrineList.map(s => [s.id, s.name_vi, s.name_en, s.loc, s.palace, s.lat, s.lng, s.gmaps].map(csvEsc).join(','))
  );
  ghi('data/daomau-shrines-geo.csv', '\uFEFF' + csvLines.join('\n') + '\n');

  const altD = Object.fromEntries(LANGS.map(x => [x, DOM + U.dataset(x)]));
  const jsonUrl = DOM + '/data/daomau-heritage-dataset.json';
  const csvUrl = DOM + '/data/daomau-shrines-geo.csv';

  for (const l of LANGS) {
    const tu = U.dataset(l), url = DOM + tu;
    const title = en0(l,
      'Đạo Mẫu Open Cultural Heritage Dataset (JSON / CSV · CC BY 4.0)',
      'Kho Dữ Liệu Mở Di Sản Đạo Mẫu (JSON / CSV · Giấy phép CC BY 4.0)',
      '越南母道开放文化遗产数据集（JSON / CSV · CC BY 4.0）'
    );
    const desc = en0(l,
      `Free trilingual open dataset (CC BY 4.0) documenting Vietnam's UNESCO Đạo Mẫu heritage: ${w.DM_GIA.length} spirits, ${shrineList.length} historic temple WGS84 GPS coordinates, ${GLOSSARY.length} glossary terms, and ${FEASTS.length} lunar-solar festivals (2026–2028).`,
      `Bộ dữ liệu mở phi thương mại 3 ngôn ngữ (CC BY 4.0) về Di sản UNESCO Đạo Mẫu: ${w.DM_GIA.length} giá hầu, tọa độ GPS ${shrineList.length} đền phủ lịch sử, ${GLOSSARY.length} thuật ngữ và ${FEASTS.length} đại tiệc Âm–Dương lịch (2026–2028).`,
      `免费开源的越南联合国非遗母道三语数据集（CC BY 4.0）：涵盖${w.DM_GIA.length}位神驾、${shrineList.length}座历史古庙WGS84坐标、${GLOSSARY.length}条三语术语与${FEASTS.length}场2026–2028庙会历表。`
    );

    const ld = ldTag({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'Dataset', '@id': url + '#dataset', name: title, description: desc, url, version: '1.0.0', license: 'https://creativecommons.org/licenses/by/4.0/', isAccessibleForFree: true, inLanguage: ['en', 'vi', 'zh-Hans'],
        keywords: ['Đạo Mẫu', 'Vietnamese Mother Goddess worship', 'UNESCO Intangible Cultural Heritage', 'Hầu Đồng', 'Chầu Văn', 'Vietnamese Folklore Dataset', 'Cultural Geography'],
        creator: { '@id': DOM + '/#org' }, publisher: { '@id': DOM + '/#org' }, about: THUC_THE,
        spatialCoverage: { '@type': 'Place', name: 'Vietnam', geo: { '@type': 'GeoShape', box: '18.5 104.2 22.3 106.8' } },
        distribution: [
          { '@type': 'DataDownload', name: 'Full Trilingual Đạo Mẫu Dataset (JSON)', encodingFormat: 'application/json', contentUrl: jsonUrl },
          { '@type': 'DataDownload', name: '14 Historic Đạo Mẫu Shrines GeoCoordinates (CSV)', encodingFormat: 'text/csv', contentUrl: csvUrl }
        ] },
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home(l) }, { '@type': 'ListItem', position: 2, name: en0(l, 'Open Dataset', 'Dữ liệu mở', '开放数据集'), item: url }] }
    ] });

    const than = `<article class="van" style="max-width:860px">
<p class="ngay"><a href="${rel(tu, U.home(l))}">Đạo Mẫu</a> · Open Data (CC BY 4.0) · v1.0.0</p>
<h1>${esc(title)}</h1>
<p>${esc(desc)}</p>

<div style="display:flex;flex-wrap:wrap;gap:12px;margin:20px 0">
  <a class="nut" href="${rel(tu, '/data/daomau-heritage-dataset.json')}" download>⬇ ${en0(l, 'Download Full Dataset (JSON)', 'Tải Trọn Bộ Dữ Liệu (JSON)', '下载完整数据集 (JSON)')}</a>
  <a class="nut" style="background:transparent;color:var(--vang2);border:1px solid var(--vang)" href="${rel(tu, '/data/daomau-shrines-geo.csv')}" download>⬇ ${en0(l, 'Download Shrines GPS (CSV)', 'Tải Tọa Độ 14 Đền Phủ (CSV)', '下载14座古庙GPS (CSV)')}</a>
</div>

<h2>${en0(l, 'What Is Inside the Dataset?', 'Cấu trúc bộ dữ liệu mở', '数据集结构说明')}</h2>
<table class="tt">
<thead><tr><th>${en0(l, 'Module', 'Bảng dữ liệu', '数据模块')}</th><th>${en0(l, 'Records', 'Số lượng', '条目数')}</th><th>${en0(l, 'Fields Included', 'Trường thông tin', '包含字段')}</th></tr></thead>
<tbody>
<tr><td><b>spirits</b></td><td>${w.DM_GIA.length}</td><td><code>id, name_en, name_vi, name_zh, group, robe_hex, palace, url_{en,vi,zh}</code></td></tr>
<tr><td><b>shrines</b></td><td>${shrineList.length}</td><td><code>id, name_vi, name_en, location, palace, latitude, longitude, google_maps</code></td></tr>
<tr><td><b>glossary</b></td><td>${GLOSSARY.length}</td><td><code>id, en/vi/zh term &amp; verified cultural definition</code></td></tr>
<tr><td><b>festivals_2026_2028</b></td><td>${FEASTS.length}</td><td><code>id, lunar_dd_mm, palace, solar_gmt7 (2026-2028), trilingual names</code></td></tr>
</tbody>
</table>

<h2>${en0(l, 'License & How to Cite', 'Giấy phép & Cách trích dẫn', '许可协议与引用方式')}</h2>
<p>${en0(l,
  'Released under Creative Commons Attribution 4.0 International (CC BY 4.0) for researchers, educators, journalists, travel platforms, and open AI benchmarks. Please credit:',
  'Phát hành miễn phí theo giấy phép quốc tế Creative Commons Attribution 4.0 (CC BY 4.0) dành cho nhà nghiên cứu, sinh viên, báo chí và hệ thống tri thức mở. Khi sử dụng vui lòng ghi nguồn:',
  '本数据集遵循国际知识共享署名 4.0 许可协议（CC BY 4.0）向学者、媒体、教育及开放AI研究免费开放。引用格式：'
)}</p>
<pre style="background:var(--nen2);border:1px solid var(--vien);border-radius:12px;padding:14px;overflow-x:auto;font-size:13px;color:var(--vang2)">ADELA Đạo Mẫu Digital Heritage Archive (2026). Vietnamese Đạo Mẫu Open Cultural Heritage Dataset (v1.0.0) [Data set]. https://daomau.adela.com.vn/en/dataset/</pre>
</article>`;

    ghi(tu.slice(1) + 'index.html', trang(l, tu, altD, { title, description: desc, ogType: 'website' }, '/web/img/og.jpg', ld, than));
  }
  sitemap.push({ alt: altD, pri: '0.85', img: abs('/web/img/og.jpg'), imgTitle: 'Vietnamese Đạo Mẫu Open Cultural Heritage Dataset' });

  return { FEASTS, shrineList };
};
