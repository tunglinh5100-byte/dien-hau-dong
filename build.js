/* Dựng website daomau.adela.com.vn từ web/seo.json (Cloudflare Pages: Build command = node build.js, Output = /).
   Tạo ra:
   - /en/ và /vi/: trang chủ 2 thứ tiếng, thẻ 22 giá viết sẵn trong HTML (bot không chạy JS vẫn đọc được)
   - /en/rituals/<slug>/ và /vi/gia/<slug>/: trang từng giá, có hreflang nối 2 bản
   - /en/heritage/<slug>/ và /vi/di-san/<slug>/: bài viết di sản soạn trên Pages CMS (content/en|vi/posts/*.md)
   - Thông tin, SEO, FAQ từng giá lấy từ content/rituals/<id>.md (sửa trên Pages CMS)
   - /en/privacy/, /en/terms/, /vi/quyen-rieng-tu/, /vi/dieu-khoan/
   - sitemap.xml (có hreflang), robots.txt (mở cho bot AI), llms.txt, _headers, _redirects
   Cần gói js-yaml (Cloudflare tự cài từ package.json). Chạy lại nhiều lần vẫn ra cùng kết quả. */
const fs = require('fs'), path = require('path'), vm = require('vm'), YAML = require('js-yaml');
const R = __dirname, doc = f => fs.readFileSync(path.join(R, f), 'utf8'), ghi = (f, s) => { fs.mkdirSync(path.dirname(path.join(R, f)), { recursive: true }); fs.writeFileSync(path.join(R, f), s); };
const seo = JSON.parse(doc('web/seo.json')), w = {};
for (const f of ['web/gia.js', 'bangtin.js', 'bangtin-en.js', 'bangtin-zh.js']) vm.runInNewContext(doc(f), { window: w });
const S = seo.site, DOM = (S.domain || '').replace(/\/$/, ''), esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = u => /^https?:/.test(u || '') ? u : DOM + (u || '');
/* Đọc file .md có phần đầu YAML (định dạng của Pages CMS) */
const docMd = f => { const t = doc(f).replace(/^\uFEFF/, ''), m = t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/); return m ? Object.assign({}, YAML.load(m[1]) || {}, { body: m[2].trim() || (YAML.load(m[1]) || {}).body || '' }) : { body: t }; };
const dsMd = d => fs.existsSync(path.join(R, d)) ? fs.readdirSync(path.join(R, d)).filter(f => f.endsWith('.md')).map(f => docMd(path.join(d, f))) : [];
const RIT = {}; for (const r of dsMd('content/rituals')) if (r.id) RIT[r.id] = r;
const slugOf = g => (RIT[g.id] && RIT[g.id].slug) || (seo.gia && seo.gia[g.id] && seo.gia[g.id].slug) || g.id;
const ngayISO = d => d instanceof Date ? d.toISOString().slice(0, 10) : String(d || '').slice(0, 10);
const POSTS = { en: dsMd('content/en/posts'), vi: dsMd('content/vi/posts'), zh: dsMd('content/zh/posts') };
for (const l of ['en', 'vi', 'zh']) POSTS[l] = POSTS[l].filter(p => p.published && p.slug && p.title).sort((a, b) => ngayISO(b.date).localeCompare(ngayISO(a.date)));
const LANGS = ['en', 'vi', 'zh'], KHAC = { en: 'vi', vi: 'en', zh: 'vi' }; /* 04/12 anh Linh: thêm tiếng Trung giản thể (/zh/) */
const HL = { en: 'en', vi: 'vi', zh: 'zh-Hans' }, NHAN = { en: 'EN', vi: 'VI', zh: '中文' };
const ORG = { '@type': 'Organization', '@id': DOM + '/#org', name: 'Đạo Mẫu · ADELA', alternateName: 'ADELA Building JSC – Dự án Di sản Đạo Mẫu', url: DOM + '/', parentOrganization: { '@type': 'Organization', '@id': 'https://adela.com.vn/#organization', name: 'ADELA Building JSC', url: 'https://adela.com.vn/' }, logo: { '@type': 'ImageObject', url: DOM + '/favicon-512.png', width: 512, height: 512 }, email: 'lienhe@adela.com.vn', address: { '@type': 'PostalAddress', streetAddress: 'Số 15 CTT7 KĐT Kiến Hưng Luxury, phường Kiến Hưng', addressLocality: 'Hà Nội', addressCountry: 'VN' }, areaServed: 'Worldwide' };
const OG = { en: 'en_US', vi: 'vi_VN', zh: 'zh_CN' };
const SAME = [].concat(S.sameAs || [], S.tiktok ? [S.tiktok] : []).filter(u => /^https?:\/\//.test(u)); if (SAME.length) ORG.sameAs = SAME;
/* Cụm thực thể văn hoá cho Google & AI (03/12 góp ý anh Tú) */
const THUC_THE = [{ '@type': 'Thing', name: 'Đạo Mẫu (Vietnamese Mother Goddess worship)', sameAs: ['https://en.wikipedia.org/wiki/%C4%90%E1%BA%A1o_M%E1%BA%ABu', 'https://www.wikidata.org/wiki/Q5221505', 'https://ich.unesco.org/en/RL/practices-related-to-the-viet-beliefs-in-the-mother-goddesses-of-three-realms-01064'] }, { '@type': 'Thing', name: 'Hầu đồng', sameAs: ['https://en.wikipedia.org/wiki/H%E1%BA%A7u_%C4%91%E1%BB%93ng', 'https://www.wikidata.org/wiki/Q6711248'] }, { '@type': 'Thing', name: 'Chầu văn', sameAs: ['https://en.wikipedia.org/wiki/Ch%E1%BA%A7u_v%C4%83n', 'https://www.wikidata.org/wiki/Q5119040'] }];
/* Geo Entity Schema (WGS84 GeoCoordinates + LandmarksOrHistoricalBuildings cho Google Knowledge Graph & AI Search) */
const GEO_DEN = {
  tamtoa: { name: 'Phủ Dầy (Quần thể di tích Phủ Chính Tiên Hương – Vân Cát)', en: 'Phủ Dầy Mother Goddess Sanctuary', loc: 'Vụ Bản, Nam Định', lat: 20.3533, lng: 106.0967 },
  phutayho: { name: 'Phủ Tây Hồ', en: 'Phủ Tây Hồ (West Lake Mother Goddess Temple)', loc: 'Tây Hồ, Hà Nội', lat: 21.0664, lng: 105.8236 },
  chuanh: { name: 'Đền Chúa Nguyệt Hồ (Từ Linh Nguyệt Hồ)', en: 'Nguyệt Hồ Temple', loc: 'Yên Thế, Bắc Giang', lat: 21.4580, lng: 106.1950 },
  chuatb: { name: 'Đền Chúa Thác Bờ', en: 'Chúa Thác Bờ Temple', loc: 'Cao Phong – Đà Bắc, Hòa Bình', lat: 20.8175, lng: 105.2150 },
  quannhat: { name: 'Đền Đồng Bằng', en: 'Đồng Bằng Temple', loc: 'Quỳnh Phụ, Thái Bình', lat: 20.6258, lng: 106.3860 },
  quantam: { name: 'Đền Lảnh Giang', en: 'Lảnh Giang Temple', loc: 'Duy Tiên, Hà Nam', lat: 20.6272, lng: 105.9525 },
  quanngu: { name: 'Đền Tranh (Đền Quan Lớn Tuần Tranh)', en: 'Tranh Temple', loc: 'Ninh Giang, Hải Dương', lat: 20.5489, lng: 106.4522 },
  chaudn: { name: 'Đền Đông Cuông', en: 'Đông Cuông Temple', loc: 'Văn Yên, Yên Bái', lat: 21.8492, lng: 104.7570 },
  chaulu: { name: 'Đền Chầu Lục (Lục Cung Linh Từ / Đền Chín Tư)', en: 'Chầu Lục Temple (Lục Cung Linh Từ)', loc: 'Hữu Lũng, Lạng Sơn', lat: 21.5620, lng: 106.3240 },
  chaube: { name: 'Đền Bắc Lệ', en: 'Bắc Lệ Temple', loc: 'Hữu Lũng, Lạng Sơn', lat: 21.5154, lng: 106.4293 },
  ongbay: { name: 'Đền Bảo Hà (Đền Ông Hoàng Bảy)', en: 'Bảo Hà Temple (Ông Hoàng Bảy)', loc: 'Bảo Yên, Lào Cai', lat: 22.0235, lng: 104.4412 },
  ongmuoi: { name: 'Đền Ông Hoàng Mười', en: 'Ông Hoàng Mười Temple', loc: 'Hưng Nguyên, Nghệ An', lat: 18.6399, lng: 105.5325 },
  cobo: { name: 'Đền Cô Bơ (Đền Ba Bông)', en: 'Cô Bơ Temple (Ba Bông)', loc: 'Hà Trung, Thanh Hóa', lat: 20.0850, lng: 105.8920 },
  cosau: { name: 'Đền Chầu Lục – Cung Cô Sáu Sơn Trang', en: 'Cô Sáu Shrine at Chín Tư', loc: 'Hữu Lũng, Lạng Sơn', lat: 21.5620, lng: 106.3240 },
  cochin: { name: 'Đền Sòng Sơn – Đền Cô Chín Giếng', en: 'Sòng Sơn & Cô Chín Temple', loc: 'Bỉm Sơn, Thanh Hóa', lat: 20.0825, lng: 105.8950 }
};
const placeLd = (d, l) => ({ '@type': 'LandmarksOrHistoricalBuildings', name: l === 'vi' ? d.name : d.en, address: { '@type': 'PostalAddress', addressLocality: d.loc, addressCountry: 'VN' }, geo: { '@type': 'GeoCoordinates', latitude: d.lat, longitude: d.lng } });
/* Mã đo lường: điền trong Pages CMS (Cài đặt chung) thì mọi trang tự gắn */
/* 09/12 (mail anh Tú): copy đoạn > 80 ký tự thì tự nối dòng nguồn; không chặn bôi đen, không chặn bot */
const COPY_NGUON = `<script>document.addEventListener('copy',function(e){try{var t=String(getSelection()||'');if(t.length<=80||!e.clipboardData)return;var u=location.href.split('#')[0];e.clipboardData.setData('text/plain',t+'\\n\\nNguồn: Đạo Mẫu · ADELA ('+u+')');e.preventDefault()}catch(_){}});</script>\n`;
const DO_LUONG = (/^G-[A-Z0-9]+$/.test(S.ga4_id || '') ? `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${S.ga4_id}');(function(){var l=0;function g(){if(l)return;l=1;var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id=${S.ga4_id}';document.head.appendChild(s)}['pointerdown','scroll','keydown'].forEach(function(e){window.addEventListener(e,g,{once:1,passive:1})});window.addEventListener('load',function(){setTimeout(g,3000)},{once:1})})();</script>\n` : '') + (/^[a-f0-9]{20,}$/i.test(S.cf_analytics_token || '') ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${S.cf_analytics_token}"}'></script>\n` : '') + (S.bingVerify ? `<meta name="msvalidate.01" content="${esc(S.bingVerify)}">\n` : '');
/* Đường dẫn từng trang theo ngôn ngữ (bắt đầu bằng /) */
const U = {
  home: l => `/${l}/`,
  gia: (l, g) => l === 'vi' ? `/vi/gia/${slugOf(g)}/` : `/${l}/rituals/${slugOf(g)}/`,
  post: (l, s) => l === 'vi' ? `/vi/di-san/${s}/` : `/${l}/heritage/${s}/`,
  posts: l => l === 'vi' ? '/vi/di-san/' : `/${l}/heritage/`,
  about: l => l === 'vi' ? '/vi/gioi-thieu/' : `/${l}/about/`,
  privacy: l => l === 'vi' ? '/vi/quyen-rieng-tu/' : `/${l}/privacy/`,
  terms: l => l === 'vi' ? '/vi/dieu-khoan/' : `/${l}/terms/`,
  glossary: l => l === 'vi' ? '/vi/tu-dien/' : `/${l}/glossary/`,
  festivals: l => l === 'vi' ? '/vi/lich-tiec/' : `/${l}/festivals/`,
  map: l => l === 'vi' ? '/vi/ban-do/' : `/${l}/map/`,
  dataset: l => l === 'vi' ? '/vi/du-lieu-mo/' : `/${l}/dataset/`,
};
/* Đường dẫn tương đối từ trang `tu` tới `den` (để chạy được cả trên GitHub Pages lẫn tên miền riêng) */
const rel = (tu, den) => { const a = tu.split('/').filter(Boolean), b = den.split('/').filter(Boolean); let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return '../'.repeat(a.length - i) + b.slice(i).join('/') + (den.endsWith('/') && b.length > i ? '/' : '') || './'; };
const room = (tu, g, l) => rel(tu, '/web/le') + `?gia=${g.id}&ngu=${l}`;

function dau(o, url, img, l, alt, them) {
  const robotsMeta = (them && /name=["']robots["']/i.test(them)) ? '' : '<meta name="robots" content="index, follow, max-image-preview:large">\n';
  return `<!--SEO-->
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
${robotsMeta}${o.keywords ? `<meta name="keywords" content="${esc(o.keywords)}">\n` : ''}<link rel="canonical" href="${esc(url)}">
${alt ? LANGS.filter(x => alt[x]).map(x => `<link rel="alternate" hreflang="${HL[x]}" href="${esc(alt[x])}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${esc(alt.en || alt[l])}">\n` : ''}<meta property="og:type" content="${o.ogType || 'website'}"><meta property="og:site_name" content="Đạo Mẫu"><meta property="og:locale" content="${OG[l] || 'en_US'}">${LANGS.filter(x => x !== l).map(x => `<meta property="og:locale:alternate" content="${OG[x]}">`).join('')}
<meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.description)}">
<meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(abs(img))}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(o.title)}"><meta name="twitter:description" content="${esc(o.description)}"><meta name="twitter:image" content="${esc(abs(img))}">
<link rel="shortcut icon" href="/favicon.ico?v=2"><link rel="icon" href="/favicon.ico?v=2" sizes="48x48"><link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml"><link rel="icon" href="/favicon-96.png?v=2" sizes="96x96" type="image/png"><link rel="icon" href="/favicon-192.png?v=2" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2"><link rel="manifest" href="/site.webmanifest?v=2"><meta name="theme-color" content="#160807"><link rel="alternate" type="application/rss+xml" title="${esc(S.name)} RSS" href="${DOM}/rss.xml">
${S.googleVerify ? `<meta name="google-site-verification" content="${esc(S.googleVerify)}">\n` : ''}${DO_LUONG}${COPY_NGUON}${them || ''}<!--/SEO-->`;
}
const en0 = (l, a, b, c) => l === 'en' ? a : l === 'zh' ? (c == null ? a : c) : b; /* chữ 3 thứ tiếng: (en, vi, zh) */
const ldTag = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>\n`;
const thay = (s, a, b, moi) => { const i = s.indexOf(a), j = s.indexOf(b); if (i < 0 || j < 0) throw new Error('thiếu dấu ' + a); return s.slice(0, i) + moi + s.slice(j + b.length); };
const nutNgu = (l, alt, tu) => LANGS.map(x => `<a href="${rel(tu, alt[x] || U.home(x))}" hreflang="${HL[x]}" lang="${HL[x]}"${x === l ? ' class="on" aria-current="true"' : ''}>${NHAN[x]}</a>`).join('');

/* Chữ trên trang chủ */
const CHU = {
  en: {
    brand: 'Vietnamese Mother Goddess', unesco: 'UNESCO Intangible Cultural Heritage',
    h1: 'Experience <em>Vietnamese Mother Goddess</em> worship',
    lead: 'Đạo Mẫu is the living faith of the Mother Goddesses of the Three Realms. Choose a spirit, take your seat on the temple mat and follow a ritual of the hầu đồng performance from invocation to farewell.',
    cta: 'Choose a ritual', live: 'Join the TikTok live', cachTitle: 'How it works',
    b1: 'Choose a spirit', b1m: 'Each ritual embodies one spirit of the pantheon, with its own robe, music and dances.',
    b2: 'Take a seat', b2m: 'Sign in with Google to sit on the mat as a devotee and watch the medium at the altar.',
    b3: 'Join the ritual', b3m: 'Bow, clap and choose your robe colour as the ceremony unfolds step by step.',
    giaTitle: 'Choose a ritual', giaSub: '22 spirits, grouped as they sit on the altar, from the Holy Mothers to the Holy Boy.',
    luuY: '<b>Please note:</b> this site introduces Đạo Mẫu as cultural heritage. We do not accept gifts or donations, do not tell fortunes and do not offer spiritual services.',
    privacy: 'Privacy', terms: 'Terms', vao: 'Enter the ritual', tatca: 'All spirits', legend: 'Legend', about: 'About',
    choiTitle: 'Play & learn at the temple', choiSub: 'Explore the temple with your own character, or practise each ritual step in front of your camera.',
    pl: 'Interactive Temple Courtyard & Hầu Đồng Experience', plm: 'Create your character, walk the temple courtyard with other visitors, then step inside a shrine to follow a ritual, answer questions and clean the mat.',
    lua: '3D Temple Chores Mini-Games', luam: 'Help the temple keeper: put out burning votive paper, catch thieves, sweep leaves and tidy the offerings in short 3D games.', vaoChoi: 'Play now',
    hv: 'Đạo Mẫu Academy (camera practice)', hvm: 'Learn each spirit possession ritual step by step in front of your camera: watch the model, practise the movements, answer 2 questions per step, then take the full final exam. Tam Tòa Thánh Mẫu and Quan Lớn Đệ Nhất are free. Vietnamese interface.', vaoHoc: 'Start learning',
  },
  vi: {
    brand: 'Tín ngưỡng thờ Mẫu', unesco: 'Di sản văn hóa phi vật thể UNESCO',
    h1: 'Trải nghiệm <em>Tín ngưỡng thờ Mẫu</em> Việt Nam',
    lead: 'Đạo Mẫu là tín ngưỡng thờ Mẫu Tam phủ của người Việt. Chọn một giá hầu, vào chiếu ngồi và dự trọn một giá Diễn xướng hầu đồng từ Thỉnh mời tới Xe giá.',
    cta: 'Chọn giá hầu', live: 'Vào live TikTok', cachTitle: 'Cách tham gia',
    b1: 'Chọn giá hầu', b1m: 'Mỗi giá là một vị Thánh, có khăn áo, nhạc văn và điệu múa riêng.',
    b2: 'Vào chiếu ngồi', b2m: 'Đăng nhập bằng Google để ngồi chiếu như con nhang, xem thanh đồng hầu trước ban thờ.',
    b3: 'Cùng dự lễ', b3m: 'Vái, vỗ tay, chọn màu áo khi giá hầu diễn ra từng bước.',
    giaTitle: 'Chọn giá hầu', giaSub: '22 giá hầu, xếp theo thứ bậc trên điện thờ, từ Thánh Mẫu tới Thánh Cậu.',
    luuY: '<b>Lưu ý:</b> website giới thiệu tín ngưỡng thờ Mẫu như một di sản văn hóa. Chúng tôi KHÔNG nhận quà tặng, quyên góp, KHÔNG xem bói, KHÔNG cung cấp dịch vụ tâm linh.',
    privacy: 'Quyền riêng tư', terms: 'Điều khoản', vao: 'Vào giá hầu', tatca: 'Tất cả các giá', legend: 'Sự tích', about: 'Giới thiệu',
    choiTitle: 'Vui chơi & học ở sân đền', choiSub: 'Khám phá đền phủ bằng nhân vật của riêng bạn, hoặc vào Học viện tập từng bước giá hầu trước camera.',
    pl: 'Sân đền tương tác & Dự giá hầu', plm: 'Tạo nhân vật, dạo sân đền cùng mọi người, rồi vào từng đền dự giá Diễn xướng hầu đồng, trả lời câu hỏi và dọn chiếu.',
    lua: 'Việc đền 3D', luam: 'Giúp ông từ dập lửa vàng mã, bắt trộm lễ vật, quét lá sân đền và dọn mâm lễ qua các trò chơi 3D ngắn.', vaoChoi: 'Chơi ngay',
    hv: 'Học viện Đạo Mẫu', hvm: 'Học từng bước các giá hầu trước camera: xem mẫu, tập động tác được chấm điểm theo lề lối, trả lời 2 câu hỏi mỗi bước rồi thi trọn giá. Miễn phí Tam Tòa Thánh Mẫu và Quan Lớn Đệ Nhất.', vaoHoc: 'Vào học',
  },
  zh: {
    brand: '越南圣母信仰', unesco: '联合国教科文组织非物质文化遗产',
    h1: '体验<em>越南圣母信仰</em>',
    lead: '越南母道（Đạo Mẫu）是越南人供奉天、山林、水三府圣母的活态信仰。选择一位神灵，坐上庙里的席子，从请神到退驾完整观看一场上童演唱仪式。',
    cta: '选择神驾', live: '观看 TikTok 直播', cachTitle: '参与方式',
    b1: '选择神驾', b1m: '每一驾代表神系中的一位神灵，有各自的头巾服饰、朝文音乐和舞蹈。',
    b2: '入席就座', b2m: '使用 Google 登录，像信众一样坐上席子，观看灵媒在神坛前进行仪式。',
    b3: '一起参与', b3m: '随着仪式一步步展开，礼拜、鼓掌、选择你的袍色。',
    giaTitle: '选择神驾', giaSub: '22位神灵，按神坛上的位次排列，从圣母到圣舅。',
    luuY: '<b>请注意：</b>本网站把越南母道作为文化遗产来介绍。我们不接受礼物或捐款，不算命，也不提供任何灵性服务。',
    privacy: '隐私政策', terms: '使用条款', vao: '进入仪式', tatca: '全部神驾', legend: '传说', about: '关于本站',
    choiTitle: '庙院游戏与学习', choiSub: '用你自己的人物探索越南庙宇，或进入学院在摄像头前逐步练习每一驾仪式。',
    pl: '互动庙院与上童仪式体验', plm: '创建你的人物，和其他访客一起漫步庙院，再走进各座神殿观看仪式、回答问题、打扫席子。',
    lua: '3D庙务小游戏', luam: '帮庙祝扑灭纸钱火、抓偷供品的贼、扫落叶、收拾供盘，都是简短的3D小游戏。', vaoChoi: '开始玩',
    hv: '母道学院（摄像头练习）', hvm: '在摄像头前逐步学习每一驾上童仪式：观看示范、练习动作并按规矩评分，每步回答2道题，最后完成整驾考试。三府圣母与第一官大人免费。界面为越南语。', vaoHoc: '开始学习',
  },
};
const ten = (g, l) => l === 'vi' ? g.vi : l === 'zh' ? (g.zh || g.en) : g.en, ten2 = (g, l) => l === 'vi' ? g.en : g.vi, mo = (g, l) => l === 'vi' ? g.moVi : l === 'zh' ? (g.moZh || g.moEn) : g.moEn;
const sitemap = [];

/* 1. Trang chủ /en/ /vi/ */
const TPL = doc('web/trang-chu.html');
for (const l of LANGS) {
  const C = CHU[l], h = seo.pages.home[l], tu = U.home(l), url = DOM + tu, alt = Object.fromEntries(LANGS.map(x => [x, DOM + U.home(x)]));
  const ds = w.DM_NHOM.map(n => { const gs = w.DM_GIA.filter(g => g.nhom === n.id); if (!gs.length) return '';
    return `<div class="nhom"><h3>${esc(l === 'vi' ? n.vi : l === 'zh' ? (n.zh || n.en) : n.en)}<small lang="${KHAC[l]}">${esc(l === 'vi' ? n.en : n.vi)}</small></h3><div class="luoi${gs.length === 1 ? ' mot' : ''}">` +
      gs.map(g => `<a class="the" href="${room(tu, g, l)}"><div class="anh"><img src="${rel(tu, '/web/img/' + g.id + '.webp')}" alt="${esc(ten(g, l) + ' – ' + ten2(g, l))}" width="480" height="640" loading="lazy" decoding="async"><span class="mau" style="background:${esc(g.ao)}"></span></div><div class="chu"><div class="ten">${esc(ten(g, l))}</div><div class="ten2" lang="${KHAC[l]}">${esc(ten2(g, l))}</div><div class="mo">${esc(mo(g, l))}</div><div class="vao">${C.vao} <span aria-hidden="true">→</span></div></div></a>`).join('') + '</div></div>'; }).join('');
  const tatca = `<nav class="tat-ca" aria-label="${C.tatca}"><b>${C.tatca} · ${C.legend}</b><div>` + w.DM_GIA.map(g => `<a href="${rel(tu, U.gia(l, g))}">${esc(ten(g, l))}<small lang="${KHAC[l]}"> · ${esc(ten2(g, l))}</small></a>`).join('') + '</div></nav>';
  const HOME_FAQ = {
    en: [
      { q: 'What is Đạo Mẫu (Vietnamese Mother Goddess worship)?', a: 'Đạo Mẫu is Vietnam\'s indigenous Mother Goddess tradition honoring maternal deities governing Heaven, Mountains & Forests, Water, and Earth (Four Palaces / Tứ Phủ), inscribed by UNESCO in 2016 as Intangible Cultural Heritage of Humanity.' },
      { q: 'What happens during a Hầu Đồng ritual?', a: 'Hầu Đồng is a living ceremonial performance where a spirit medium (Thanh Đồng), accompanied by live Chầu Văn folk music and ceremonial attendants (Hầu Dâng), embodies revered historical and natural deities through symbolic costumes, dances, and blessings.' },
      { q: 'What are the Four Palaces (Tứ Phủ) and their colors?', a: 'The Four Palaces symbolize four natural realms: Heaven (Thiên Phủ, crimson red), Mountains & Forests (Nhạc Phủ, forest green), Water (Thoải Phủ, pure white), and Earth (Địa Phủ, imperial yellow).' },
      { q: 'Is the Đạo Mẫu · ADELA digital heritage platform free to use?', a: 'Yes. All 22 trilingual ritual guides, cultural articles, the 2026–2028 festival calendar, the 100-shrine map, open data, and 3D temple experiences are 100% free, non-commercial, and educational—with no donations or fortune-telling services.' }
    ],
    vi: [
      { q: 'Tín ngưỡng Thờ Mẫu (Đạo Mẫu) của người Việt là gì?', a: 'Đạo Mẫu là tín ngưỡng bản địa tôn vinh các vị Thánh Mẫu và chư vị anh linh cai quản bốn miền tự nhiên Trời, Rừng núi, Sông nước, Đất đai (Tứ phủ), được UNESCO ghi danh là Di sản Văn hóa Phi vật thể đại diện của nhân loại năm 2016.' },
      { q: 'Nghi lễ Hầu đồng và Hát Chầu văn có ý nghĩa gì?', a: 'Hầu đồng là nghệ thuật diễn xướng dân gian tổng hợp kết hợp trang phục bốn màu Tứ phủ, vũ đạo ước lệ và âm nhạc Chầu văn sống động nhằm tưởng nhớ tiền nhân, gửi gắm ước vọng bình an và gắn kết cộng đồng.' },
      { q: 'Hệ thống 7 ban và 36 giá đồng trong Tứ phủ gồm những hàng bậc nào?', a: 'Điện thần Đạo Mẫu sắp xếp tôn ti từ trên xuống dưới gồm 7 ban: Thánh Mẫu, Chúa Bà, Ngũ Vị Tôn Quan, Tứ Phủ Chầu Bà, Hàng Ông Hoàng, Tứ Phủ Thánh Cô và Tứ Phủ Thánh Cậu; "36 giá đồng" là con số biểu tượng cho sự đầy đủ, viên mãn.' },
      { q: 'Trải nghiệm văn hóa Đạo Mẫu trên daomau.adela.com.vn có mất phí không?', a: 'Hoàn toàn miễn phí. Toàn bộ thư viện 22 giá hầu song ngữ, bài viết di sản, lịch tiệc 2026–2028, bản đồ 100 đền phủ, kho dữ liệu mở và sân đền 3D được xây dựng vì mục đích giáo dục, bảo tồn văn hóa — không nhận quyên góp hay dịch vụ bói toán.' }
    ],
    zh: [
      { q: '什么是越南道母信仰（四府圣母信仰）？', a: '道母（Đạo Mẫu）是越南本土崇奉天、山林、江河、大地四府圣母与护国英灵的传统文化，并于2016年入选联合国教科文组织人类非物质文化遗产代表作名录。' },
      { q: '越南候同仪式（Hầu Đồng）与供文音乐有何特色？', a: '候同是融合四府红绿白黄传统服饰、古典舞姿与现场月琴供文音乐（Chầu Văn）的活态非遗艺术，由主祭、乐师与助礼协作呈现，寄托平安与感恩先贤之情。' },
      { q: '四府（Tứ Phủ）的四种代表色彩分别象征什么？', a: '天府为朱红色，山林岳府为翠绿色，江河水府为纯白色，大地地府为明黄色，直观区分每位神格所属的自然界域。' },
      { q: 'daomau.adela.com.vn 上的数字博物馆和3D体验是否免费？', a: '完全免费。全站22位神驾三语档案、2026–2028庙会日历、100座古庙互动地图、开放数据集及3D互动古庙均为纯文化教育与非遗保护项目，不接受任何商业捐助。' }
    ]
  }[l] || [];
  const ld = ldTag({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': DOM + '/#site', name: S.name, alternateName: ['Đạo Mẫu · ADELA', 'Dao Mau Vietnam'], url: DOM + '/', inLanguage: ['en', 'vi', 'zh-Hans'], description: seo.pages.home.en.description, publisher: { '@id': DOM + '/#org' }, about: THUC_THE },
    ORG,
    { '@type': 'CollectionPage', '@id': url, url, name: h.title, description: h.description, inLanguage: HL[l], isPartOf: { '@id': DOM + '/#site' }, primaryImageOfPage: abs('/web/img/og.jpg'),
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '#di-san h2', '#home-faq'] },
      mainEntity: { '@type': 'ItemList', itemListElement: w.DM_GIA.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: ten(g, l), url: DOM + U.gia(l, g) })) } },
    { '@type': 'FAQPage', '@id': url + '#faq', inLanguage: HL[l], mainEntity: HOME_FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  ] });
  const homeFaqHtml = `<section class="cach" id="home-faq" style="padding-top:10px"><div class="wrap"><h2>${en0(l, 'Frequently Asked Questions', 'Câu hỏi thường gặp về Đạo Mẫu', '关于越南道母的常见问题')}</h2><div style="display:grid;gap:10px;margin-top:14px">` + HOME_FAQ.map(f => `<details style="background:rgba(36,16,16,.78);border:1px solid rgba(230,181,82,.28);border-radius:12px;padding:12px 16px"><summary style="cursor:pointer;font-weight:600;color:#f6dc96">${esc(f.q)}</summary><p style="margin:8px 0 0;color:#eadccd;line-height:1.65">${esc(f.a)}</p></details>`).join('') + `</div></div></section>`;
  const spring2027Url = rel(tu, l === 'vi' ? '/vi/di-le-dau-nam-2027/' : '/' + l + '/vietnam-spring-temple-pilgrimage-2027/'); const traCuuBtn = l === 'vi' ? `<a class="nut phu" href="${rel(tu, '/vi/xong-dat-xuat-hanh-2027/')}" style="white-space:nowrap">🧭 Xông đất &amp; Xuất hành 2027</a><a class="nut phu" href="${rel(tu, '/vi/van-khan/')}" style="white-space:nowrap">Kho văn khấn 2027</a><a class="nut phu" href="${rel(tu, '/vi/tra-cuu-di-le-2027/')}" style="white-space:nowrap">Tra cứu lịch tiệc →</a>` : ''; const spring2027Banner = `<div style="background:linear-gradient(135deg,rgba(140,28,28,.92),rgba(58,20,16,.95));border:1px solid #e6b552;border-radius:14px;padding:16px 20px;margin:0 0 22px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px"><div><b style="color:#f6dc96;font-size:1.08rem;display:block">${en0(l, 'Spring Pilgrimage 2027 — Verified Đạo Mẫu Calendar', 'Đi Lễ Đầu Năm Đinh Mùi 2027 & Lịch Tiệc Tứ Phủ', '2027越南春节祈福与四府庙会公历指南')}</b><span style="color:#eadccd;font-size:.93rem">${en0(l, 'Tết 06 Feb 2027 · First Full Moon 20 Feb · Phủ Dầy 09 Apr · Top 6 Temples', 'Tết 06/02/2027 · Rằm 20/02 · Hội Phủ Dầy 09/04 · 6 đền phủ lớn nhất & bài khấn chuẩn', '春节2月6日 · 上元节2月20日 · 府曳庙会4月9日 · 六大圣殿')}</span></div><div style="display:flex;flex-wrap:wrap;gap:8px"><a class="nut" href="${spring2027Url}" style="white-space:nowrap">${en0(l, 'Open 2027 Guide →', 'Xem cẩm nang 2027 →', '查看2027指南 →')}</a>${traCuuBtn}</div></div>`; const baiviet = POSTS[l].length ? `<section class="cach" id="di-san"><div class="wrap">${spring2027Banner}<h2>${en0(l, 'Learn about Đạo Mẫu', 'Tìm hiểu Đạo Mẫu', '了解越南母道')}</h2><ol class="bv">` + POSTS[l].slice(0, 4).map(p => `<li><a href="${rel(tu, U.post(l, p.slug))}"><b>${esc(p.title)}</b><span>${esc(p.description || '')}</span></a></li>`).join('') + `</ol><p style="display:flex;flex-wrap:wrap;gap:12px"><a class="nut" href="${rel(tu, U.posts(l))}">${en0(l, 'View all articles (' + POSTS[l].length + ')', 'Xem tất cả bài viết (' + POSTS[l].length + ')', '查看全部文章（' + POSTS[l].length + '）')} →</a><a class="nut phu" href="${rel(tu, U.glossary(l))}">${en0(l, 'Đạo Mẫu Glossary (18 Terms)', 'Từ điển thuật ngữ Đạo Mẫu (18 mục)', '越南母道术语词典（18条）')} →</a><a class="nut phu" href="${rel(tu, U.festivals(l))}">${en0(l, 'Festival Calendar 2026–2028', 'Lịch Tiệc Âm–Dương 2026–2028', '庙会日历 2026–2028')} →</a><a class="nut phu" href="${rel(tu, U.map(l))}">${en0(l, '100 Sacred Shrines Map', 'Bản đồ 100 Đền Phủ', '100座古庙地图')} →</a><a class="nut phu" href="${rel(tu, U.dataset(l))}">${en0(l, 'Open Dataset (JSON/CSV)', 'Kho Dữ liệu Mở (JSON/CSV)', '开放数据集')} →</a></p></div></section>` : '';
  let s = TPL.replace(/\{\{(\w+)\}\}/g, (m, k) => ({ lang: l, baiviet: baiviet + homeFaqHtml, ngu: nutNgu(l, Object.fromEntries(LANGS.map(x => [x, U.home(x)])), tu), ds, tatca, aboutUrl: rel(tu, U.about(l)), plUrl: rel(tu, '/pl/') + '?ngu=' + l, luaUrl: rel(tu, '/lua/') + '?ngu=' + l, hvUrl: rel(tu, '/hv/'), /* 03/12: game song ngữ, vào từ trang EN thì game tiếng Anh */ tiktok: String(S.tiktok || '').replace(/['\\<]/g, ''), privacyUrl: rel(tu, U.privacy(l)), termsUrl: rel(tu, U.terms(l)) })[k] ?? C[k] ?? m);
  s = thay(s, '<!--SEO-->', '<!--/SEO-->', dau(h, url, '/web/img/og.jpg', l, alt, ld));
  ghi(tu.slice(1) + 'index.html', s);
  sitemap.push({ alt, pri: '1.0' });
}

/* 2. Phòng lễ (không cho Google lấy, chỉ để vào xem) */
{ let s = doc('web/le.html'); const r = seo.pages.room.en;
  s = thay(s, '<!--SEO-->', '<!--/SEO-->', dau({ title: r.title.replace('{gia}', 'Đạo Mẫu'), description: r.description.replace('{gia}', 'a hầu đồng') }, DOM + '/web/le', '/web/img/og.jpg', 'en', null, '<meta name="robots" content="noindex, follow">\n'));
  s = s.replace(/<script id="seo-chu">[\s\S]*?<\/script>/, `<script id="seo-chu">window.DM_SEO_ROOM = ${JSON.stringify(seo.pages.room)};</script>`);
  ghi('web/le.html', s); }

/* Khung chung cho các trang con */
const CSS = `:root{--nen:#160807;--nen2:#241010;--vang:#e6b552;--vang2:#f6dc96;--chu:#f6ecdf;--mo:#c9b8a6;--vien:rgba(230,181,82,.28);--serif:'Noto Serif','Noto Serif SC','Songti SC','SimSun',Georgia,serif;--sans:'Be Vietnam Pro',system-ui,-apple-system,'Segoe UI','PingFang SC','Microsoft YaHei','Noto Sans SC',sans-serif}*{box-sizing:border-box}body{margin:0;background:var(--nen);color:var(--chu);font:16px/1.65 var(--sans);-webkit-font-smoothing:antialiased}a{color:inherit}.wrap{max-width:980px;margin:0 auto;padding:0 20px}header{border-bottom:1px solid var(--vien)}header .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;height:58px}header .logo{text-decoration:none;font:700 18px var(--serif);color:var(--vang2)}.phai{display:flex;align-items:center;gap:14px}.phai>a{text-decoration:none;font:500 14px var(--sans);color:var(--mo)}.nut-ngu{display:flex;border:1px solid var(--vien);border-radius:999px;overflow:hidden}.nut-ngu a{display:block;text-decoration:none;color:var(--mo);font:600 12px var(--sans);padding:6px 10px}.nut-ngu a.on{background:var(--vang);color:#2a1206}.vt{display:grid;grid-template-columns:320px 1fr;gap:36px;padding:40px 0}.vt img{width:100%;height:auto;border-radius:18px;border:1px solid var(--vien);display:block}h1{font:700 clamp(30px,5vw,46px)/1.15 var(--serif);margin:0 0 4px}.ten2{color:var(--vang2);font-weight:500;margin:0 0 16px}.mo{font-size:18px;color:#eadccd}.nut{display:inline-block;margin:18px 0 0;background:var(--vang);color:#2a1206;text-decoration:none;font-weight:600;padding:13px 22px;border-radius:12px}h2{font:700 24px var(--serif);color:var(--vang2);margin:32px 0 10px}ul.tich{padding:0;list-style:none;margin:0}ul.tich li{padding:10px 0 10px 22px;position:relative;border-bottom:1px solid rgba(230,181,82,.12)}ul.tich li::before{content:'✦';position:absolute;left:0;color:var(--vang)}.nguon{color:var(--mo);font-size:13px;font-style:italic;margin-top:10px}.luu{color:var(--mo);font-size:14px;border-top:1px solid var(--vien);margin-top:36px;padding:20px 0}.khac{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.khac a{text-decoration:none;font-size:13.5px;border:1px solid var(--vien);border-radius:999px;padding:6px 12px;color:var(--mo)}.khac a:hover{color:var(--vang2);border-color:var(--vang)}.van{max-width:760px;padding:36px 0 20px}.van h2{font-size:21px;margin:28px 0 8px}.van p,.van li{color:#eadccd}.van .ngay{color:var(--mo);font-size:14px}.tt{border-collapse:collapse;margin:22px 0 0;width:100%;font-size:15px}.tt th,.tt td{text-align:left;padding:9px 12px;border-bottom:1px solid rgba(230,181,82,.15);vertical-align:top}.tt th{color:var(--mo);font-weight:500;width:42%}.bai{margin-top:18px;color:#eadccd}.bai table{border-collapse:collapse;width:100%;font-size:15px;margin:10px 0}.bai th,.bai td{text-align:left;padding:8px 10px;border-bottom:1px solid rgba(230,181,82,.15);vertical-align:top}.bai th{color:var(--vang2)}.bai img{max-width:100%;height:auto;border-radius:12px}.bai h2,.bai h3{color:var(--vang2);font-family:var(--serif)}.faq details{border-bottom:1px solid rgba(230,181,82,.15);padding:10px 0}.faq summary{cursor:pointer;font-weight:600}.faq p{color:#eadccd;margin:8px 0 0}.ds-bv{list-style:none;padding:0;margin:24px 0}.ds-bv li{border-bottom:1px solid var(--vien);padding:16px 0}.ds-bv a{text-decoration:none}.ds-bv b{display:block;font:600 20px var(--serif);color:var(--vang2)}.ds-bv span{color:var(--mo);font-size:15px}.cover{width:100%;height:auto;border-radius:16px;border:1px solid var(--vien);margin:8px 0 18px}footer{border-top:1px solid var(--vien);padding:20px 0 34px;color:#9d8c7c;font-size:13px}footer .wrap{display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between}footer a{text-decoration:none}footer a:hover{color:var(--vang2)}.toc{background:var(--nen2);border:1px solid var(--vien);border-radius:12px;padding:14px 18px;margin:16px 0 22px}.toc b{display:block;color:var(--vang2);font-family:var(--serif);margin-bottom:6px;font-size:15px}.toc ol{margin:0;padding-left:20px;font-size:14.5px;color:#eadccd}.toc li{margin:4px 0}.toc a{text-decoration:none}.toc a:hover{color:var(--vang2);text-decoration:underline}.gl-list dt{font:700 18px var(--serif);color:var(--vang2);margin:20px 0 6px;padding-top:12px;border-top:1px solid rgba(230,181,82,.15)}.gl-list dd{margin:0;color:#eadccd}@media(max-width:720px){.vt{grid-template-columns:1fr;gap:20px;padding:24px 0}.vt img{max-width:300px;margin:0 auto}.phai>a{display:none}}`;
function trang(l, tu, alt, meta, img, ld, than) {
  const C = CHU[l];
  return `<!doctype html>
<html lang="${HL[l]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${dau(meta, DOM + tu, img, l, alt, ld)}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif:wght@600;700&family=Be+Vietnam+Pro:wght@400;500;600&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>
<header><div class="wrap"><a class="logo" href="${rel(tu, U.home(l))}">Đạo Mẫu</a><div class="phai"><a href="${rel(tu, '/pl/')}?ngu=${l}">${en0(l, 'Play', 'Vui chơi', '游戏')}</a><a href="${rel(tu, U.about(l))}">${C.about}</a><a href="${rel(tu, U.home(l))}#gia">${C.tatca}</a><nav class="nut-ngu" aria-label="Language">${nutNgu(l, alt ? Object.fromEntries(LANGS.map(x => [x, alt[x] ? alt[x].replace(DOM, '') : U.home(x)])) : Object.fromEntries(LANGS.map(x => [x, U.home(x)])), tu)}</nav></div></div></header>
<main class="wrap">
${than}
<p class="luu">${C.luuY}</p>
</main>
<footer><div class="wrap"><span>© 2026 ADELA Building JSC · <a href="https://adela.com.vn">adela.com.vn</a></span><span><a href="${rel(tu, U.glossary(l))}">${en0(l, 'Glossary', 'Từ điển', '词典')}</a> · <a href="${rel(tu, U.about(l))}">${C.about}</a> · <a href="${rel(tu, U.privacy(l))}">${C.privacy}</a> · <a href="${rel(tu, U.terms(l))}">${C.terms}</a></span></div></footer>
</body>
</html>
`;
}

/* 3. Trang từng giá: /en/rituals/<slug>/ và /vi/gia/<slug>/ */
for (const g of w.DM_GIA) {
  const r = RIT[g.id] || {}, o = (seo.gia && seo.gia[g.id]) || {}, alt = Object.fromEntries(LANGS.map(x => [x, DOM + U.gia(x, g)]));
  for (const l of LANGS) {
    const x = { title: r['seo_title_' + l] || (o[l] || {}).title, description: r['seo_description_' + l] || (o[l] || {}).description, keywords: r['seo_keywords_' + l] || (o[l] || {}).keywords, intro: r['summary_' + l] || (o[l] || {}).intro };
    const faq = (r['faq_' + l] || []).filter(f => f && f.q && f.a), body = String(r['body_' + l] || '').trim();
    const fact = [[en0(l, 'Palace', 'Thuộc phủ', '所属府'), r.palace ? (l === 'en' ? ({ 'Tứ phủ': 'All Four Palaces', 'Thiên phủ': 'Heaven Palace', 'Nhạc phủ': 'Mountain & Forest Palace', 'Thoải phủ': 'Water Palace', 'Địa phủ': 'Earth Palace' })[r.palace] || r.palace : l === 'zh' ? ({ 'Tứ phủ': '四府', 'Thiên phủ': '天府', 'Nhạc phủ': '岳府（山林）', 'Thoải phủ': '水府', 'Địa phủ': '地府' })[r.palace] || r.palace : r.palace) : ''],
      [en0(l, 'Robe colour', 'Sắc áo', '袍色'), r['robe_color_' + l]], [en0(l, 'Main temple', 'Đền thờ chính', '主庙'), r['main_temple_' + l]], [en0(l, 'Feast day (lunar)', 'Ngày tiệc (âm lịch)', '祭日（农历）'), r['festival_' + l]]].filter(f => f[1]);
    const tu = U.gia(l, g), url = DOM + tu, en = l === 'en', zh = l === 'zh', BTL = (zh ? w.BANG_TIN_ZH : en ? w.BANG_TIN_EN : w.BANG_TIN) || {};
    const tich = BTL[g.id] || [], nguon = BTL['nguon_' + g.id];
    const meta = { title: x.title || ten(g, l), description: x.description || mo(g, l), keywords: x.keywords, ogType: 'article' };
    const ld = ldTag({ '@context': 'https://schema.org', '@graph': [
      Object.assign({ '@type': 'Article', '@id': url + '#article', headline: meta.title, description: meta.description, image: abs(`/web/img/og/${g.id}.jpg`), inLanguage: HL[l], about: [g.vi, g.en].concat(THUC_THE), author: { '@id': DOM + '/#org' }, publisher: { '@id': DOM + '/#org' }, mainEntityOfPage: url }, (r.geo_lat && r.geo_lng) ? { contentLocation: placeLd({ name: r.main_temple_vi || g.vi, en: r.main_temple_en || g.en, loc: 'Việt Nam', lat: +r.geo_lat, lng: +r.geo_lng }, l) } : GEO_DEN[g.id] ? { contentLocation: placeLd(GEO_DEN[g.id], l) } : {}),
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home(l) }, { '@type': 'ListItem', position: 2, name: ten(g, l), item: url }] }]
      .concat(faq.length ? [{ '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []) });
    const than = `<article class="vt">
<img src="${rel(tu, '/web/img/' + g.id + '.webp')}" fetchpriority="high" alt="${esc(en ? `${g.en} (${g.vi}) – Đạo Mẫu ritual costume` : zh ? `${g.zh}（${g.vi}）– 上童仪式服饰` : `${g.vi} – khăn áo giá hầu`)}" width="480" height="640">
<div>
<h1>${esc(ten(g, l))}</h1>
<p class="ten2" lang="${KHAC[l]}">${esc(ten2(g, l))}</p>
<p class="mo">${esc(x.intro || mo(g, l))}</p>
<a class="nut" href="${room(tu, g, l)}">${en0(l, 'Enter the ritual', 'Vào giá hầu', '进入仪式')} →</a>
${fact.length ? `<table class="tt">${fact.map(f => `<tr><th>${f[0]}</th><td>${esc(f[1])}</td></tr>`).join('')}</table>` : ''}
${body ? `<div class="bai">${body}</div>` : ''}
${tich.length ? `<h2>${en0(l, 'The legend', 'Sự tích ' + esc(g.vi), esc(ten(g, l)) + '的传说')}</h2><ul class="tich">${tich.map(t => `<li>${esc(t)}</li>`).join('')}</ul>${nguon ? `<p class="nguon">${en0(l, 'Source', 'Nguồn', '来源')}: ${esc(nguon)}</p>` : ''}` : ''}
${faq.length ? `<h2>${en0(l, 'Frequently asked questions', 'Câu hỏi thường gặp', '常见问题')}</h2><div class="faq">${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>` : ''}
<h2>${en0(l, 'Other spirits', 'Các giá khác', '其他神驾')}</h2>
<div class="khac">${w.DM_GIA.filter(y => y.id !== g.id).map(y => `<a href="${rel(tu, U.gia(l, y))}">${esc(ten(y, l))}</a>`).join('')}</div>
</div>
</article>`;
    ghi(tu.slice(1) + 'index.html', trang(l, tu, alt, meta, `/web/img/og/${g.id}.jpg`, ld, than));
  }
  sitemap.push({ alt, pri: '0.8', img: abs('/web/img/' + g.id + '.webp'), imgTitle: g.en + ' (' + g.vi + ')' });
}

/* 3b. Bài viết di sản */
const findPost = (l, s) => POSTS[l].find(p => p.slug === s);
/* bản cùng bài ở ngôn ngữ khác: theo trường <x>_slug của bài này, hoặc bài bên kia trỏ về bài này */
const banKhac = (l, p, x) => (p[x + '_slug'] && findPost(x, p[x + '_slug'])) || POSTS[x].find(q => q[l + '_slug'] === p.slug) || (() => { for (const y of LANGS) if (y !== l && y !== x) { const q = p[y + '_slug'] && findPost(y, p[y + '_slug']); const r = q && q[x + '_slug'] && findPost(x, q[x + '_slug']); if (r) return r; } return null; })();
for (const l of LANGS) {
  const k = KHAC[l];
  for (const p of POSTS[l]) {
    const tu = U.post(l, p.slug), url = DOM + tu;
    const alt0 = { [l]: url }; for (const x of LANGS) if (x !== l) { const q = banKhac(l, p, x); if (q) alt0[x] = DOM + U.post(x, q.slug); }
    const alt = Object.keys(alt0).length > 1 ? alt0 : null;
    const faq = (p.faq || []).filter(f => f && f.q && f.a), img = p.cover || '/web/img/og.jpg', d = ngayISO(p.date);
    const ld = ldTag({ '@context': 'https://schema.org', '@graph': [
      Object.assign({ '@type': 'Article', '@id': url + '#article', headline: p.title, description: p.description, image: abs(img), datePublished: d, dateModified: d, wordCount: String(p.body || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length, speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.bai > p:first-of-type'] }, about: THUC_THE, inLanguage: HL[l], author: { '@id': DOM + '/#org' }, publisher: { '@id': DOM + '/#org' }, mainEntityOfPage: url }, /temple|den-phu|du-lich-trai-nghiem|lieu-hanh/.test(p.slug) ? { spatialCoverage: { '@type': 'Place', name: 'Northern Vietnam', address: { '@type': 'PostalAddress', addressCountry: 'VN' } }, mentions: ['tamtoa', 'phutayho', 'chaube', 'chaudn', 'chuatb', 'ongbay', 'ongmuoi', 'cochin'].map(k => placeLd(GEO_DEN[k], l)) } : {}),
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home(l) }, { '@type': 'ListItem', position: 2, name: en0(l, 'Heritage', 'Di sản', '文化遗产'), item: DOM + U.posts(l) }, { '@type': 'ListItem', position: 3, name: p.title, item: url }] }]
      .concat(faq.length ? [{ '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []) });
    const tocItems = []; let hIdx = 0;
    const bodyToc = String(p.body || '').replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (m, attrs, inner) => {
      hIdx++; const id = 'sec-' + hIdx;
      const clean = inner.replace(/<[^>]+>/g, '').trim();
      tocItems.push({ id, title: clean });
      return /id=/i.test(attrs) ? m : `<h2 id="${id}"${attrs}>${inner}</h2>`;
    });
    const tocHtml = tocItems.length >= 2 ? `<nav class="toc" aria-label="${en0(l, 'Table of contents', 'Mục lục bài viết', '文章目录')}"><b>${en0(l, 'Quick contents', 'Mục lục nhanh', '快速目录')}</b><ol>${tocItems.map(x => `<li><a href="#${x.id}">${esc(x.title)}</a></li>`).join('')}</ol></nav>` : '';
    const than = `<article class="van"><p class="ngay"><a href="${rel(tu, U.posts(l))}">${en0(l, 'Heritage', 'Di sản', '文化遗产')}</a>${p.category ? ' · ' + esc(p.category) : ''} · ${d}</p><h1>${esc(p.title)}</h1>
${p.cover ? `<img class="cover" src="${esc(abs(p.cover))}" alt="${esc(p.cover_alt || p.title)}" fetchpriority="high" width="1200" height="630">` : ''}
${tocHtml}
<div class="bai">${bodyToc}</div>
${faq.length ? `<h2>${en0(l, 'Frequently asked questions', 'Câu hỏi thường gặp', '常见问题')}</h2><div class="faq">${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>` : ''}
<p style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px"><a class="nut" href="${rel(tu, U.home(l))}#gia">${en0(l, 'Choose a ritual', 'Chọn giá hầu', '选择神驾')} →</a><a class="nut" style="background:transparent;color:var(--vang2);border:1px solid var(--vang)" href="${rel(tu, '/pl/')}?ngu=${l}">${en0(l, 'Interactive Temple Courtyard', 'Sân đền tương tác', '互动庙宇庭院')} →</a><a class="nut" style="background:transparent;color:var(--vang2);border:1px solid var(--vien)" href="${rel(tu, '/lua/')}?ngu=${l}">${en0(l, '3D Temple Mini-Games', 'Việc đền 3D', '3D庙宇小游戏')} →</a></p>
${POSTS[l].filter(q => q.slug !== p.slug).length ? `<h2>${en0(l, 'Related heritage articles', 'Bài viết di sản liên quan', '相关文化遗产文章')}</h2><ul class="ds-bv">${POSTS[l].filter(q => q.slug !== p.slug).slice(0, 3).map(q => `<li><a href="${rel(tu, U.post(l, q.slug))}"><b>${esc(q.title)}</b><span>${esc(q.description || '')}</span></a></li>`).join('')}</ul>` : ''}</article>`;
    ghi(tu.slice(1) + 'index.html', trang(l, tu, alt, { title: p.title.length > (l === 'zh' ? 26 : 52) ? p.title : p.title + (l === 'zh' ? ' | 越南母道' : ' | Đạo Mẫu'), description: p.description, ogType: 'article' }, img, ld, than));
    sitemap.push({ alt: alt || { [l]: url }, pri: '0.7', mot: !alt, img: p.cover ? abs(p.cover) : null, imgTitle: p.cover_alt || p.title });
  }
  if (POSTS[l].length) { const tu = U.posts(l), t = en0(l, 'Đạo Mẫu heritage – articles', 'Di sản Đạo Mẫu – bài viết', '越南母道文化遗产 – 文章'), cb = LANGS.filter(x => POSTS[x].length), altB = cb.length > 1 ? Object.fromEntries(cb.map(x => [x, DOM + U.posts(x)])) : null;
    ghi(tu.slice(1) + 'index.html', trang(l, tu, altB, { title: t + ' | ADELA', description: en0(l, 'Articles about Đạo Mẫu, the Four Palaces, the hầu đồng performance and the temples of Vietnam.', 'Bài viết về tín ngưỡng thờ Mẫu, Tứ phủ, Diễn xướng hầu đồng và đền phủ Việt Nam.', '关于越南母道、四府、上童演唱仪式和越南庙宇的文章。') }, '/web/img/og.jpg', '',
      `<div class="van"><h1>${t}</h1><ul class="ds-bv">${POSTS[l].map(p => `<li><a href="${rel(tu, U.post(l, p.slug))}"><b>${esc(p.title)}</b><span>${esc(p.description || '')}</span></a></li>`).join('')}</ul></div>`));
    sitemap.push({ alt: altB || { [l]: DOM + tu }, pri: '0.6', mot: !altB }); }
}

/* 4. Quyền riêng tư, Điều khoản */
const NGAY = { en: '30 November 2026', vi: '30/11/2026', zh: '2026年11月30日' };
const NGUON = `<ul>
<li>UNESCO: hồ sơ "Practices related to the Viet beliefs in the Mother Goddesses of Three Realms" (ghi danh năm 2016, kỳ họp thứ 11 của Ủy ban liên chính phủ, Addis Ababa) và thông cáo của Liên Hợp Quốc tại Việt Nam ngày 5/12/2016.</li>
<li>Các công trình nghiên cứu văn hóa dân gian về Đạo Mẫu, trong đó có GS.TS Ngô Đức Thịnh.</li>
<li>Báo chí và cơ quan văn hóa: Báo Nhân Dân, VOV2, Báo Văn Hóa, Báo Lào Cai, Báo Pháp luật Việt Nam, Báo Quốc tế, Báo Dân Việt, Sở VHTTDL Lạng Sơn.</li>
<li>Tư liệu dân gian và bản văn chầu do các đền phủ, cung văn lưu truyền.</li></ul>`;
const NGUON_EN = `<ul>
<li>UNESCO: the nomination "Practices related to the Viet beliefs in the Mother Goddesses of Three Realms" (inscribed in 2016 at the 11th session of the Intergovernmental Committee, Addis Ababa) and the United Nations Viet Nam press release of 5 December 2016.</li>
<li>Folklore research on Đạo Mẫu, including the work of Prof. Ngô Đức Thịnh.</li>
<li>Vietnamese press and cultural authorities: Nhân Dân, VOV2, Văn Hóa, Lào Cai, Pháp luật Việt Nam, Quốc tế, Dân Việt newspapers and the Lạng Sơn Department of Culture, Sports and Tourism.</li>
<li>Folk sources and chầu văn song texts handed down by temples and musicians.</li></ul>`;
const NGUON_ZH = `<ul>
<li>联合国教科文组织：申报项目《越南人的三府圣母信仰实践》（2016年在亚的斯亚贝巴举行的政府间委员会第十一届会议上列入名录），以及联合国驻越南机构2016年12月5日的新闻稿。</li>
<li>关于越南母道的民俗学研究，包括吴德盛教授的著作。</li>
<li>越南媒体和文化机构：《人民报》、越南之声VOV2、《文化报》、《老街报》、《越南法律报》、《国际报》、《民越报》以及谅山省文化体育旅游厅。</li>
<li>各庙府和朝文乐师代代相传的民间资料与朝文文本。</li></ul>`;
const PHAP_LY = {
  about: {
    en: { title: 'About Đạo Mẫu online | Purpose & sources', description: 'Why daomau.adela.com.vn exists: an educational, non-commercial introduction to Vietnamese Mother Goddess worship, a UNESCO heritage, and the sources we use.', body: `
<h1>About this website</h1>
<p>daomau.adela.com.vn introduces Đạo Mẫu, the worship of the Mother Goddesses of the Three Realms, to visitors in Vietnam and around the world. In 2016 UNESCO inscribed the practices related to this belief on the Representative List of the Intangible Cultural Heritage of Humanity.</p>
<h2>Our purpose</h2>
<ul><li><b>Education:</b> explain the Four Palaces, the 22 spirits and the steps of a hầu đồng ritual in clear English and Vietnamese.</li>
<li><b>Introduction:</b> let people who cannot visit a temple experience a ritual online, take a seat on the mat and follow it from invocation to farewell.</li>
<li><b>Digital preservation:</b> record legends, costumes, temples and feast days so this living heritage is easier to learn and pass on.</li></ul>
<p>The website is free. It accepts no gifts or donations, tells no fortunes and offers no spiritual services. It is run separately from the smart-locker business of ADELA Building JSC, the company that hosts it.</p>
<h2>Sources</h2>
${NGUON_EN}
<p>Each spirit page names the sources of its legend. Where sources disagree or are not confirmed, the page says so rather than choosing one version.</p>
<h2>Contact</h2>
<p>ADELA Building JSC, Hà Nội, Việt Nam · lienhe@adela.com.vn. If you see a mistake, please write to us and we will check and correct it.</p>` },
    vi: { title: 'Giới thiệu Đạo Mẫu online | Mục tiêu & nguồn tư liệu', description: 'daomau.adela.com.vn giới thiệu tín ngưỡng thờ Mẫu Tam phủ, di sản UNESCO, với mục tiêu giáo dục và bảo tồn số, không thương mại; kèm nguồn tư liệu tham khảo.', body: `
<h1>Giới thiệu website</h1>
<p>daomau.adela.com.vn giới thiệu Đạo Mẫu, tín ngưỡng thờ Mẫu Tam phủ của người Việt, tới người xem trong nước và quốc tế. Năm 2016, thực hành tín ngưỡng thờ Mẫu Tam phủ được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại.</p>
<h2>Mục tiêu</h2>
<ul><li><b>Giáo dục:</b> giải thích Tứ phủ, 22 giá hầu và các bước của một giá Diễn xướng hầu đồng bằng tiếng Việt và tiếng Anh dễ hiểu.</li>
<li><b>Giới thiệu:</b> giúp những người chưa có dịp tới đền phủ được trải nghiệm trực tuyến, vào chiếu ngồi và dự trọn một giá hầu từ Thỉnh mời tới Xe giá.</li>
<li><b>Bảo tồn số:</b> ghi lại sự tích, khăn áo, đền thờ và ngày tiệc để di sản sống này dễ tìm hiểu và trao truyền.</li></ul>
<p>Website miễn phí, KHÔNG nhận quà tặng, quyên góp, KHÔNG xem bói, KHÔNG cung cấp dịch vụ tâm linh, và tách biệt với hoạt động kinh doanh tủ thông minh của Công ty Cổ phần ADELA Building (đơn vị vận hành website).</p>
<h2>Nguồn tư liệu</h2>
${NGUON}
<p>Mỗi trang giá đều ghi nguồn của sự tích. Chỗ nào các nguồn chưa thống nhất hoặc chưa được xác nhận, trang ghi rõ như vậy thay vì chọn một tích.</p>
<h2>Liên hệ</h2>
<p>Công ty Cổ phần ADELA Building, Hà Nội · lienhe@adela.com.vn. Nếu thấy thông tin chưa đúng, bạn gửi email cho chúng tôi để kiểm tra và sửa.</p>` },
    zh: { title: '关于越南母道网站 | 宗旨与资料来源', description: 'daomau.adela.com.vn 以教育和非商业为宗旨，介绍联合国教科文组织非物质文化遗产——越南三府圣母信仰，并列出所用资料来源。', body: `
<h1>关于本网站</h1>
<p>daomau.adela.com.vn 向越南国内外的访客介绍越南母道（三府圣母信仰）。2016年，与这一信仰相关的实践被联合国教科文组织列入人类非物质文化遗产代表作名录。</p>
<h2>我们的宗旨</h2>
<ul><li><b>教育：</b>用通俗易懂的中文、英文和越南文介绍四府、22位神驾以及上童仪式的各个步骤。</li>
<li><b>介绍：</b>让没有机会去庙里的人也能在线体验一场仪式，坐上席子，从请神一直看到退驾。</li>
<li><b>数字化保护：</b>记录传说、服饰、庙宇和祭日，让这项活态遗产更容易学习和传承。</li></ul>
<p>本网站免费，不接受任何礼物或捐款，不算命，不提供任何灵性服务。网站与运营方ADELA Building股份公司的智能柜业务相互独立。</p>
<h2>资料来源</h2>
${NGUON_ZH}
<p>每个神驾页面都注明了传说的来源。各来源说法不一或尚未证实之处，页面会如实说明，而不是只选其中一种说法。</p>
<h2>联系我们</h2>
<p>ADELA Building股份公司，越南河内 · lienhe@adela.com.vn。如发现内容有误，请发邮件告诉我们，我们会核实并更正。</p>` },
  },
  privacy: {
    en: { title: 'Privacy Policy | Đạo Mẫu · ADELA', description: 'How daomau.adela.com.vn collects and uses your data when you sign in with Google.', body: `
<h1>Privacy Policy</h1><p class="ngay">Last updated: ${NGAY.en}</p>
<p>This policy explains how ADELA Building JSC ("we") handles personal data on daomau.adela.com.vn, a cultural website that introduces Đạo Mẫu, the Vietnamese Mother Goddess worship.</p>
<h2>Who we are</h2><p>ADELA Building JSC, Số 15 CTT7 KĐT Kiến Hưng Luxury, phường Kiến Hưng, Hà Nội, Việt Nam. Email: <a href="mailto:lienhe@adela.com.vn">lienhe@adela.com.vn</a>.</p>
<h2>What we collect</h2><ul>
<li><b>Google sign-in:</b> when you sign in with Google we receive your name, email address, profile picture and Google account ID. We use your name to show above your character on the temple mat, and your email only to identify your account.</li>
<li><b>Choices on this device:</b> your display name, character (female or male) and language are stored in your browser (localStorage) so you do not have to enter them again.</li>
<li><b>Technical logs:</b> our hosting provider keeps standard server logs (IP address, browser type, time) for security.</li></ul>
<p>We do not collect payment data, we do not show ads and we do not use advertising or tracking cookies. We do not sell or share your data for marketing.</p>
<h2>Service providers</h2><ul>
<li>Google (sign-in), Supabase (account login storage), Cloudflare (hosting and security), Google Fonts (web fonts).</li></ul>
<h2>How long we keep it</h2><p>We keep your account data while your account exists. You can ask us to delete it at any time by emailing <a href="mailto:lienhe@adela.com.vn">lienhe@adela.com.vn</a>; we will delete it within 30 days. You can also clear your browser storage to remove the choices saved on your device.</p>
<h2>Your rights</h2><p>You can ask to access, correct or delete your personal data, or withdraw your consent, in line with Vietnam's Decree 13/2023/NĐ-CP on personal data protection and other applicable laws.</p>
<h2>Children</h2><p>This website is not directed at children under 16. If you are under 16, please use it with a parent or guardian.</p>
<h2>Changes</h2><p>We will post any changes to this policy on this page with a new date.</p>` },
    vi: { title: 'Chính sách quyền riêng tư | Đạo Mẫu · ADELA', description: 'Cách daomau.adela.com.vn thu thập và sử dụng dữ liệu khi bạn đăng nhập bằng Google.', body: `
<h1>Chính sách quyền riêng tư</h1><p class="ngay">Cập nhật: ${NGAY.vi}</p>
<p>Chính sách này giải thích cách Công ty Cổ phần ADELA Building ("chúng tôi") xử lý dữ liệu cá nhân trên daomau.adela.com.vn, website văn hóa giới thiệu tín ngưỡng thờ Mẫu Tam phủ của người Việt.</p>
<h2>Chúng tôi là ai</h2><p>Công ty Cổ phần ADELA Building, Số 15 CTT7 KĐT Kiến Hưng Luxury, phường Kiến Hưng, Hà Nội. Email: <a href="mailto:lienhe@adela.com.vn">lienhe@adela.com.vn</a>.</p>
<h2>Dữ liệu chúng tôi thu thập</h2><ul>
<li><b>Đăng nhập Google:</b> khi bạn đăng nhập bằng Google, chúng tôi nhận tên, địa chỉ email, ảnh đại diện và mã tài khoản Google. Tên dùng để hiện trên đầu nhân vật khi ngồi chiếu, email chỉ dùng để nhận diện tài khoản.</li>
<li><b>Lựa chọn trên thiết bị:</b> tên hiển thị, nhân vật (nữ hoặc nam) và ngôn ngữ được lưu trong trình duyệt (localStorage) để bạn không phải nhập lại.</li>
<li><b>Nhật ký kỹ thuật:</b> nhà cung cấp lưu trữ giữ nhật ký máy chủ thông thường (địa chỉ IP, loại trình duyệt, thời gian) để bảo mật.</li></ul>
<p>Chúng tôi không thu thập dữ liệu thanh toán, không hiện quảng cáo, không dùng cookie quảng cáo hay theo dõi. Chúng tôi không bán hay chia sẻ dữ liệu của bạn cho mục đích tiếp thị.</p>
<h2>Nhà cung cấp dịch vụ</h2><ul><li>Google (đăng nhập), Supabase (lưu thông tin đăng nhập), Cloudflare (lưu trữ và bảo mật), Google Fonts (phông chữ).</li></ul>
<h2>Thời gian lưu</h2><p>Chúng tôi lưu dữ liệu tài khoản khi tài khoản còn tồn tại. Bạn có thể yêu cầu xóa bất cứ lúc nào qua email <a href="mailto:lienhe@adela.com.vn">lienhe@adela.com.vn</a>; chúng tôi sẽ xóa trong vòng 30 ngày. Bạn cũng có thể xóa bộ nhớ trình duyệt để bỏ các lựa chọn đã lưu trên thiết bị.</p>
<h2>Quyền của bạn</h2><p>Bạn có quyền yêu cầu xem, sửa, xóa dữ liệu cá nhân hoặc rút lại sự đồng ý, theo Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân và các quy định pháp luật liên quan.</p>
<h2>Trẻ em</h2><p>Website không hướng tới trẻ em dưới 16 tuổi. Nếu bạn dưới 16 tuổi, hãy sử dụng cùng cha mẹ hoặc người giám hộ.</p>
<h2>Thay đổi</h2><p>Mọi thay đổi của chính sách sẽ được đăng trên trang này kèm ngày cập nhật mới.</p>` },
    zh: { title: '隐私政策 | 越南母道 · ADELA', description: '使用 Google 登录时，daomau.adela.com.vn 如何收集和使用你的数据。', body: `
<h1>隐私政策</h1><p class="ngay">更新日期：${NGAY.zh}</p>
<p>本政策说明ADELA Building股份公司（“我们”）如何在 daomau.adela.com.vn 上处理个人数据。本网站是介绍越南母道（三府圣母信仰）的文化网站。</p>
<h2>我们是谁</h2><p>ADELA Building股份公司，越南河内市建兴坊建兴豪华新区CTT7第15号。邮箱：<a href="mailto:lienhe@adela.com.vn">lienhe@adela.com.vn</a>。</p>
<h2>我们收集哪些数据</h2><ul>
<li><b>Google 登录：</b>你使用 Google 登录时，我们会收到你的姓名、邮箱地址、头像和 Google 账号ID。姓名用于显示在你坐席人物的头顶，邮箱仅用于识别账号。</li>
<li><b>本设备上的选择：</b>你的显示名称、人物（女或男）和语言保存在浏览器（localStorage）中，免得你重复输入。</li>
<li><b>技术日志：</b>我们的托管服务商出于安全目的保留常规服务器日志（IP地址、浏览器类型、时间）。</li></ul>
<p>我们不收集支付数据，不显示广告，也不使用广告或跟踪类 Cookie。我们不会出售你的数据，也不会为营销目的分享你的数据。</p>
<h2>服务提供商</h2><ul><li>Google（登录）、Supabase（登录信息存储）、Cloudflare（托管与安全）、Google Fonts（网页字体）。</li></ul>
<h2>保存期限</h2><p>账号存在期间我们会保存你的账号数据。你可以随时发邮件至 <a href="mailto:lienhe@adela.com.vn">lienhe@adela.com.vn</a> 要求删除，我们会在30天内删除。你也可以清除浏览器存储来删除保存在设备上的选择。</p>
<h2>你的权利</h2><p>根据越南第13/2023/NĐ-CP号个人数据保护议定及其他适用法律，你可以要求查阅、更正或删除你的个人数据，或撤回同意。</p>
<h2>儿童</h2><p>本网站不面向16岁以下儿童。如果你未满16岁，请在父母或监护人陪同下使用。</p>
<h2>变更</h2><p>本政策如有变更，我们会在本页公布并更新日期。</p>` },
  },
  terms: {
    en: { title: 'Terms of Use | Đạo Mẫu · ADELA', description: 'Terms of use for daomau.adela.com.vn, a cultural website about Vietnamese Mother Goddess worship.', body: `
<h1>Terms of Use</h1><p class="ngay">Last updated: ${NGAY.en}</p>
<p>By using daomau.adela.com.vn you agree to these terms. The website is operated by ADELA Building JSC (<a href="mailto:lienhe@adela.com.vn">lienhe@adela.com.vn</a>).</p>
<h2>Purpose</h2><p>This website introduces Đạo Mẫu and the hầu đồng performance as Vietnamese cultural heritage, for learning and experience. It is not a religious service. We do not accept gifts or donations, do not tell fortunes and do not offer spiritual services, and nothing on the site should be taken as such.</p>
<h2>Your account</h2><p>You sign in with your own Google account and are responsible for activity under it. Choose a respectful display name; we may remove names or accounts that are offensive or misuse the site.</p>
<h2>Respectful use</h2><p>Please treat the rituals, deities and devotees shown here with respect. Do not try to disrupt, copy at scale or attack the website.</p>
<h2>Content</h2><p>Videos, images, texts and design on this site belong to ADELA Building JSC or are used with permission. You may share links and short quotes with credit; other reuse needs our written consent. Legends are summarised from published sources named on each page.</p>
<h2>No warranty</h2><p>The website is provided "as is". We work to keep it accurate and available but do not guarantee it will always be error-free or online.</p>
<h2>Law</h2><p>These terms are governed by the laws of Vietnam. We may update them and will post changes on this page.</p>` },
    vi: { title: 'Điều khoản sử dụng | Đạo Mẫu · ADELA', description: 'Điều khoản sử dụng website daomau.adela.com.vn, website văn hóa về tín ngưỡng thờ Mẫu.', body: `
<h1>Điều khoản sử dụng</h1><p class="ngay">Cập nhật: ${NGAY.vi}</p>
<p>Khi sử dụng daomau.adela.com.vn, bạn đồng ý với các điều khoản này. Website do Công ty Cổ phần ADELA Building vận hành (<a href="mailto:lienhe@adela.com.vn">lienhe@adela.com.vn</a>).</p>
<h2>Mục đích</h2><p>Website giới thiệu tín ngưỡng thờ Mẫu và Diễn xướng hầu đồng như một di sản văn hóa Việt Nam, để tìm hiểu và trải nghiệm. Đây không phải dịch vụ tôn giáo. Chúng tôi KHÔNG nhận quà tặng, quyên góp, KHÔNG xem bói, KHÔNG cung cấp dịch vụ tâm linh, và không nội dung nào trên website được hiểu là như vậy.</p>
<h2>Tài khoản</h2><p>Bạn đăng nhập bằng tài khoản Google của mình và chịu trách nhiệm về hoạt động dưới tài khoản đó. Hãy chọn tên hiển thị lịch sự; chúng tôi có thể gỡ tên hoặc tài khoản phản cảm hay lạm dụng website.</p>
<h2>Sử dụng tôn trọng</h2><p>Hãy tôn trọng nghi lễ, các vị Thánh và con nhang được giới thiệu. Không phá hoại, sao chép hàng loạt hay tấn công website.</p>
<h2>Nội dung</h2><p>Video, hình ảnh, chữ và thiết kế trên website thuộc Công ty Cổ phần ADELA Building hoặc được phép sử dụng. Bạn có thể chia sẻ đường link và trích dẫn ngắn kèm nguồn; dùng lại theo cách khác cần sự đồng ý bằng văn bản của chúng tôi. Sự tích được tóm tắt từ các nguồn đã xuất bản, ghi rõ ở từng trang.</p>
<h2>Không bảo đảm</h2><p>Website được cung cấp "như hiện có". Chúng tôi cố gắng giữ nội dung chính xác và website hoạt động ổn định nhưng không bảo đảm luôn không có lỗi hay không gián đoạn.</p>
<h2>Luật áp dụng</h2><p>Điều khoản này tuân theo pháp luật Việt Nam. Chúng tôi có thể cập nhật và sẽ đăng thay đổi trên trang này.</p>` },
    zh: { title: '使用条款 | 越南母道 · ADELA', description: 'daomau.adela.com.vn 的使用条款。本网站是介绍越南圣母信仰的文化网站。', body: `
<h1>使用条款</h1><p class="ngay">更新日期：${NGAY.zh}</p>
<p>使用 daomau.adela.com.vn 即表示你同意本条款。本网站由ADELA Building股份公司运营（<a href="mailto:lienhe@adela.com.vn">lienhe@adela.com.vn</a>）。</p>
<h2>宗旨</h2><p>本网站把越南母道和上童演唱仪式作为越南文化遗产来介绍，供学习和体验之用，并非宗教服务。我们不接受礼物或捐款，不算命，不提供灵性服务，网站上的任何内容都不应被理解为此类服务。</p>
<h2>你的账号</h2><p>你使用自己的 Google 账号登录，并对该账号下的活动负责。请选择文明得体的显示名称；对冒犯性的名称或滥用网站的账号，我们可能会将其删除。</p>
<h2>尊重使用</h2><p>请尊重网站上介绍的仪式、神灵和信众。请勿破坏、大规模复制或攻击本网站。</p>
<h2>内容</h2><p>网站上的视频、图片、文字和设计归ADELA Building股份公司所有，或已获授权使用。你可以分享链接并在注明出处的情况下简短引用；其他形式的再使用需要我们的书面同意。传说内容摘自各页面注明的已出版资料。</p>
<h2>免责声明</h2><p>本网站按“现状”提供。我们努力保持内容准确、网站稳定，但不保证始终没有错误或不间断。</p>
<h2>适用法律</h2><p>本条款受越南法律管辖。我们可能会更新条款，并在本页公布变更。</p>` },
  },
};
for (const k of ['about', 'privacy', 'terms']) {
  const alt = Object.fromEntries(LANGS.map(x => [x, DOM + U[k](x)]));
  for (const l of LANGS) { const p = PHAP_LY[k][l], tu = U[k](l);
    const ld = k === 'about' ? ldTag({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'AboutPage', '@id': DOM + tu + '#about', url: DOM + tu, name: p.title, description: p.description, inLanguage: HL[l], isPartOf: { '@id': DOM + '/#site' }, mainEntity: { '@id': DOM + '/#org' }, about: THUC_THE },
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home(l) }, { '@type': 'ListItem', position: 2, name: CHU[l].about, item: DOM + tu }] }] }) : '';
    ghi(tu.slice(1) + 'index.html', trang(l, tu, alt, p, '/web/img/og.jpg', ld, `<div class="van">${p.body}</div>`)); }
  sitemap.push({ alt, pri: k === 'about' ? '0.6' : '0.3' });
}

/* 4a. Từ điển Thuật ngữ Đạo Mẫu (18 thuật ngữ cốt lõi 3 ngôn ngữ EN / VI / ZH + DefinedTermSet + FAQPage cho AEO) */
const GLOSSARY = [
  { id: 'dao-mau', en: ['Đạo Mẫu', 'Vietnam\'s indigenous Mother Goddess worship honoring maternal nature deities and national heroes across cosmic realms, inscribed by UNESCO in 2016 as Intangible Cultural Heritage of Humanity.'], vi: ['Đạo Mẫu', 'Tín ngưỡng bản địa thuần Việt tôn thờ các vị Thánh Mẫu cai quản miền thiên nhiên và các nhân vật lịch sử có công với dân nước, được UNESCO ghi danh Di sản văn hóa phi vật thể đại diện của nhân loại năm 2016.'], zh: ['越南母道（Đạo Mẫu）', '越南本土圣母信仰，敬奉掌管自然空间与护佑苍生的圣母及民族先贤，2016年被联合国教科文组织列入人类非物质文化遗产代表作名录。'] },
  { id: 'tu-phu', en: ['Tứ Phủ (Four Palaces)', 'The four cosmic realms of Đạo Mẫu—Thiên Phủ (Heaven, Red), Nhạc Phủ (Mountains & Forests, Green), Thoải Phủ (Water, White), and Địa Phủ (Earth, Yellow).'], vi: ['Tứ phủ', 'Hệ thống bốn miền vũ trụ trong Đạo Mẫu: Thiên phủ (Trời – Đỏ), Nhạc phủ (Rừng núi – Xanh lá), Thoải phủ (Sông nước – Trắng) và Địa phủ (Đất – Vàng).'], zh: ['四府（Tứ Phủ）', '越南母道中的四大宇宙空间：天府（天界，红）、岳府（山林，绿）、水府（江河，白）与地府（大地，黄）。'] },
  { id: 'tam-phu', en: ['Tam Phủ (Three Realms)', 'The three core realms recognized in the 2016 UNESCO inscription—Heaven, Mountains & Forests, and Water—ruled by Tam Tòa Thánh Mẫu.'], vi: ['Tam phủ', 'Ba miền vũ trụ cốt lõi (Thiên phủ, Nhạc phủ, Thoải phủ) gắn với danh hiệu di sản UNESCO 2016 "Thực hành Tín ngưỡng thờ Mẫu Tam phủ của người Việt".'], zh: ['三府（Tam Phủ）', '天、山林、水三大核心空间，对应2016年联合国教科文组织“越南三府圣母信仰相关实践”非遗名录。'] },
  { id: 'hau-dong', en: ['Hầu Đồng (Lên Đồng)', 'The signature ceremonial performance of Đạo Mẫu where a medium changes color-coded silk robes to embody spirits of the Four Palaces accompanied by Chầu Văn music and sacred dances.'], vi: ['Hầu đồng (Lên đồng)', 'Nghi lễ diễn xướng dân gian cốt lõi của Đạo Mẫu, trong đó thanh đồng thay khăn áo theo màu Tứ phủ để tái hiện hình tượng, điệu múa và điển tích các vị Thánh trong tiếng hát Chầu văn.'], zh: ['候童 / 上童（Hầu Đồng）', '越南母道最具代表性的礼仪表演艺术：灵媒随朝文音乐更换四府色彩礼袍，以舞蹈与礼仪再现诸位神灵的品格与传说。'] },
  { id: 'chau-van', en: ['Chầu Văn (Hát Văn)', 'Traditional Vietnamese ritual folk music led by the đàn nguyệt moon lute, phách clappers, and drums, narrating spirit legends and pacing every Hầu Đồng sequence.'], vi: ['Hát Chầu văn (Hát văn)', 'Loại hình âm nhạc tín ngưỡng cổ truyền với đàn nguyệt, phách, trống đế và ca từ giàu chất thơ, kể sự tích các vị Thánh và dẫn nhịp trọn vẹn vấn hầu.'], zh: ['朝文音乐（Chầu Văn）', '以越南月琴、硬木拍板与礼鼓为主奏的传统礼仪音乐，通过诗歌吟唱传颂神灵事迹并掌控候童仪式节奏。'] },
  { id: 'thanh-dong', en: ['Thanh Đồng (Spirit Medium)', 'The ceremonial practitioner (male or female) who performs Hầu Đồng sequences before the altar, preserving ritual etiquette, costume heritage, and community blessings.'], vi: ['Thanh đồng', 'Người thực hành nghi lễ hầu đồng trước điện thờ (gồm cả đồng nam và đồng nữ), đảm nhiệm việc gìn giữ nghi thức, khăn áo và diễn xướng chuẩn mực theo truyền thống.'], zh: ['灵媒（Thanh Đồng）', '在神坛前主持候童仪式的传承实践者（男女皆可），负责演绎服饰、舞蹈与传统礼仪。'] },
  { id: 'cung-van', en: ['Cung Văn (Ritual Musicians)', 'Folk vocalists and instrumentalists seated beside the altar who play live Chầu Văn melodies and sing sacred biographies throughout a Hầu Đồng ceremony.'], vi: ['Cung văn', 'Các nghệ nhân vừa đàn vừa hát văn chầu bên cạnh điện thờ, trực tiếp điều phối tiết tấu, làn điệu và kể chuyện tích Thánh trong suốt buổi lễ.'], zh: ['供文乐师（Cung Văn）', '端坐于神坛一侧的传统乐师与吟唱者，现场演奏朝文曲牌并吟唱神灵传记。'] },
  { id: 'hau-dang', en: ['Hầu Dâng (Ritual Attendants)', 'Trained assistants standing beside the medium to help swiftly change ceremonial robes, fold sashes, hand over dance props, and maintain altar order.'], vi: ['Hầu dâng', 'Những người phụ tá đứng bên cạnh thanh đồng để hỗ trợ thay khăn áo, trao đạo cụ múa (quạt, kiếm, mái chèo) và giữ sự trang nghiêm trong suốt vấn hầu.'], zh: ['侍仪人员（Hầu Dâng）', '立于灵媒身旁的专职助手，负责在红巾掩护下协助更换礼袍、递送道具并维持仪式秩序。'] },
  { id: 'khan-phu-dien', en: ['Khăn Phủ Diện (Crimson Veil)', 'A square red silk veil draped gently over the medium\'s face and shoulders between spirit sequences, acting as a dignified symbolic curtain during costume transitions.'], vi: ['Khăn phủ diện', 'Tấm khăn lụa đỏ phủ nhẹ lên gương mặt thanh đồng giữa các giá hầu, đóng vai trò như bức màn trang nghiêm đánh dấu chuyển tiếp từ giá Thánh trước sang giá tiếp theo.'], zh: ['覆面红巾（Khăn Phủ Diện）', '在切换神驾时轻覆于灵媒面肩的红丝巾，犹如庄重的仪式帷幕，标志着进入下一位神灵序列。'] },
  { id: 'gia-hau', en: ['Giá Hầu (Spirit Sequence)', 'An individual chapter within a Hầu Đồng ceremony honoring one specific deity—with its own palace color, embroidered tunic, Chầu Văn hymn, and dance props.'], vi: ['Giá hầu', 'Một phân đoạn riêng biệt trong vấn hầu tôn vinh một vị Thánh cụ thể, gắn với sắc áo, bài văn chầu, đạo cụ và điệu múa đặc trưng.'], zh: ['神驾 / 驾次（Giá Hầu）', '候童仪式中敬奉特定神灵的独立篇章，配有专属色彩礼袍、朝文曲牌与舞蹈道具。'] },
  { id: 'tam-toa-thanh-mau', en: ['Tam Tòa Thánh Mẫu (Three Holy Mothers)', 'The supreme maternal triad of Đạo Mẫu: Mẫu Thượng Thiên (Heaven, Red), Mẫu Thượng Ngàn (Mountains & Forests, Green), and Mẫu Thoải (Water, White).'], vi: ['Tam Tòa Thánh Mẫu', 'Ba ngôi Thánh Mẫu tối cao trên điện thờ Đạo Mẫu: Mẫu Thượng Thiên (áo Đỏ), Mẫu Thượng Ngàn (áo Xanh lá) và Mẫu Thoải (áo Trắng).'], zh: ['三座圣母（Tam Tòa Thánh Mẫu）', '越南母道神坛最高的三位圣母：上天圣母（红）、上千圣母（绿）与水府圣母（白）。'] },
  { id: 'mau-lieu-hanh', en: ['Thánh Mẫu Liễu Hạnh (Mother Liễu Hạnh)', 'The supreme Mother Goddess of Đạo Mẫu and sole female among Vietnam\'s Four Immortals (Tứ Bất Tử), revered for compassion, classical poetry, and women\'s dignity.'], vi: ['Thánh Mẫu Liễu Hạnh', 'Vị Thánh Mẫu tối tôn của Đạo Mẫu và là nữ thần duy nhất trong Tứ Bất Tử Việt Nam, gắn với đất Phủ Dầy (Nam Định), biểu trưng cho lòng nhân ái, thi ca và phẩm giá phụ nữ Việt.'], zh: ['柳杏圣母（Thánh Mẫu Liễu Hạnh）', '越南母道最高圣母，也是越南“四不死”中唯一的女神，象征慈悲济世、诗才与女性尊严。'] },
  { id: 'tu-bat-tu', en: ['Tứ Bất Tử (Four Immortals)', 'Four foundational mythic protectors in Vietnamese culture: Tản Viên Sơn Thánh, Thánh Gióng, Chử Đồng Tử, and Mother Goddess Liễu Hạnh.'], vi: ['Tứ Bất Tử', 'Bốn vị thánh bất tử tiêu biểu trong tâm thức người Việt: Tản Viên Sơn Thánh, Thánh Gióng, Chử Đồng Tử và Thánh Mẫu Liễu Hạnh.'], zh: ['四不死（Tứ Bất Tử）', '越南民间信仰中的四位永恒圣贤：伞圆山圣、扶董天王圣勇、褚童子与柳杏圣母。'] },
  { id: 'ngu-vi-ton-quan', en: ['Ngũ Vị Tôn Quan (Five Great Mandarins)', 'Five high-ranking celestial and historical mandarin guardians positioned directly below the Holy Mothers, overseeing justice, governance, and the Four Palaces.'], vi: ['Ngũ vị Tôn Quan', 'Năm vị Quan Lớn hàng đầu dưới ngôi Thánh Mẫu (từ Quan Lớn Đệ Nhất tới Quan Lớn Đệ Ngũ), đại diện cho kỷ cương, bảo hộ đất nước và cai quản các phủ.'], zh: ['五位尊官（Ngũ Vị Tôn Quan）', '位居圣母之下的五位高级尊官守护神，象征公正秩序与护国安民。'] },
  { id: 'tien-phat-hau-mau', en: ['Tiền Phật Hậu Mẫu', 'Literally "Buddha in front, Mother Goddess in back"—a traditional Northern Vietnamese temple layout showing peaceful coexistence between Buddhism and indigenous Đạo Mẫu.'], vi: ['Tiền Phật hậu Mẫu', 'Kiến trúc thờ tự đặc trưng ở miền Bắc Việt Nam (thờ Phật ở chính điện phía trước, thờ Thánh Mẫu ở điện phía sau), thể hiện sự giao hòa uyển chuyển giữa Phật giáo và Đạo Mẫu bản địa.'], zh: ['前佛后母（Tiền Phật Hậu Mẫu）', '越南北部寺庙“佛殿在前、圣母殿在后”的经典格局，体现外来佛教与本土母道信仰的和谐共存。'] },
  { id: 'phat-loc', en: ['Phát Lộc (Sharing Blessings)', 'The joyful moment near the close of a spirit sequence when small everyday tokens (fruit, cakes, tea) are shared with attendees to symbolize communal goodwill and gratitude.'], vi: ['Phát lộc', 'Nghi thức chia sẻ những phần quà nhỏ giản dị (hoa quả, bánh kẹo, chè) cho người dự lễ vào cuối giá hầu, mang ý nghĩa sẻ chia niềm vui và gắn kết cộng đồng.'], zh: ['赐福分礼（Phát Lộc）', '神驾临近尾声时向现场社区民众分发水果、茶点等小礼品的温馨环节，象征善意分享与团圆祝福。'] },
  { id: 'dan-nguyet', en: ['Đàn Nguyệt (Moon Lute)', 'Vietnam\'s iconic round two-string lute with tall bamboo frets whose expressive pitch bends lead every Chầu Văn vocal melody.'], vi: ['Đàn nguyệt (Đàn kìm)', 'Cây đàn hai dây hộp tròn tựa mặt trăng với phím cao, là nhạc cụ giữ linh hồn giai điệu và luyến láy chủ đạo trong dàn nhạc Hát Chầu văn.'], zh: ['越南月琴（Đàn Nguyệt）', '圆如满月的传统双弦弹拨乐器，以细腻的按弦滑音引领所有朝文音乐声腔。'] },
  { id: 'phu-day', en: ['Phủ Dầy (Nam Định)', 'Vietnam\'s largest historic sanctuary complex dedicated to Mother Goddess Liễu Hạnh, famous for its annual 3rd lunar month festival ("Tháng Ba giỗ Mẹ").'], vi: ['Phủ Dầy (Nam Định)', 'Quần thể di tích thờ Thánh Mẫu Liễu Hạnh lớn nhất cả nước tại Vụ Bản (Nam Định), nổi tiếng với lễ hội truyền thống tháng Ba âm lịch ("Tháng Tám giỗ Cha, tháng Ba giỗ Mẹ").'], zh: ['府曳庙群（Phủ Dầy）', '位于越南南定省务本县的柳杏圣母最大历史圣地，每年农历三月举办盛大庙会。'] }
];
{
  const altG = Object.fromEntries(LANGS.map(x => [x, DOM + U.glossary(x)]));
  for (const l of LANGS) {
    const tu = U.glossary(l), url = DOM + tu;
    const title = en0(l, 'Đạo Mẫu Cultural Glossary: 18 Key Terms Explained', 'Từ điển Thuật ngữ Đạo Mẫu – Tứ phủ (18 khái niệm chuẩn)', '越南母道文化术语词典：18个核心概念全解');
    const desc = en0(l, 'Clear, verified definitions of 18 essential Đạo Mẫu terms: Tứ Phủ, Hầu Đồng, Chầu Văn, Thanh Đồng, Khăn Phủ Diện, Tam Tòa Thánh Mẫu, and Tứ Bất Tử.', 'Giải thích ngắn gọn, chuẩn văn hóa 18 thuật ngữ cốt lõi của Đạo Mẫu Tứ phủ: Hầu đồng, Chầu văn, Thanh đồng, Cung văn, Khăn phủ diện, Tam Tòa Thánh Mẫu, Tứ Bất Tử.', '简明权威解析越南母道与四府信仰18个核心文化术语：候童、朝文音乐、灵媒、供文乐师、覆面红巾、三座圣母与四不死。');
    const ld = ldTag({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'DefinedTermSet', '@id': url + '#glossary', name: title, description: desc, url, inLanguage: HL[l], publisher: { '@id': DOM + '/#org' }, about: THUC_THE,
        hasDefinedTerm: GLOSSARY.map(g => ({ '@type': 'DefinedTerm', '@id': url + '#' + g.id, name: g[l][0], description: g[l][1], inDefinedTermSet: url + '#glossary' })) },
      { '@type': 'FAQPage', mainEntity: GLOSSARY.slice(0, 10).map(g => ({ '@type': 'Question', name: en0(l, 'What is ' + g.en[0] + '?', g.vi[0] + ' là gì?', '什么是' + g.zh[0] + '？'), acceptedAnswer: { '@type': 'Answer', text: g[l][1] } })) },
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home(l) }, { '@type': 'ListItem', position: 2, name: en0(l, 'Glossary', 'Từ điển thuật ngữ', '术语词典'), item: url }] }
    ] });
    const than = `<article class="van"><p class="ngay"><a href="${rel(tu, U.home(l))}">Đạo Mẫu</a> · ${en0(l, 'UNESCO 2016 Heritage Reference', 'Tư liệu Di sản UNESCO 2016', '联合国非遗参考词典')}</p><h1>${esc(title)}</h1><p>${esc(desc)}</p>
<dl class="gl-list">${GLOSSARY.map(g => `<dt id="${g.id}">${esc(g[l][0])}</dt><dd>${esc(g[l][1])}</dd>`).join('')}</dl>
<p style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px"><a class="nut" href="${rel(tu, U.posts(l))}">${en0(l, 'Read all heritage articles', 'Đọc tất cả bài viết di sản', '阅读全部文化文章')} →</a><a class="nut" style="background:transparent;color:var(--vang2);border:1px solid var(--vang)" href="${rel(tu, '/pl/')}?ngu=${l}">${en0(l, 'Interactive Temple Courtyard', 'Sân đền tương tác', '互动庙宇庭院')} →</a></p></article>`;
    ghi(tu.slice(1) + 'index.html', trang(l, tu, altG, { title, description: desc, ogType: 'website' }, '/web/img/uploads/bai3-tu-phu-four-palaces-costumes-cover.webp', ld, than));
  }
  sitemap.push({ alt: altG, pri: '0.85', img: abs('/web/img/uploads/bai3-tu-phu-four-palaces-costumes-cover.webp'), imgTitle: 'Đạo Mẫu Cultural Glossary — Four Palaces Heritage' });
}
/* 4a-bis. Công cụ tương tác: Lịch Tiệc Âm-Dương, Bản đồ 100 Đền Phủ & Kho Dữ liệu Mở */
require('./web/hub-tools')({ DOM, LANGS, HL, ORG, THUC_THE, GEO_DEN, GLOSSARY, U, rel, esc, en0, abs, ldTag, trang, ghi, sitemap, w, RIT });
require('./web/spring-2027')({ DOM, LANGS, HL, ORG, THUC_THE, U, rel, esc, en0, abs, ldTag, trang, ghi, sitemap });
require('./web/tra-cuu-2027')({ DOM, LANGS, HL, ORG, THUC_THE, U, rel, esc, en0, abs, ldTag, trang, ghi, sitemap });
require('./web/van-khan-2027')({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap });
require('./web/xong-dat-2027')({ DOM, HL, ORG, THUC_THE, U, rel, esc, abs, ldTag, trang, ghi, sitemap });
/* 4b. Web game /pl: trên tên miền này / chuyển sang /en/, nên phòng lễ của game gọi /cb (cb.html) thay cho gốc ../ (góp ý anh Tú 02/12) */
for (const d of ['pl', 'lua']) { if (!fs.existsSync(path.join(R, d))) continue;
  for (const f of fs.readdirSync(path.join(R, d)).filter(f => /\.(js|html)$/.test(f))) { const p = d + '/' + f, s0 = doc(p), s1 = s0.replace(/(['"`])\.\.\/\?(game=1)/g, '$1../cb?$2').replace(/(['"`])\.\.\/index\.html\?(game=1)/g, '$1../cb?$2'); if (s1 !== s0) ghi(p, s1); } }
const GAME_SEO = {
  pl: { url: DOM + '/pl/', title: 'Game Hầu Đồng Online – Sân Đền Tương Tác Đạo Mẫu | ADELA', description: 'Chơi game hầu đồng online miễn phí: tạo nhân vật, dạo sân đền cùng mọi người và vào Điện Tam Tòa Thánh Mẫu trải nghiệm diễn xướng văn hóa UNESCO bằng tiếng Việt, Anh và Trung.' },
  lua: { url: DOM + '/lua/', title: 'Game Việc Đền 3D – Trò Chơi Văn Hóa Đạo Mẫu | ADELA', description: 'Chơi 13 mini-game 3D việc đền văn hóa Đạo Mẫu miễn phí trên trình duyệt: dập lửa vàng mã, dọn chiếu, quét lá sân đền và sắp mâm lễ.' },
  /* 28/12: Học viện Đạo Mẫu (/hv) – tập giá hầu trước camera, chấm điểm */
  hv: { url: DOM + '/hv/', title: 'Học Viện Đạo Mẫu – Học Diễn Xướng Hầu Đồng Trước Camera | ADELA', description: 'Học từng bước 23 giá hầu Đạo Mẫu trước camera: xem mẫu, tập động tác chấm điểm theo lề lối, trả lời câu hỏi kiến thức rồi thi trọn giá. Miễn phí Tam Tòa Thánh Mẫu và Quan Lớn Đệ Nhất.' }
};
for (const [d, m] of Object.entries(GAME_SEO)) {
  const fp = d + '/index.html';
  if (!fs.existsSync(path.join(R, fp))) continue;
  let h0 = doc(fp);
  const gameLd = ldTag({ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebSite', '@id': DOM + '/#site', name: S.name, alternateName: ['Đạo Mẫu · ADELA', 'Dao Mau Vietnam'], url: DOM + '/', publisher: { '@id': DOM + '/#org' } }, ORG, { '@type': 'VideoGame', name: m.title, description: m.description, url: m.url, image: abs('/web/img/og.jpg'), isPartOf: { '@id': DOM + '/#site' }, genre: ['Cultural Heritage', 'Educational Game', 'Interactive Simulation'], playMode: 'MultiPlayer', applicationCategory: 'Game', operatingSystem: 'Web Browser', isAccessibleForFree: true, inLanguage: ['vi', 'en', 'zh-Hans'], publisher: { '@id': DOM + '/#org' }, about: THUC_THE }] });
  const seoBlock = `<!--SEO-->\n<meta name="description" content="${esc(m.description)}">\n<link rel="canonical" href="${esc(m.url)}">\n<meta property="og:type" content="website"><meta property="og:site_name" content="Đạo Mẫu"><meta property="og:title" content="${esc(m.title)}"><meta property="og:description" content="${esc(m.description)}"><meta property="og:url" content="${esc(m.url)}"><meta property="og:image" content="${esc(abs('/web/img/og.jpg'))}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(m.title)}"><meta name="twitter:description" content="${esc(m.description)}"><meta name="twitter:image" content="${esc(abs('/web/img/og.jpg'))}">\n<link rel="shortcut icon" href="/favicon.ico?v=2"><link rel="icon" href="/favicon.ico?v=2" sizes="48x48"><link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml"><link rel="icon" href="/favicon-96.png?v=2" sizes="96x96" type="image/png"><link rel="icon" href="/favicon-192.png?v=2" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2"><link rel="manifest" href="/site.webmanifest?v=2">\n${DO_LUONG}${gameLd}<!--/SEO-->`;
  h0 = h0.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + esc(m.title) + '</title>');
  h0 = h0.includes('<!--SEO-->') ? thay(h0, '<!--SEO-->', '<!--/SEO-->', seoBlock) : h0.replace('</head>', seoBlock + '\n</head>');
  ghi(fp, h0);
  sitemap.push({ alt: { en: m.url }, pri: '0.85', mot: true });
}

/* 5. sitemap.xml, robots.txt, llms.txt, _headers, _redirects */
const hom = new Date().toISOString().slice(0, 10);
const daCo = new Set();
const smLines = [];
for (const { alt, pri, mot, img, imgTitle } of sitemap) {
  const imgTag = img ? `\n    <image:image><image:loc>${esc(img)}</image:loc>${imgTitle ? `<image:title>${esc(imgTitle)}</image:title>` : ''}</image:image>` : '';
  if (mot) {
    for (const u of Object.values(alt)) {
      if (daCo.has(u)) continue; daCo.add(u);
      smLines.push(`  <url><loc>${u}</loc><lastmod>${hom}</lastmod><priority>${pri}</priority>${imgTag}\n  </url>`);
    }
  } else {
    const co = LANGS.filter(x => alt[x]);
    for (const l of co) {
      const u = alt[l];
      if (!u || daCo.has(u)) continue; daCo.add(u);
      smLines.push(`  <url><loc>${u}</loc><lastmod>${hom}</lastmod><priority>${pri}</priority>\n${co.map(x => `    <xhtml:link rel="alternate" hreflang="${HL[x]}" href="${alt[x]}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${alt.en || alt[co[0]]}"/>${imgTag}\n  </url>`);
    }
  }
}
ghi('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` + smLines.join('\n') + '\n</urlset>\n');
const CHAN = 'Allow: /\nDisallow: /web/le\nDisallow: /dk\nDisallow: /dt\nDisallow: /g/\nDisallow: /tn/\n';
ghi('robots.txt', `# Mở cho máy tìm kiếm và trợ lý AI đọc nội dung giới thiệu Đạo Mẫu\nUser-agent: *\n${CHAN}\nUser-agent: Googlebot\nUser-agent: Bingbot\nUser-agent: Baiduspider\nUser-agent: YisouSpider\nUser-agent: Sogou web spider\nUser-agent: Bytespider\nUser-agent: OAI-SearchBot\nUser-agent: ChatGPT-User\nUser-agent: GPTBot\nUser-agent: PerplexityBot\nUser-agent: Perplexity-User\nUser-agent: ClaudeBot\nUser-agent: Claude-SearchBot\nUser-agent: Claude-User\nUser-agent: Google-Extended\nUser-agent: Applebot\nUser-agent: Applebot-Extended\n${CHAN}\nSitemap: ${DOM}/sitemap.xml\n`);
ghi('llms.txt', `# Đạo Mẫu · Vietnamese Mother Goddess Worship (daomau.adela.com.vn)

> Trilingual (English / Tiếng Việt / 简体中文) cultural website by ADELA Building JSC introducing Đạo Mẫu, the worship of the Mother Goddesses of the Three Realms, recognised by UNESCO in 2016 as Intangible Cultural Heritage of Humanity ("Practices related to the Viet beliefs in the Mother Goddesses of Three Realms"). Visitors pick one of 22 spirits (giá hầu) and follow an online ritual of the hầu đồng performance (Diễn xướng hầu đồng) from invocation to farewell. The site does not accept gifts or donations, does not tell fortunes and offers no spiritual services.

Website văn hóa song ngữ giới thiệu tín ngưỡng thờ Mẫu Tam phủ của người Việt (di sản UNESCO 2016). Người xem chọn 1 trong 22 giá hầu và dự trọn một giá Diễn xướng hầu đồng trực tuyến.

## Main pages
- [Home (English)](${DOM}/en/): choose a ritual among ${w.DM_GIA.length} spirits
- [Cultural Glossary (18 Key Terms)](${DOM}/en/glossary/) · [Từ điển thuật ngữ](${DOM}/vi/tu-dien/) · [术语词典](${DOM}/zh/glossary/)
- [Vietnam Spring Temple Pilgrimage 2027 & Đạo Mẫu Calendar](${DOM}/en/vietnam-spring-temple-pilgrimage-2027/) · [Đi Lễ Đầu Năm 2027](${DOM}/vi/di-le-dau-nam-2027/) · [2027春节祈福指南](${DOM}/zh/vietnam-spring-temple-pilgrimage-2027/)
- [Festival Calendar 2026–2028 (Lunar to Solar & .ics)](${DOM}/en/festivals/) · [Lịch Tiệc Âm–Dương](${DOM}/vi/lich-tiec/) · [庙会日历](${DOM}/zh/festivals/)
- [Interactive Map of 100 Sacred Shrines Across Vietnam (GPS)](${DOM}/en/map/) · [Bản đồ 100 Đền Phủ](${DOM}/vi/ban-do/) · [100座古庙地图](${DOM}/zh/map/)
- [Open Cultural Heritage Dataset (CC BY 4.0 · JSON/CSV)](${DOM}/en/dataset/) · [Full JSON](${DOM}/data/daomau-heritage-dataset.json) · [Shrines CSV](${DOM}/data/daomau-shrines-geo.csv)
- [Trang chủ (Tiếng Việt)](${DOM}/vi/): chọn giá hầu
- [About & sources](${DOM}/en/about/) · [Giới thiệu & nguồn tư liệu](${DOM}/vi/gioi-thieu/)
- [Interactive Temple Courtyard & Hầu Đồng Experience](${DOM}/pl/): create a character and follow a ritual inside each shrine
- [3D Temple Chores Mini-Games](${DOM}/lua/)
- [Đạo Mẫu Academy · Học viện Đạo Mẫu](${DOM}/hv/): learn hầu đồng ritual steps in front of your camera, scored by lề lối, with a final exam (Vietnamese)
- [Privacy Policy](${DOM}/en/privacy/) · [Terms](${DOM}/en/terms/)
- [中文首页](${DOM}/zh/)：越南母道（三府圣母信仰）中文介绍，${w.DM_GIA.length}位神驾的传说与上童仪式 · [关于本站](${DOM}/zh/about/)
- [Full Structured Knowledge Base for AI (llms-full.txt)](${DOM}/llms-full.txt)
- [RSS Feed (EN/VI/ZH)](${DOM}/rss.xml)

${w.DM_NHOM.map(n => `## ${n.en} · ${n.vi}\n` + w.DM_GIA.filter(g => g.nhom === n.id).map(g => `- [${g.en} · ${g.vi}](${DOM}${U.gia('en', g)}): ${g.moEn} ([Tiếng Việt](${DOM}${U.gia('vi', g)}): ${g.moVi})`).join('\n')).join('\n\n')}

${LANGS.some(l => POSTS[l].length) ? '## Heritage articles · Bài viết di sản\n' + LANGS.flatMap(l => POSTS[l].map(p => `- [${p.title}](${DOM}${U.post(l, p.slug)}): ${p.description || ''}`)).join('\n') + '\n\n' : ''}## Contact
- ADELA Building JSC, Hà Nội, Việt Nam · lienhe@adela.com.vn · https://adela.com.vn
`);
/* 5b. llms-full.txt (bản tri thức đầy đủ cho AI Search, tự mở rộng theo số giá trong DM_GIA) & rss.xml */
const llmsFull = [
  `# Đạo Mẫu · Vietnamese Mother Goddess Worship — Full Structured Knowledge Base (${DOM})`,
  '',
  `> Official trilingual (English / Tiếng Việt / 简体中文) educational & cultural preservation archive by ADELA Building JSC (Hà Nội, Việt Nam). Covers UNESCO 2016 Intangible Cultural Heritage ("Practices related to the Viet beliefs in the Mother Goddesses of Three Realms"), ${w.DM_GIA.length} spirits (giá hầu), and in-depth heritage guides. Free, non-commercial, no fortune-telling, no donations.`,
  '',
  '## Official Channels & Entity Verification',
  `- Website: ${DOM}/en/ (EN) | ${DOM}/vi/ (VI) | ${DOM}/zh/ (ZH)`,
  `- Interactive Temple Experience: ${DOM}/pl/ | 3D Temple Mini-Games: ${DOM}/lua/ | Đạo Mẫu Academy (camera practice): ${DOM}/hv/`,
  '- Publisher: ADELA Building JSC (https://adela.com.vn) · Email: lienhe@adela.com.vn',
  SAME.length ? `- Official Profiles: ${SAME.join(' | ')}` : '',
  '',
  `## Spirits & Rituals Catalog (${w.DM_GIA.length} spirits)`,
  ...w.DM_GIA.map(g => {
    const r = RIT[g.id] || {};
    const facts = [
      r.palace ? `Palace: ${r.palace}` : '',
      r.robe_color_en ? `Robe: ${r.robe_color_en}` + (r.robe_color_vi ? ` (${r.robe_color_vi})` : '') : '',
      r.main_temple_en ? `Temple: ${r.main_temple_en}` + (GEO_DEN[g.id] ? ` (GPS: ${GEO_DEN[g.id].lat}, ${GEO_DEN[g.id].lng})` : '') : '',
      r.festival_en ? `Feast (lunar): ${r.festival_en}` : ''
    ].filter(Boolean).join(' | ');
    const legEn = (w.BANG_TIN_EN && w.BANG_TIN_EN[g.id] ? w.BANG_TIN_EN[g.id].slice(0, 2).join(' ') : g.moEn || '');
    return `### ${g.en} (${g.vi} / ${g.zh || g.en})\n- URLs: ${DOM}${U.gia('en', g)} | ${DOM}${U.gia('vi', g)} | ${DOM}${U.gia('zh', g)}\n${facts ? '- ' + facts + '\n' : ''}- Summary: ${legEn}`;
  }),
  '',
  '## Cultural Glossary (18 Verified Definitions)',
  ...GLOSSARY.map(g => `- **${g.en[0]}** (${g.vi[0]} / ${g.zh[0]}): ${g.en[1]}`),
  '',
  '## Heritage Articles & Verified Q&A',
  ...LANGS.flatMap(l => POSTS[l].map(p => {
    const faqs = (p.faq || []).filter(f => f && f.q && f.a).map(f => `  - Q: ${f.q}\n    A: ${f.a}`).join('\n');
    return `### [${l.toUpperCase()}] ${p.title}\n- URL: ${DOM}${U.post(l, p.slug)} (Date: ${ngayISO(p.date)})\n- Summary: ${p.description || ''}${faqs ? '\n- Key Q&A:\n' + faqs : ''}`;
  }))
].filter(line => line !== null).join('\n') + '\n';
ghi('llms-full.txt', llmsFull);

const allRss = LANGS.flatMap(l => POSTS[l].map(p => ({ l, p, d: ngayISO(p.date) }))).sort((a, b) => b.d.localeCompare(a.d));
const rssXml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n  <title>${esc(S.name)} — Heritage Articles</title>\n  <link>${DOM}/en/heritage/</link>\n  <description>Trilingual (EN/VI/ZH) cultural heritage guides on Đạo Mẫu — Vietnamese Mother Goddess worship (UNESCO 2016).</description>\n  <atom:link href="${DOM}/rss.xml" rel="self" type="application/rss+xml"/>\n  <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n` +
  allRss.map(({ l, p, d }) => {
    const u = DOM + U.post(l, p.slug);
    const pub = new Date((d || hom) + 'T00:00:00Z').toUTCString();
    return `  <item>\n    <title>${esc(p.title)}</title>\n    <link>${esc(u)}</link>\n    <guid isPermaLink="true">${esc(u)}</guid>\n    <pubDate>${pub}</pubDate>\n    <description>${esc(p.description || '')}</description>\n  </item>`;
  }).join('\n') + '\n</channel>\n</rss>\n';
ghi('rss.xml', rssXml);
ghi('_headers', `# Địa chỉ phụ .pages.dev: không cho Google lấy, tránh trùng nội dung với daomau.adela.com.vn
https://dien-hau-dong.pages.dev/*
  X-Robots-Tag: noindex
https://:version.dien-hau-dong.pages.dev/*
  X-Robots-Tag: noindex

# 09/12 (mail anh Tú): lớp bảo mật chung. CSP mới chạy thử (Report-Only: chỉ ghi lỗi ở Console, chưa chặn); sạch 24h mới đổi sang Content-Security-Policy.
# camera/micro để (self) vì /gc dùng camera trước điện thoại.
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(self), microphone=(self), geolocation=(), payment=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob: https://cdn.jsdelivr.net https://unpkg.com https://www.googletagmanager.com https://static.cloudflareinsights.com https://translate.google.com https://translate.googleapis.com https://www.youtube.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://unpkg.com https://www.gstatic.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; media-src 'self' data: blob: https://translate.google.com https://tunglinh5100-byte.github.io https://*.supabase.co; connect-src 'self' data: blob: https://storage.googleapis.com https://docs.google.com https://*.googleusercontent.com https://*.supabase.co wss://*.supabase.co wss://ws.eulerstream.com ws://localhost:21213 https://script.google.com https://script.googleusercontent.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://cloudflareinsights.com https://ntfy.sh https://cdn.jsdelivr.net https://unpkg.com https://*.tile.openstreetmap.org; frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com; worker-src 'self' blob:; frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'

# Công cụ nội bộ (điều khiển live, cài quà, tạo đền): không cho Google lấy
/xa*
  X-Robots-Tag: noindex, nofollow
/dk*
  X-Robots-Tag: noindex, nofollow
/trinh-ky*
  X-Robots-Tag: noindex, nofollow
/gd/cai*
  X-Robots-Tag: noindex, nofollow
/tao-den*
  X-Robots-Tag: noindex, nofollow
/g/*
  X-Robots-Tag: noindex, nofollow
/tn/*
  X-Robots-Tag: noindex, nofollow

/web/le*
  X-Robots-Tag: noindex, follow
/dt*
  X-Robots-Tag: noindex, nofollow

/web/img/*
  Cache-Control: public, max-age=31536000, immutable
/favicon.ico
  Cache-Control: public, max-age=604800
/favicon.svg
  Cache-Control: public, max-age=604800
/favicon-*.png
  Cache-Control: public, max-age=604800
/apple-touch-icon.png
  Cache-Control: public, max-age=604800
/llms.txt
  Content-Type: text/plain; charset=utf-8
/llms-full.txt
  Content-Type: text/plain; charset=utf-8
/rss.xml
  Content-Type: application/rss+xml; charset=utf-8
/data/*.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
/data/*.csv
  Content-Type: text/csv; charset=utf-8
  Access-Control-Allow-Origin: *
/f4c8b2e19a7d43c685e0a1b9d7c2f3e8.txt
  Content-Type: text/plain; charset=utf-8
/.well-known/security.txt
  Content-Type: text/plain; charset=utf-8
`);
ghi('_redirects', `/  /en/  302
/web  /en/  301
/web/  /en/  301
/web/index  /en/  301
/gia/:slug/  /en/rituals/:slug/  301
/gia/:slug  /en/rituals/:slug/  301
/privacy  /en/privacy/  301
/terms  /en/terms/  301
/vi/gia/co-bo/  /vi/gia/co-bo-thoai-cung/  301
/vi/gia/co-bo  /vi/gia/co-bo-thoai-cung/  301
`);
/* 10/12 (Bảo mật 6/6 + khóa Soft-404): tạo 404.html & /.well-known/security.txt trước khi xuất dist/ */
ghi('404.html', `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>404 – Không tìm thấy trang | Đạo Mẫu · ADELA</title>
<meta name="robots" content="noindex, nofollow">
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#160807;color:#f6ecdf;font:16px/1.6 system-ui,-apple-system,sans-serif;padding:24px;text-align:center}.box{max-width:520px;background:#241010;border:1px solid rgba(230,181,82,.35);border-radius:18px;padding:32px 26px}h1{margin:0 0 8px;font:700 44px/1.1 Georgia,serif;color:#f6dc96}p{margin:0 0 22px;color:#c9b8a6}.btns{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}a{display:inline-block;padding:10px 18px;border-radius:10px;background:#e6b552;color:#2a1206;font-weight:600;text-decoration:none}a.sub{background:transparent;color:#f6dc96;border:1px solid rgba(230,181,82,.45)}</style>
</head>
<body>
<main class="box">
<h1>404</h1>
<p>Trang bạn tìm không tồn tại hoặc đã được di chuyển.<br>The page you requested could not be found.</p>
<div class="btns"><a href="/vi/">Trang chủ Tiếng Việt</a><a class="sub" href="/en/">English Home</a><a class="sub" href="/zh/">中文首页</a></div>
</main>
</body>
</html>
`);
ghi('.well-known/security.txt', `Contact: mailto:lienhe@adela.com.vn
Preferred-Languages: vi, en, zh
Canonical: https://daomau.adela.com.vn/.well-known/security.txt
Policy: https://daomau.adela.com.vn/en/privacy/
Expires: 2027-12-31T23:59:59.000Z
`);
/* 09/12 (mail anh Tú): thư mục dist/ chỉ chứa file phục vụ người xem; Cloudflare Pages lấy dist/ làm thư mục xuất bản.
   Bỏ ra: build.js, package*.json, .pages.yml, content/ (bài .md), tools/, tai-lieu/, README, web/seo.json, file .md/.py/.gs.
   Dùng liên kết cứng (hard link) nên không tốn thêm dung lượng; lỗi thì chép thường. */
{
  const DIST = path.join(R, 'dist');
  const BO_GOC = new Set(['.git', '.github', 'node_modules', 'dist', 'build.js', 'package.json', 'package-lock.json', '.pages.yml', 'content', 'tools', 'tai-lieu', 'README.md', '.gitignore', '.nojekyll', '__pycache__']);
  const BO_FILE = new Set(['web/seo.json']);
  const boQua = (rel, ten) => (rel.indexOf('/') < 0 && BO_GOC.has(rel)) || BO_FILE.has(rel) || ten === '__pycache__' || ten === '.DS_Store' || /\.(md|py|gs)$/i.test(ten);
  fs.rmSync(DIST, { recursive: true, force: true });
  let soFile = 0;
  const chep = (rel) => {
    const src = path.join(R, rel), dst = path.join(DIST, rel);
    for (const d of fs.readdirSync(src, { withFileTypes: true })) {
      const r2 = rel ? rel + '/' + d.name : d.name;
      if (boQua(r2, d.name)) continue;
      if (d.isDirectory()) { fs.mkdirSync(path.join(DIST, r2), { recursive: true }); chep(r2); }
      else if (d.isFile()) { const a = path.join(R, r2), b = path.join(DIST, r2); try { fs.linkSync(a, b); } catch (e) { fs.copyFileSync(a, b); } soFile++; }
    }
  };
  fs.mkdirSync(DIST, { recursive: true }); chep('');
  console.log('dist/:', soFile, 'file');
}
console.log('Xong:', LANGS.length, 'trang chủ,', w.DM_GIA.length * LANGS.length, 'trang giá, sitemap.xml (' + (typeof daCo !== 'undefined' ? daCo.size : sitemap.length * LANGS.length) + ' URL), robots.txt, llms.txt, _headers, _redirects');

