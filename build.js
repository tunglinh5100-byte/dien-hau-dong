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
const ORG = { '@type': 'Organization', '@id': DOM + '/#org', name: 'ADELA Building JSC', alternateName: 'Công ty Cổ phần ADELA Building', url: 'https://adela.com.vn', logo: { '@type': 'ImageObject', url: DOM + '/favicon-512.png', width: 512, height: 512 }, email: 'lienhe@adela.com.vn', address: { '@type': 'PostalAddress', streetAddress: 'Số 15 CTT7 KĐT Kiến Hưng Luxury, phường Kiến Hưng', addressLocality: 'Hà Nội', addressCountry: 'VN' } };
const OG = { en: 'en_US', vi: 'vi_VN', zh: 'zh_CN' };
const SAME = [].concat(S.sameAs || [], S.tiktok ? [S.tiktok] : []).filter(u => /^https?:\/\//.test(u)); if (SAME.length) ORG.sameAs = SAME;
/* Cụm thực thể văn hoá cho Google & AI (03/12 góp ý anh Tú) */
const THUC_THE = [{ '@type': 'Thing', name: 'Đạo Mẫu (Vietnamese Mother Goddess worship)', sameAs: 'https://en.wikipedia.org/wiki/%C4%90%E1%BA%A1o_M%E1%BA%ABu' }, { '@type': 'Thing', name: 'Hầu đồng', sameAs: 'https://en.wikipedia.org/wiki/H%E1%BA%A7u_%C4%91%E1%BB%93ng' }, { '@type': 'Thing', name: 'Chầu văn', sameAs: 'https://en.wikipedia.org/wiki/Ch%E1%BA%A7u_v%C4%83n' }];
/* Mã đo lường: điền trong Pages CMS (Cài đặt chung) thì mọi trang tự gắn */
const DO_LUONG = (/^G-[A-Z0-9]+$/.test(S.ga4_id || '') ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${S.ga4_id}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${S.ga4_id}');</script>\n` : '') + (/^[a-f0-9]{20,}$/i.test(S.cf_analytics_token || '') ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${S.cf_analytics_token}"}'></script>\n` : '') + (S.bingVerify ? `<meta name="msvalidate.01" content="${esc(S.bingVerify)}">\n` : '');
/* Đường dẫn từng trang theo ngôn ngữ (bắt đầu bằng /) */
const U = {
  home: l => `/${l}/`,
  gia: (l, g) => l === 'vi' ? `/vi/gia/${slugOf(g)}/` : `/${l}/rituals/${slugOf(g)}/`,
  post: (l, s) => l === 'vi' ? `/vi/di-san/${s}/` : `/${l}/heritage/${s}/`,
  posts: l => l === 'vi' ? '/vi/di-san/' : `/${l}/heritage/`,
  about: l => l === 'vi' ? '/vi/gioi-thieu/' : `/${l}/about/`,
  privacy: l => l === 'vi' ? '/vi/quyen-rieng-tu/' : `/${l}/privacy/`,
  terms: l => l === 'vi' ? '/vi/dieu-khoan/' : `/${l}/terms/`,
};
/* Đường dẫn tương đối từ trang `tu` tới `den` (để chạy được cả trên GitHub Pages lẫn tên miền riêng) */
const rel = (tu, den) => { const a = tu.split('/').filter(Boolean), b = den.split('/').filter(Boolean); let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return '../'.repeat(a.length - i) + b.slice(i).join('/') + (den.endsWith('/') && b.length > i ? '/' : '') || './'; };
const room = (tu, g, l) => rel(tu, '/web/le') + `?gia=${g.id}&ngu=${l}`;

function dau(o, url, img, l, alt, them) {
  return `<!--SEO-->
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
${o.keywords ? `<meta name="keywords" content="${esc(o.keywords)}">\n` : ''}<link rel="canonical" href="${esc(url)}">
${alt ? LANGS.filter(x => alt[x]).map(x => `<link rel="alternate" hreflang="${HL[x]}" href="${esc(alt[x])}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${esc(alt.en || alt[l])}">\n` : ''}<meta property="og:type" content="${o.ogType || 'website'}"><meta property="og:site_name" content="${esc(S.name)}"><meta property="og:locale" content="${OG[l] || 'en_US'}">${LANGS.filter(x => x !== l).map(x => `<meta property="og:locale:alternate" content="${OG[x]}">`).join('')}
<meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.description)}">
<meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(abs(img))}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(o.title)}"><meta name="twitter:description" content="${esc(o.description)}"><meta name="twitter:image" content="${esc(abs(img))}">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-96.png" sizes="96x96" type="image/png"><link rel="icon" href="/favicon-192.png" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><meta name="theme-color" content="#160807"><link rel="alternate" type="application/rss+xml" title="${esc(S.name)} RSS" href="${DOM}/rss.xml">
${S.googleVerify ? `<meta name="google-site-verification" content="${esc(S.googleVerify)}">\n` : ''}${DO_LUONG}${them || ''}<!--/SEO-->`;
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
    choiTitle: 'Play at the temple', choiSub: 'Two interactive spaces to explore the temple with your own character.',
    pl: 'Interactive Temple Courtyard & Hầu Đồng Experience', plm: 'Create your character, walk the temple courtyard with other visitors, then step inside a shrine to follow a ritual, answer questions and clean the mat.',
    lua: '3D Temple Chores Mini-Games', luam: 'Help the temple keeper: put out burning votive paper, catch thieves, sweep leaves and tidy the offerings in short 3D games.', vaoChoi: 'Play now',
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
    choiTitle: 'Vui chơi ở sân đền', choiSub: 'Hai không gian tương tác để khám phá đền phủ bằng nhân vật của riêng bạn.',
    pl: 'Sân đền tương tác & Dự giá hầu', plm: 'Tạo nhân vật, dạo sân đền cùng mọi người, rồi vào từng đền dự giá Diễn xướng hầu đồng, trả lời câu hỏi và dọn chiếu.',
    lua: 'Việc đền 3D', luam: 'Giúp ông từ dập lửa vàng mã, bắt trộm lễ vật, quét lá sân đền và dọn mâm lễ qua các trò chơi 3D ngắn.', vaoChoi: 'Chơi ngay',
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
    choiTitle: '庙院游戏', choiSub: '两个互动空间，用你自己的人物探索越南庙宇。',
    pl: '互动庙院与上童仪式体验', plm: '创建你的人物，和其他访客一起漫步庙院，再走进各座神殿观看仪式、回答问题、打扫席子。',
    lua: '3D庙务小游戏', luam: '帮庙祝扑灭纸钱火、抓偷供品的贼、扫落叶、收拾供盘，都是简短的3D小游戏。', vaoChoi: '开始玩',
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
      gs.map(g => `<a class="the" href="${room(tu, g, l)}"><div class="anh" role="img" aria-label="${esc(ten(g, l) + ' – ' + ten2(g, l))}" style="background-image:url(${rel(tu, '/web/img/' + g.id + '.webp')})"><span class="mau" style="background:${esc(g.ao)}"></span></div><div class="chu"><div class="ten">${esc(ten(g, l))}</div><div class="ten2" lang="${KHAC[l]}">${esc(ten2(g, l))}</div><div class="mo">${esc(mo(g, l))}</div><div class="vao">${C.vao} <span aria-hidden="true">→</span></div></div></a>`).join('') + '</div></div>'; }).join('');
  const tatca = `<nav class="tat-ca" aria-label="${C.tatca}"><b>${C.tatca} · ${C.legend}</b><div>` + w.DM_GIA.map(g => `<a href="${rel(tu, U.gia(l, g))}">${esc(ten(g, l))}<small lang="${KHAC[l]}"> · ${esc(ten2(g, l))}</small></a>`).join('') + '</div></nav>';
  const ld = ldTag({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': DOM + '/#site', name: S.name, url: DOM + '/', inLanguage: ['en', 'vi', 'zh-Hans'], description: seo.pages.home.en.description, publisher: { '@id': DOM + '/#org' }, about: THUC_THE },
    ORG,
    { '@type': 'CollectionPage', '@id': url, url, name: h.title, description: h.description, inLanguage: HL[l], isPartOf: { '@id': DOM + '/#site' }, primaryImageOfPage: abs('/web/img/og.jpg'),
      mainEntity: { '@type': 'ItemList', itemListElement: w.DM_GIA.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: ten(g, l), url: DOM + U.gia(l, g) })) } }] });
  const baiviet = POSTS[l].length ? `<section class="cach" id="di-san"><div class="wrap"><h2>${en0(l, 'Learn about Đạo Mẫu', 'Tìm hiểu Đạo Mẫu', '了解越南母道')}</h2><ol class="bv">` + POSTS[l].slice(0, 6).map(p => `<li><a href="${rel(tu, U.post(l, p.slug))}"><b>${esc(p.title)}</b><span>${esc(p.description || '')}</span></a></li>`).join('') + `</ol><p><a class="nut phu" href="${rel(tu, U.posts(l))}">${en0(l, 'All articles', 'Tất cả bài viết', '全部文章')} →</a></p></div></section>` : '';
  let s = TPL.replace(/\{\{(\w+)\}\}/g, (m, k) => ({ lang: l, baiviet, ngu: nutNgu(l, Object.fromEntries(LANGS.map(x => [x, U.home(x)])), tu), ds, tatca, aboutUrl: rel(tu, U.about(l)), plUrl: rel(tu, '/pl/') + '?ngu=' + l, luaUrl: rel(tu, '/lua/') + '?ngu=' + l, /* 03/12: game song ngữ, vào từ trang EN thì game tiếng Anh */ tiktok: String(S.tiktok || '').replace(/['\\<]/g, ''), privacyUrl: rel(tu, U.privacy(l)), termsUrl: rel(tu, U.terms(l)) })[k] ?? C[k] ?? m);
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
const CSS = `:root{--nen:#160807;--nen2:#241010;--vang:#e6b552;--vang2:#f6dc96;--chu:#f6ecdf;--mo:#c9b8a6;--vien:rgba(230,181,82,.28);--serif:'Noto Serif','Noto Serif SC','Songti SC','SimSun',Georgia,serif;--sans:'Be Vietnam Pro',system-ui,-apple-system,'Segoe UI','PingFang SC','Microsoft YaHei','Noto Sans SC',sans-serif}*{box-sizing:border-box}body{margin:0;background:var(--nen);color:var(--chu);font:16px/1.65 var(--sans);-webkit-font-smoothing:antialiased}a{color:inherit}.wrap{max-width:980px;margin:0 auto;padding:0 20px}header{border-bottom:1px solid var(--vien)}header .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;height:58px}header .logo{text-decoration:none;font:700 18px var(--serif);color:var(--vang2)}.phai{display:flex;align-items:center;gap:14px}.phai>a{text-decoration:none;font:500 14px var(--sans);color:var(--mo)}.nut-ngu{display:flex;border:1px solid var(--vien);border-radius:999px;overflow:hidden}.nut-ngu a{display:block;text-decoration:none;color:var(--mo);font:600 12px var(--sans);padding:6px 10px}.nut-ngu a.on{background:var(--vang);color:#2a1206}.vt{display:grid;grid-template-columns:320px 1fr;gap:36px;padding:40px 0}.vt img{width:100%;height:auto;border-radius:18px;border:1px solid var(--vien);display:block}h1{font:700 clamp(30px,5vw,46px)/1.15 var(--serif);margin:0 0 4px}.ten2{color:var(--vang2);font-weight:500;margin:0 0 16px}.mo{font-size:18px;color:#eadccd}.nut{display:inline-block;margin:18px 0 0;background:var(--vang);color:#2a1206;text-decoration:none;font-weight:600;padding:13px 22px;border-radius:12px}h2{font:700 24px var(--serif);color:var(--vang2);margin:32px 0 10px}ul.tich{padding:0;list-style:none;margin:0}ul.tich li{padding:10px 0 10px 22px;position:relative;border-bottom:1px solid rgba(230,181,82,.12)}ul.tich li::before{content:'✦';position:absolute;left:0;color:var(--vang)}.nguon{color:var(--mo);font-size:13px;font-style:italic;margin-top:10px}.luu{color:var(--mo);font-size:14px;border-top:1px solid var(--vien);margin-top:36px;padding:20px 0}.khac{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.khac a{text-decoration:none;font-size:13.5px;border:1px solid var(--vien);border-radius:999px;padding:6px 12px;color:var(--mo)}.khac a:hover{color:var(--vang2);border-color:var(--vang)}.van{max-width:760px;padding:36px 0 20px}.van h2{font-size:21px;margin:28px 0 8px}.van p,.van li{color:#eadccd}.van .ngay{color:var(--mo);font-size:14px}.tt{border-collapse:collapse;margin:22px 0 0;width:100%;font-size:15px}.tt th,.tt td{text-align:left;padding:9px 12px;border-bottom:1px solid rgba(230,181,82,.15);vertical-align:top}.tt th{color:var(--mo);font-weight:500;width:42%}.bai{margin-top:18px;color:#eadccd}.bai table{border-collapse:collapse;width:100%;font-size:15px;margin:10px 0}.bai th,.bai td{text-align:left;padding:8px 10px;border-bottom:1px solid rgba(230,181,82,.15);vertical-align:top}.bai th{color:var(--vang2)}.bai img{max-width:100%;height:auto;border-radius:12px}.bai h2,.bai h3{color:var(--vang2);font-family:var(--serif)}.faq details{border-bottom:1px solid rgba(230,181,82,.15);padding:10px 0}.faq summary{cursor:pointer;font-weight:600}.faq p{color:#eadccd;margin:8px 0 0}.ds-bv{list-style:none;padding:0;margin:24px 0}.ds-bv li{border-bottom:1px solid var(--vien);padding:16px 0}.ds-bv a{text-decoration:none}.ds-bv b{display:block;font:600 20px var(--serif);color:var(--vang2)}.ds-bv span{color:var(--mo);font-size:15px}.cover{width:100%;height:auto;border-radius:16px;border:1px solid var(--vien);margin:8px 0 18px}footer{border-top:1px solid var(--vien);padding:20px 0 34px;color:#9d8c7c;font-size:13px}footer .wrap{display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between}footer a{text-decoration:none}footer a:hover{color:var(--vang2)}@media(max-width:720px){.vt{grid-template-columns:1fr;gap:20px;padding:24px 0}.vt img{max-width:300px;margin:0 auto}.phai>a{display:none}}`;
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
<footer><div class="wrap"><span>© 2026 ADELA Building JSC · <a href="https://adela.com.vn">adela.com.vn</a></span><span><a href="${rel(tu, U.about(l))}">${C.about}</a> · <a href="${rel(tu, U.privacy(l))}">${C.privacy}</a> · <a href="${rel(tu, U.terms(l))}">${C.terms}</a></span></div></footer>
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
      { '@type': 'Article', '@id': url + '#article', headline: meta.title, description: meta.description, image: abs(`/web/img/og/${g.id}.jpg`), inLanguage: HL[l], about: [g.vi, g.en].concat(THUC_THE), author: { '@id': DOM + '/#org' }, publisher: { '@id': DOM + '/#org' }, mainEntityOfPage: url },
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home(l) }, { '@type': 'ListItem', position: 2, name: ten(g, l), item: url }] }]
      .concat(faq.length ? [{ '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []) });
    const than = `<article class="vt">
<img src="${rel(tu, '/web/img/' + g.id + '.webp')}" alt="${esc(en ? `${g.en} (${g.vi}) – Đạo Mẫu ritual costume` : zh ? `${g.zh}（${g.vi}）– 上童仪式服饰` : `${g.vi} – khăn áo giá hầu`)}" width="480" height="640">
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
  sitemap.push({ alt, pri: '0.8' });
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
      { '@type': 'Article', '@id': url + '#article', headline: p.title, description: p.description, image: abs(img), datePublished: d, dateModified: d, about: THUC_THE, inLanguage: HL[l], author: { '@id': DOM + '/#org' }, publisher: { '@id': DOM + '/#org' }, mainEntityOfPage: url },
      ORG,
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Đạo Mẫu', item: DOM + U.home(l) }, { '@type': 'ListItem', position: 2, name: en0(l, 'Heritage', 'Di sản', '文化遗产'), item: DOM + U.posts(l) }, { '@type': 'ListItem', position: 3, name: p.title, item: url }] }]
      .concat(faq.length ? [{ '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []) });
    const than = `<article class="van"><p class="ngay"><a href="${rel(tu, U.posts(l))}">${en0(l, 'Heritage', 'Di sản', '文化遗产')}</a>${p.category ? ' · ' + esc(p.category) : ''} · ${d}</p><h1>${esc(p.title)}</h1>
${p.cover ? `<img class="cover" src="${esc(abs(p.cover))}" alt="${esc(p.cover_alt || p.title)}">` : ''}
<div class="bai">${p.body || ''}</div>
${faq.length ? `<h2>${en0(l, 'Frequently asked questions', 'Câu hỏi thường gặp', '常见问题')}</h2><div class="faq">${faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>` : ''}
<p style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px"><a class="nut" href="${rel(tu, U.home(l))}#gia">${en0(l, 'Choose a ritual', 'Chọn giá hầu', '选择神驾')} →</a><a class="nut" style="background:transparent;color:var(--vang2);border:1px solid var(--vang)" href="${rel(tu, '/pl/')}?ngu=${l}">${en0(l, 'Interactive Temple Courtyard', 'Sân đền tương tác', '互动庙宇庭院')} →</a><a class="nut" style="background:transparent;color:var(--vang2);border:1px solid var(--vien)" href="${rel(tu, '/lua/')}?ngu=${l}">${en0(l, '3D Temple Mini-Games', 'Việc đền 3D', '3D庙宇小游戏')} →</a></p>
${POSTS[l].filter(q => q.slug !== p.slug).length ? `<h2>${en0(l, 'Related heritage articles', 'Bài viết di sản liên quan', '相关文化遗产文章')}</h2><ul class="ds-bv">${POSTS[l].filter(q => q.slug !== p.slug).slice(0, 3).map(q => `<li><a href="${rel(tu, U.post(l, q.slug))}"><b>${esc(q.title)}</b><span>${esc(q.description || '')}</span></a></li>`).join('')}</ul>` : ''}</article>`;
    ghi(tu.slice(1) + 'index.html', trang(l, tu, alt, { title: p.title.length > (l === 'zh' ? 26 : 52) ? p.title : p.title + (l === 'zh' ? ' | 越南母道' : ' | Đạo Mẫu'), description: p.description, ogType: 'article' }, img, ld, than));
    sitemap.push({ alt: alt || { [l]: url }, pri: '0.7', mot: !alt });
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

/* 4b. Web game /pl: trên tên miền này / chuyển sang /en/, nên phòng lễ của game gọi /cb (cb.html) thay cho gốc ../ (góp ý anh Tú 02/12) */
for (const d of ['pl', 'lua']) { if (!fs.existsSync(path.join(R, d))) continue;
  for (const f of fs.readdirSync(path.join(R, d)).filter(f => /\.(js|html)$/.test(f))) { const p = d + '/' + f, s0 = doc(p), s1 = s0.replace(/(['"`])\.\.\/\?(game=1)/g, '$1../cb?$2').replace(/(['"`])\.\.\/index\.html\?(game=1)/g, '$1../cb?$2'); if (s1 !== s0) ghi(p, s1); } }
const GAME_SEO = {
  pl: { url: DOM + '/pl/', title: 'Game Hầu Đồng Online – Sân Đền Tương Tác Đạo Mẫu | ADELA', description: 'Chơi game hầu đồng online miễn phí: tạo nhân vật, dạo sân đền cùng mọi người và vào Điện Tam Tòa Thánh Mẫu trải nghiệm diễn xướng văn hóa UNESCO bằng tiếng Việt, Anh và Trung.' },
  lua: { url: DOM + '/lua/', title: 'Game Việc Đền 3D – Trò Chơi Văn Hóa Đạo Mẫu | ADELA', description: 'Chơi 13 mini-game 3D việc đền văn hóa Đạo Mẫu miễn phí trên trình duyệt: dập lửa vàng mã, dọn chiếu, quét lá sân đền và sắp mâm lễ.' }
};
for (const [d, m] of Object.entries(GAME_SEO)) {
  const fp = d + '/index.html';
  if (!fs.existsSync(path.join(R, fp))) continue;
  let h0 = doc(fp);
  const gameLd = ldTag({ '@context': 'https://schema.org', '@type': 'VideoGame', name: m.title, description: m.description, url: m.url, image: abs('/web/img/og.jpg'), genre: ['Cultural Heritage', 'Educational Game', 'Interactive Simulation'], playMode: 'MultiPlayer', applicationCategory: 'Game', operatingSystem: 'Web Browser', isAccessibleForFree: true, inLanguage: ['vi', 'en', 'zh-Hans'], publisher: { '@id': DOM + '/#org' }, about: THUC_THE });
  const seoBlock = `<!--SEO-->\n<meta name="description" content="${esc(m.description)}">\n<link rel="canonical" href="${esc(m.url)}">\n<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(S.name)}"><meta property="og:title" content="${esc(m.title)}"><meta property="og:description" content="${esc(m.description)}"><meta property="og:url" content="${esc(m.url)}"><meta property="og:image" content="${esc(abs('/web/img/og.jpg'))}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">\n<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(m.title)}"><meta name="twitter:description" content="${esc(m.description)}"><meta name="twitter:image" content="${esc(abs('/web/img/og.jpg'))}">\n<link rel="shortcut icon" href="/favicon.ico"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-96.png" sizes="96x96" type="image/png"><link rel="icon" href="/favicon-192.png" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">\n${DO_LUONG}${gameLd}<!--/SEO-->`;
  h0 = h0.includes('<!--SEO-->') ? thay(h0, '<!--SEO-->', '<!--/SEO-->', seoBlock) : h0.replace('</head>', seoBlock + '\n</head>');
  ghi(fp, h0);
  sitemap.push({ alt: { en: m.url }, pri: '0.85', mot: true });
}

/* 5. sitemap.xml, robots.txt, llms.txt, _headers, _redirects */
const hom = new Date().toISOString().slice(0, 10);
const daCo = new Set();
const smLines = [];
for (const { alt, pri, mot } of sitemap) {
  if (mot) {
    for (const u of Object.values(alt)) {
      if (daCo.has(u)) continue; daCo.add(u);
      smLines.push(`  <url><loc>${u}</loc><lastmod>${hom}</lastmod><priority>${pri}</priority></url>`);
    }
  } else {
    const co = LANGS.filter(x => alt[x]);
    for (const l of co) {
      const u = alt[l];
      if (!u || daCo.has(u)) continue; daCo.add(u);
      smLines.push(`  <url><loc>${u}</loc><lastmod>${hom}</lastmod><priority>${pri}</priority>\n${co.map(x => `    <xhtml:link rel="alternate" hreflang="${HL[x]}" href="${alt[x]}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${alt.en || alt[co[0]]}"/>\n  </url>`);
    }
  }
}
ghi('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` + smLines.join('\n') + '\n</urlset>\n');
const CHAN = 'Allow: /\nDisallow: /web/le\nDisallow: /dk\nDisallow: /dt\nDisallow: /g/\nDisallow: /tn/\n';
ghi('robots.txt', `# Mở cho máy tìm kiếm và trợ lý AI đọc nội dung giới thiệu Đạo Mẫu\nUser-agent: *\n${CHAN}\nUser-agent: Googlebot\nUser-agent: Bingbot\nUser-agent: OAI-SearchBot\nUser-agent: ChatGPT-User\nUser-agent: GPTBot\nUser-agent: PerplexityBot\nUser-agent: Perplexity-User\nUser-agent: ClaudeBot\nUser-agent: Claude-SearchBot\nUser-agent: Claude-User\nUser-agent: Google-Extended\nUser-agent: Applebot\nUser-agent: Applebot-Extended\n${CHAN}\nSitemap: ${DOM}/sitemap.xml\n`);
ghi('llms.txt', `# Đạo Mẫu · Vietnamese Mother Goddess Worship (daomau.adela.com.vn)

> Trilingual (English / Tiếng Việt / 简体中文) cultural website by ADELA Building JSC introducing Đạo Mẫu, the worship of the Mother Goddesses of the Three Realms, recognised by UNESCO in 2016 as Intangible Cultural Heritage of Humanity ("Practices related to the Viet beliefs in the Mother Goddesses of Three Realms"). Visitors pick one of 22 spirits (giá hầu) and follow an online ritual of the hầu đồng performance (Diễn xướng hầu đồng) from invocation to farewell. The site does not accept gifts or donations, does not tell fortunes and offers no spiritual services.

Website văn hóa song ngữ giới thiệu tín ngưỡng thờ Mẫu Tam phủ của người Việt (di sản UNESCO 2016). Người xem chọn 1 trong 22 giá hầu và dự trọn một giá Diễn xướng hầu đồng trực tuyến.

## Main pages
- [Home (English)](${DOM}/en/): choose a ritual among 22 spirits
- [Trang chủ (Tiếng Việt)](${DOM}/vi/): chọn giá hầu
- [About & sources](${DOM}/en/about/) · [Giới thiệu & nguồn tư liệu](${DOM}/vi/gioi-thieu/)
- [Interactive Temple Courtyard & Hầu Đồng Experience](${DOM}/pl/): create a character and follow a ritual inside each shrine
- [3D Temple Chores Mini-Games](${DOM}/lua/)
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
  `- Interactive Temple Experience: ${DOM}/pl/ | 3D Temple Mini-Games: ${DOM}/lua/`,
  '- Publisher: ADELA Building JSC (https://adela.com.vn) · Email: lienhe@adela.com.vn',
  SAME.length ? `- Official Profiles: ${SAME.join(' | ')}` : '',
  '',
  `## Spirits & Rituals Catalog (${w.DM_GIA.length} spirits)`,
  ...w.DM_GIA.map(g => {
    const r = RIT[g.id] || {};
    const facts = [
      r.palace ? `Palace: ${r.palace}` : '',
      r.robe_color_en ? `Robe: ${r.robe_color_en}` + (r.robe_color_vi ? ` (${r.robe_color_vi})` : '') : '',
      r.main_temple_en ? `Temple: ${r.main_temple_en}` : '',
      r.festival_en ? `Feast (lunar): ${r.festival_en}` : ''
    ].filter(Boolean).join(' | ');
    const legEn = (w.BANG_TIN_EN && w.BANG_TIN_EN[g.id] ? w.BANG_TIN_EN[g.id].slice(0, 2).join(' ') : g.moEn || '');
    return `### ${g.en} (${g.vi} / ${g.zh || g.en})\n- URLs: ${DOM}${U.gia('en', g)} | ${DOM}${U.gia('vi', g)} | ${DOM}${U.gia('zh', g)}\n${facts ? '- ' + facts + '\n' : ''}- Summary: ${legEn}`;
  }),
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

/web/le*
  X-Robots-Tag: noindex, follow
/dt*
  X-Robots-Tag: noindex, nofollow

/web/img/*
  Cache-Control: public, max-age=604800
/llms.txt
  Content-Type: text/plain; charset=utf-8
/llms-full.txt
  Content-Type: text/plain; charset=utf-8
/rss.xml
  Content-Type: application/rss+xml; charset=utf-8
/f4c8b2e19a7d43c685e0a1b9d7c2f3e8.txt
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
`);
console.log('Xong:', LANGS.length, 'trang chủ,', w.DM_GIA.length * LANGS.length, 'trang giá, sitemap.xml (' + (typeof daCo !== 'undefined' ? daCo.size : sitemap.length * LANGS.length) + ' URL), robots.txt, llms.txt, _headers, _redirects');
