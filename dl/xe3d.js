/* Lễ Tạ Cuối Năm – cảnh đường đi 3D (anh Linh 28/12: "giao diện 3D đẹp như game Về Quê Ăn Tết").
   Dùng Three.js (../lua/three.module.min.js, miễn phí, chạy trên máy). Chỉ vẽ cảnh: trời, núi, ruộng, cây, đường, cổng đền, bến xe và xe khách 29 chỗ.
   Chữ, ô quà, lộ trình, thanh đỏ… vẫn vẽ 2D đè lên như cũ. Bật bằng ?3d=1 (đang thử, chưa thay bản chính). */
import * as THREE from '../lua/three.module.min.js';

const W = 1080, H = 1920, K = 11 / 860; // 860 px bề ngang xe 2D ≈ 11 đơn vị 3D
const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(W, H, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
R.outputColorSpace = THREE.SRGBColorSpace;
const sc = new THREE.Scene(); sc.fog = new THREE.Fog(0xcfe6ff, 90, 260);
const cam = new THREE.PerspectiveCamera(32, W / H, .5, 500);
cam.position.set(34, 15, 42); cam.lookAt(-4, 4.6, 0); // nhìn được cả đoàn 3 xe
const hemi = new THREE.HemisphereLight(0xfff4e0, 0x6a8a4a, 1.1); sc.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(14, 26, 18); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 20, bottom: -20, near: 1, far: 90 }); sc.add(sun);
const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .75, metalness: 0 }, o));
const hop = (w, h, d, m, x = 0, y = 0, z = 0, cha) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; (cha || sc).add(o); return o; };
const tru = (r1, r2, h, m, x, y, z, cha, n = 12) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, n), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; (cha || sc).add(o); return o; };

/* ---------- mặt đất, đường ---------- */
const DAI = 240; // chiều dài đoạn đường lặp
const dat = new THREE.Mesh(new THREE.PlaneGeometry(DAI * 2, 160), M(0x7cc35a)); dat.rotation.x = -Math.PI / 2; dat.position.y = -.02; dat.receiveShadow = true; sc.add(dat);
const duong = new THREE.Mesh(new THREE.PlaneGeometry(DAI * 2, 7.4), M(0x55565c, { roughness: .9 })); duong.rotation.x = -Math.PI / 2; duong.receiveShadow = true; sc.add(duong);
const le1 = hop(DAI * 2, .12, .5, M(0xd9d3c2), 0, .06, 3.95), le2 = hop(DAI * 2, .12, .5, M(0xd9d3c2), 0, .06, -3.95);
const vach = new THREE.Group(); sc.add(vach); const mV = M(0xf3d24a);
for (let i = 0; i < 60; i++) hop(2.2, .03, .22, mV, -DAI + i * 8, .03, 0, vach);
/* ruộng lúa + bờ */
const ruong = new THREE.Group(); sc.add(ruong);
for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(17, 12), M(i % 3 ? 0x9bd16a : 0xb9dc6a)); m.rotation.x = -Math.PI / 2; m.position.set(-DAI + i * 18.5, .01, i % 2 ? 11 : -13); m.receiveShadow = true; ruong.add(m); }
/* núi xa */
const nui = new THREE.Group(); sc.add(nui);
for (let i = 0; i < 22; i++) { const h = 9 + (i * 37 % 9), o = new THREE.Mesh(new THREE.ConeGeometry(h * 1.1, h, 7), M(i % 2 ? 0x5f8f5a : 0x77a46a, { flatShading: true, fog: false })); o.position.set(-DAI + i * 22, h / 2 - 1.5, -95 - (i * 13 % 30)); nui.add(o); }
/* cây hai bên đường */
const cay = new THREE.Group(); sc.add(cay); const mTh = M(0x7a5232), mLa = [M(0x3f8f3a, { flatShading: true }), M(0x58a646, { flatShading: true }), M(0x2f7a34, { flatShading: true })];
function taoCay(x, z, s, kieu) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); cay.add(g);
  if (kieu === 0) { tru(.18, .25, 2.2, mTh, 0, 1.1, 0, g, 6); const la = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 0), mLa[(x * 7 | 0) % 3 + 3 & 1]); la.position.y = 3; la.castShadow = true; g.add(la); }
  else if (kieu === 1) { tru(.12, .16, 4, mTh, 0, 2, 0, g, 6); for (let k = 0; k < 6; k++) { const l = new THREE.Mesh(new THREE.ConeGeometry(.35, 2.6, 4), mLa[1]); l.position.set(Math.cos(k) * .9, 4, Math.sin(k) * .9); l.rotation.set(Math.sin(k) * 1.2, 0, Math.cos(k) * 1.2); l.castShadow = true; g.add(l); } } // cau / dừa
  else { const l = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3.4, 7), mLa[2]); l.position.y = 2.2; l.castShadow = true; g.add(l); tru(.15, .2, 1, mTh, 0, .5, 0, g, 6); } }
for (let i = 0; i < 40; i++) taoCay(-DAI + i * 12 + (i * 5 % 4), -6.8 - (i % 4) * 1.8, .9 + (i % 3) * .25, i % 3); // hàng cây bên kia đường
for (let i = 0; i < 30; i++) taoCay(-DAI + i * 16 + 6, 13 + (i % 3) * 2, .55, 0); // bụi thấp bên này đường (không che xe)
/* mây */
const may = new THREE.Group(); sc.add(may); const mMay = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, transparent: true, opacity: .92 });
for (let i = 0; i < 14; i++) { const g = new THREE.Group(); g.position.set(-DAI + i * 36, 15 + (i % 3) * 3, -45 - (i % 4) * 8); for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2.6 + (k % 2), 1), mMay); b.position.set(k * 2.6 - 4, (k % 2) * .9, 0); g.add(b); } may.add(g); }

/* ---------- 29/12 10:36 anh Linh gửi 2 tranh làng quê (chỉ tham khảo phong cách, không dùng ảnh): đồng lúa, nhà tranh, đống rơm, tre, cau, cây đa, cây hoa, ao sen, trâu, hàng rào tre, đàn chim ---------- */
function veNetLua(c1, c2, c3) { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = c1; g.fillRect(0, 0, 256, 256); let a = 7; const r = () => (a = (a * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 1400; i++) { const x = r() * 256, y = r() * 256, l = 5 + r() * 9; g.strokeStyle = [c2, c3, c1][i % 3]; g.globalAlpha = .55 + r() * .45; g.lineWidth = 1.4 + r() * 1.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2, y - l / 2, x + (r() - .5) * 5, y - l); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
const CHU = 120, lang = new THREE.Group(); sc.add(lang);
const mTuongNha = M(0xc98a4a), mMaiTranh = M(0xd9a53a, { flatShading: true }), mRom = M(0xe8b84a, { flatShading: true }), mTre = M(0x6fa83a), mLaTre = M(0x8cc23f, { flatShading: true }), mHoa = [M(0xff6fa8, { flatShading: true }), M(0xe8402a, { flatShading: true }), M(0xffd23a, { flatShading: true })], mDa = M(0x5a3a22), mLaDa = M(0x9cc83a, { flatShading: true }), mTrau = M(0x2a2a2e), mNuoc = M(0x6fc2e0, { roughness: .2, metalness: .1 }), mSen = M(0x4f9a3a), mRao = M(0x8a6a3a);
function nhaTranh(g, x, z, s) { const n = new THREE.Group(); n.position.set(x, 0, z); n.scale.setScalar(s); n.rotation.y = .15; g.add(n); hop(4, 1.6, 2.6, mTuongNha, 0, .8, 0, n); const m = new THREE.Mesh(new THREE.CylinderGeometry(.01, 1, 1, 4, 1), mMaiTranh); m.rotation.y = Math.PI / 4; m.scale.set(3.4, 1.8, 2.4); m.position.y = 2.5; m.castShadow = true; n.add(m); hop(.7, 1.1, .05, M(0x5a3a22), .6, .6, 1.32, n); hop(.5, .4, .05, M(0x3a2a1a), -1, 1, 1.32, n); }
function dongRom(g, x, z) { tru(.9, 1.1, 1.2, mRom, x, .6, z, g, 9); const c = new THREE.Mesh(new THREE.ConeGeometry(1, 1.3, 9), mRom); c.position.set(x, 1.85, z); c.castShadow = true; g.add(c); }
function bui(g, x, z, s, m) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(.9, 0), m); b.position.set(x, .6 * s, z); b.scale.set(s * 1.3, s, s); b.castShadow = true; g.add(b); }
function khomTre(g, x, z) { for (let k = 0; k < 7; k++) { const a = k * .9, r = .5 + (k % 3) * .3, h = 6 + (k % 3) * 1.5, t = tru(.07, .1, h, mTre, x + Math.cos(a) * r, h / 2, z + Math.sin(a) * r, g, 5); t.rotation.z = Math.cos(a) * .12; t.rotation.x = Math.sin(a) * .12; } for (let k = 0; k < 9; k++) { const l = new THREE.Mesh(new THREE.ConeGeometry(.9, 2.6, 5), mLaTre); l.position.set(x + Math.cos(k) * 1.1, 4.5 + (k % 3) * 1.2, z + Math.sin(k) * 1.1); l.rotation.set(Math.sin(k) * .8, 0, Math.cos(k) * .8 + Math.PI); l.castShadow = true; g.add(l); } }
function cayHoa(g, x, z, m, s) { tru(.15, .22, 2, mTh, x, 1, z, g, 6); for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 0), k ? m : mLa[1]); b.position.set(x + Math.cos(k * 2) * .7, 2.6 + (k % 2) * .6, z + Math.sin(k * 2) * .5); b.scale.setScalar(s * (k ? 1 : .8)); b.castShadow = true; g.add(b); } }
function cayDa(g, x, z) { tru(.7, 1.1, 4, mDa, x, 2, z, g, 8); for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(2.6, 0), mLaDa); b.position.set(x + Math.cos(k) * 2.4, 5.4 + (k % 2) * 1.2, z + Math.sin(k) * 1.6); b.castShadow = true; g.add(b); } for (let k = 0; k < 5; k++) tru(.04, .04, 2.6, mDa, x - 2 + k, 3.4, z + 1.2, g, 4); }
function conTrau(g, x, z) { const t = new THREE.Group(); t.position.set(x, 0, z); g.add(t); hop(1.6, .8, .7, mTrau, 0, .9, 0, t); hop(.5, .5, .45, mTrau, 1, 1.05, 0, t); for (const [a, b] of [[-.6, -.25], [-.6, .25], [.5, -.25], [.5, .25]]) hop(.16, .6, .16, mTrau, a, .3, b, t); const sg = new THREE.Mesh(new THREE.TorusGeometry(.28, .05, 5, 10, Math.PI), M(0xd9d3c2)); sg.position.set(1.1, 1.4, 0); sg.rotation.y = Math.PI / 2; t.add(sg); }
function aoSen(g, x, z) { const a = new THREE.Mesh(new THREE.CircleGeometry(4, 24), mNuoc); a.rotation.x = -Math.PI / 2; a.position.set(x, .03, z); a.scale.set(1.6, 1, 1); g.add(a); for (let k = 0; k < 12; k++) { const l = new THREE.Mesh(new THREE.CircleGeometry(.35, 10), mSen); l.rotation.x = -Math.PI / 2; l.position.set(x + Math.cos(k * 2.3) * 4.5, .05, z + Math.sin(k * 2.3) * 2.6); g.add(l); if (k % 3 === 0) { const h = new THREE.Mesh(new THREE.SphereGeometry(.16, 6, 5), mHoa[0]); h.position.set(l.position.x, .2, l.position.z); g.add(h); } } }
function raoTre(g, x0, x1, z) { for (let x = x0; x < x1; x += .7) tru(.05, .05, .9, mRao, x, .45, z, g, 4); hop(x1 - x0, .06, .06, mRao, (x0 + x1) / 2, .7, z, g); hop(x1 - x0, .06, .06, mRao, (x0 + x1) / 2, .35, z, g); }
for (const o of [-2, -1, 0, 1, 2]) { const g = new THREE.Group(); g.position.x = o * CHU; lang.add(g);
  nhaTranh(g, -40, -24, 1.4); nhaTranh(g, -33, -27, 1.1); dongRom(g, -28, -21); cayDa(g, -48, -30); khomTre(g, -52, -22);
  aoSen(g, -12, -24); conTrau(g, -6, -19); cayHoa(g, -2, -28, mHoa[0], 1.2); cayHoa(g, 4, -31, mHoa[1], 1.3);
  nhaTranh(g, 18, -26, 1.3); dongRom(g, 24, -22); dongRom(g, 26.5, -24); khomTre(g, 12, -21); cayHoa(g, 32, -27, mHoa[0], 1.1);
  raoTre(g, -20, -8, -5.2); raoTre(g, 30, 44, -5.2); khomTre(g, 48, -10); cayHoa(g, 54, -9.5, mHoa[1], 1);
  for (let k = 0; k < 10; k++) bui(g, -58 + k * 12, 6.2 + (k % 2) * .8, .45, k % 3 ? mHoa[k % 2 ? 0 : 2] : mLa[1]);
  conTrau(g, 38, 20); dongRom(g, -30, 22); }
lang.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
const chim = new THREE.Group(); sc.add(chim); const mChim = new THREE.MeshBasicMaterial({ color: 0x3a2a2a, fog: false, side: THREE.DoubleSide });
for (let i = 0; i < 9; i++) { const c = new THREE.Group(); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(.9, .14), mChim); w.position.x = s * .42; w.rotation.z = s * .35; w.userData.canh = s; c.add(w); } c.position.set(-30 + (i % 5) * 2.4 + (i > 4 ? 1.2 : 0), 26 + (i % 3) * .9 + (i > 4 ? 1.5 : 0), -90); c.scale.setScalar(1.2); chim.add(c); }

/* 29/12 10:47 anh Linh: đàn vịt / gà / trâu băng qua đường trước đầu xe, xe dừng chờ */
const QUA = {}, X_QUA = 6.8;
function vit(g, i) { const o = new THREE.Group(); g.add(o); const mT = M(0xf7f4ea), mM = M(0xff9a1a); const b = new THREE.Mesh(new THREE.SphereGeometry(.32, 10, 8), mT); b.scale.set(1.3, .85, .9); b.position.y = .35; o.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), mT); h.position.set(.38, .68, 0); o.add(h); hop(.18, .06, .12, mM, .58, .66, 0, o); return o; }
function ga(g, i) { const o = new THREE.Group(); g.add(o); const mT = M(i % 2 ? 0xb5541c : 0xe8d0a0), mD = M(0xd8201a); const b = new THREE.Mesh(new THREE.SphereGeometry(.3, 10, 8), mT); b.scale.set(1.15, 1, .85); b.position.y = .42; o.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(.15, 10, 8), mT); h.position.set(.3, .82, 0); o.add(h); hop(.12, .12, .04, mD, .3, .98, 0, o); const t = new THREE.Mesh(new THREE.ConeGeometry(.16, .4, 6), M(0x2a5a3a)); t.position.set(-.34, .62, 0); t.rotation.z = .9; o.add(t); hop(.1, .05, .08, M(0xffb02a), .46, .8, 0, o); return o; }
function trau(g) { const o = new THREE.Group(); g.add(o); conTrau(o, 0, 0); return o; }
for (const [k, n, f, gap] of [['vit', 8, vit, .85], ['ga', 6, ga, .9], ['trau', 3, trau, 2.6]]) { const g = new THREE.Group(); g.visible = false; g.rotation.y = Math.PI / 2; sc.add(g); const ds = []; for (let i = 0; i < n; i++) { const o = f(g, i); o.position.x = -i * gap - (i % 2) * .2; o.position.z = (i % 3 - 1) * .35; o.traverse(m => { if (m.isMesh) m.castShadow = true; }); ds.push(o); } QUA[k] = { g, ds, dai: n * gap }; }

/* ---------- xe khách 29 chỗ ---------- */
const xe = new THREE.Group(); sc.add(xe); const than = new THREE.Group(); xe.add(than);
const mDo = M(0xc8261c, { roughness: .45 }), mKem = M(0xfbf1dc, { roughness: .5 }), mVang = M(0xf0b93a, { roughness: .4 }), mKinh = M(0x2c4a66, { roughness: .15, metalness: .3 }), mDen = M(0x1b1b1f), mBac = M(0xb9bcc4, { metalness: .6, roughness: .3 });
const L = 11, Hx = 3.2, D = 2.9; // dài, cao, rộng
hop(L, 1.3, D, mDo, 0, 1.15, 0, than); hop(L, .16, D + .02, mVang, 0, 1.86, 0, than); hop(L, 1.55, D, mKem, 0, 2.7, 0, than);
{ const n = hop(L - .5, .35, D - .2, mKem, -.15, 3.6, 0, than); n.scale.y = 1; }
hop(.3, 1.2, D - .3, mKinh, L / 2 + .02, 2.65, 0, than); // kính lái
hop(.2, .5, D - .2, mDo, L / 2 + .05, 1.0, 0, than); // ba đờ sốc
for (const z of [-1.05, 1.05]) { const d = new THREE.Mesh(new THREE.CircleGeometry(.2, 16), M(0xfff6c8, { emissive: 0xffe08a, emissiveIntensity: .2 })); d.position.set(L / 2 + .13, 1.25, z); d.rotation.y = Math.PI / 2; than.add(d); d.userData.den = true; }
/* chữ hai bên thân */
function bienChu(txt, w, h, mau, nen, size) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); if (nen) { g.fillStyle = nen; g.fillRect(0, 0, w, h); } g.fillStyle = mau; g.font = '900 ' + size + 'px "Noto Serif", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 2); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
{ const t = bienChu('LỄ TẠ CUỐI NĂM', 1024, 128, '#ffe9a0', null, 92), m = new THREE.Mesh(new THREE.PlaneGeometry(6.4, .8), new THREE.MeshBasicMaterial({ map: t, transparent: true })); m.position.set(-.6, 1.2, D / 2 + .02); than.add(m); }
{ const t = bienChu('LỄ TẠ CUỐI NĂM', 512, 96, '#ffb43a', '#151515', 56), m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .32), new THREE.MeshBasicMaterial({ map: t })); m.position.set(L / 2 + .18, 3.35, 0); m.rotation.y = Math.PI / 2; than.add(m); }
/* cửa sổ tròn gắn ảnh đại diện (7 cửa) + cửa lên xuống */
const CUA = []; const NC = 7;
for (let i = 0; i < NC; i++) { const c = document.createElement('canvas'); c.width = c.height = 160; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.CircleGeometry(.56, 32), new THREE.MeshBasicMaterial({ map: t })); m.position.set(-4.4 + i * 1.18, 2.68, D / 2 + .03); m.userData.cua = i; than.add(m);
  const vien = new THREE.Mesh(new THREE.TorusGeometry(.58, .07, 8, 32), mVang); vien.position.copy(m.position); vien.position.z += .01; than.add(vien); CUA.push({ c, t, key: '' }); }
hop(1, 2.6, .06, mKinh, 3.95, 1.95, D / 2 + .01, than); hop(.06, 2.6, .08, mBac, 3.95, 1.95, D / 2 + .04, than);
/* giá nóc */
const gia = new THREE.Group(); gia.position.y = 3.8; than.add(gia);
for (const z of [-1.2, 1.2]) hop(L - 1.4, .08, .08, mBac, -.3, .55, z, gia);
for (let i = 0; i < 9; i++) { const xx = -5 + i * 1.18; hop(.07, .55, .07, mBac, xx, .28, -1.2, gia); hop(.07, .55, .07, mBac, xx, .28, 1.2, gia); }
const hang = new THREE.Group(); gia.add(hang);
/* bánh xe */
const BANH = []; const mLop = M(0x18181b, { roughness: .9 }), mMam = M(0xd8d8de, { metalness: .5, roughness: .35 });
for (const xx of [-3.4, 3.2]) for (const z of [-1.5, 1.5]) { const b = new THREE.Group(); b.userData.banh = true; b.position.set(xx, .62, z); than.add(b); const l = tru(.62, .62, .42, mLop, 0, 0, 0, b, 20); l.rotation.x = Math.PI / 2; const mm = tru(.34, .34, .44, mMam, 0, 0, 0, b, 10); mm.rotation.x = Math.PI / 2; BANH.push(b); }
than.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

/* lễ vật trên nóc (3D) */
const mQua = [M(0xff7a1a), M(0xf2c12a), M(0xd22a2a), M(0x7cc04a)], mMamLe = M(0xc89a3a, { metalness: .3, roughness: .4 });
function leVat(k) { const g = new THREE.Group();
  if (k === 'qua') { tru(.42, .3, .12, mMamLe, 0, .06, 0, g); for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), mQua[i % 4]); const a = i * 1.1; s.position.set(Math.cos(a) * (i < 5 ? .22 : 0), .24 + (i < 5 ? 0 : .2) + (i === 6 ? .12 : 0), Math.sin(a) * (i < 5 ? .22 : 0)); s.castShadow = true; g.add(s); } }
  else if (k === 'hoa') { tru(.16, .2, .45, M(0x2a5fb0), 0, .22, 0, g); for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), M([0xff5a7a, 0xffd34a, 0xff8fb0][i % 3])); s.position.set(Math.cos(i) * .2, .6 + (i % 2) * .12, Math.sin(i) * .2); s.castShadow = true; g.add(s); } }
  else if (k === 'vang') { const m = M(0xf2c23a, { metalness: .7, roughness: .25 }); for (let i = 0; i < 6; i++) hop(.32, .14, .2, m, (i % 3 - 1) * .34 + (i > 2 ? .17 : 0), .07 + (i > 2 ? .15 : 0), 0, g); }
  else { tru(.36, .3, .08, M(0xb3201a), 0, .04, 0, g); for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(.2, 8, 6), M(0x3f9b3a)); l.scale.set(1.4, .4, .8); l.position.set((i - 1.5) * .16, .14, 0); g.add(l); } const c = new THREE.Mesh(new THREE.SphereGeometry(.14, 8, 6), M(0x9a7a3a)); c.position.set(.12, .26, .05); g.add(c); }
  g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; }
let hangKey = '';
function datHang(ds) { const k = ds.join(','); if (k === hangKey) return; hangKey = k; while (hang.children.length) hang.remove(hang.children[0]);
  ds.slice(-9).forEach((kk, i) => { const o = leVat(kk); o.position.set(-4.6 + i * 1.12, .1, 0); o.scale.setScalar(1.5); hang.add(o); }); }

/* 28/12 17:53 anh Linh: đoàn 2–3 xe nối đuôi nhau cho thấy rất đông khách (xe sau chở lượt khách khác) */
const XE_SAU = [];
for (const [dx, dz] of [[-12.8, .2], [-25.6, -.1]]) {
  const g = than.clone(true); g.position.set(dx, 0, dz); sc.add(g); const o = { g, cua: [], banh: [], hang: null, key: '' };
  g.traverse(m => { if (m.userData.cua !== undefined) { const c = document.createElement('canvas'); c.width = c.height = 160; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; m.material = new THREE.MeshBasicMaterial({ map: t }); o.cua[m.userData.cua] = { c, t, key: '' }; }
    if (m.userData.banh) o.banh.push(m); if (m === hang) {} });
  // lễ vật cố định trên nóc xe sau
  const gia2 = g.children.find(c => c.position.y === 3.8); if (gia2) { const h2 = gia2.children[gia2.children.length - 1]; while (h2.children.length) h2.remove(h2.children[0]); ['qua', 'vang', 'hoa', 'trau', 'qua', 'vang'].forEach((k, i) => { const v = leVat(k); v.position.set(-4.6 + i * 1.5, .1, 0); v.scale.setScalar(1.5); h2.add(v); }); }
  XE_SAU.push(o); }

/* ---------- cổng tam quan + bến xe ---------- */
const mNgoi = M(0x8a2a1a, { roughness: .6 }), mCot = M(0xa82418), mTuong = M(0xf1e2c0), mVienV = M(0xd9a53a, { metalness: .3 });
function mai(w, d, y, cha) { const g = new THREE.Group(); g.position.y = y; cha.add(g); const m = new THREE.Mesh(new THREE.CylinderGeometry(.01, 1, 1, 4, 1), mNgoi); m.rotation.y = Math.PI / 4; m.scale.set(w * .72, 1.3, d * .72); m.position.y = .55; m.castShadow = true; g.add(m);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const dao = new THREE.Mesh(new THREE.ConeGeometry(.12, .9, 6), mVienV); dao.position.set(sx * w / 2, .25, sz * d / 2); dao.rotation.z = -sx * .9; g.add(dao); } return g; }
const cong = new THREE.Group(); sc.add(cong); cong.position.z = -9;
hop(16, 3.2, .6, mTuong, 0, 1.6, .6, cong); hop(16, .3, .8, mNgoi, 0, 3.3, .6, cong);
for (const xx of [-2.6, 2.6]) { hop(.7, 7.5, .7, mCot, xx, 3.75, 1.2, cong); }
for (const xx of [-5.6, 5.6]) { hop(.6, 5, .6, mCot, xx, 2.5, 1.2, cong); }
mai(7.4, 3, 7.4, cong); mai(5, 2.2, 9.6, cong); mai(4.4, 2.4, 5, cong).position.x = -5.6; mai(4.4, 2.4, 5, cong).position.x = 5.6;
hop(5, 1.5, .3, mTuong, 0, 8.6, 1.2, cong);
const bienDen = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.2), new THREE.MeshBasicMaterial({ map: bienChu('ĐỀN', 1024, 256, '#ffe08a', '#7d1410', 120) })); bienDen.position.set(0, 6.3, 1.6); cong.add(bienDen);
{ const vb = hop(5, 1.4, .2, mVienV, 0, 6.3, 1.48, cong); }
const den2 = []; for (const xx of [-2.6, 2.6]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.38, 12, 10), M(0xe8302a, { emissive: 0xff3a1a, emissiveIntensity: .4 })); l.position.set(xx, 4.7, 1.8); cong.add(l); den2.push(l); }
let tenCong = '';
function datTenCong(t) { if (t === tenCong) return; tenCong = t; bienDen.material.map.dispose(); const n = t.replace(/^Quần thể di tích /, '').toUpperCase(); bienDen.material.map = bienChu(n, 1024, 256, '#ffe08a', '#7d1410', n.length > 14 ? 84 : 110); bienDen.material.needsUpdate = true; }
const ben = new THREE.Group(); sc.add(ben); ben.position.z = -9;
hop(18, 4.6, 4, mTuong, 0, 2.3, -.5, ben); hop(19, .4, 5, mNgoi, 0, 4.8, -.5, ben); mai(19, 5, 5, ben).scale.y = .6;
const bienBen = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.1), new THREE.MeshBasicMaterial({ map: bienChu('BẾN XE LỄ TẠ CUỐI NĂM', 1024, 140, '#ffe08a', '#b3201a', 74) })); bienBen.position.set(0, 3.8, 1.6); ben.add(bienBen);
for (let i = 0; i < 4; i++) hop(2.4, 1.8, .1, mKinh, -6 + i * 4, 2, 1.55, ben);

/* ---------- 29/12 10:31 anh Linh: mỗi chuyến một phiên bản xe + phối cảnh màu (giữ bố cục) ---------- */
const mRuong = ruong.children.map(m => m.material), mNui = nui.children.map(m => m.material);
const KIEU = [
  { ten: 'Đồng xanh', than: 0xc8261c, kem: 0xfbf1dc, vien: 0xf0b93a, dat: 0x7cc35a, ruong: [0x9bd16a, 0xb9dc6a], nui: [0x5f8f5a, 0x77a46a], la: [0x3f8f3a, 0x58a646, 0x2f7a34], may: 0xffffff },
  { ten: 'Lúa chín', than: 0x0f7f73, kem: 0xf7f2e4, vien: 0xffd34a, dat: 0xa9b55a, ruong: [0xe8c14a, 0xd9a93a], nui: [0x6f8f62, 0x8aa070], la: [0x5f9a3a, 0x86ad3e, 0x4b7f34], may: 0xfff4dc, troi: ['#ffd9a0', '#fff0d0'], tron: .55 },
  { ten: 'Hoàng hôn', than: 0x2a3f8f, kem: 0xffe7c4, vien: 0xff8a3a, dat: 0x8aa65a, ruong: [0xc7b85a, 0xa8b45a], nui: [0x6a4f7a, 0x8a5f7a], la: [0x4f7a3a, 0x6a8a3a, 0x3f6a34], may: 0xffc0a0, troi: ['#ff9a6a', '#ffd0a0'], tron: .7 },
  { ten: 'Xuân hoa đào', than: 0xd84a7a, kem: 0xfff5f8, vien: 0xffd34a, dat: 0x8fd06a, ruong: [0xb5e07a, 0xcdeb8a], nui: [0x6f9fb0, 0x8ab4c0], la: [0xff9fbf, 0xffc2d4, 0x58a646], may: 0xffffff, troi: ['#bfe3ff', '#ffe6ef'], tron: .45 },
  { ten: 'Sương sớm', than: 0x1f6a3a, kem: 0xf3efe2, vien: 0xe8c14a, dat: 0x7aa36a, ruong: [0x8fbf7a, 0xa6c98a], nui: [0x8fa6b0, 0xa8b8c0], la: [0x3f7a4a, 0x56905a, 0x2f6a40], may: 0xf4f7fa, troi: ['#c9d6e0', '#e6edf2'], tron: .65, suong: 1 }];
let kieuDang = -1;
function datKieu(k) { k = ((k % KIEU.length) + KIEU.length) % KIEU.length; if (k === kieuDang) return; kieuDang = k; const t = KIEU[k];
  mDo.color.setHex(t.than); mKem.color.setHex(t.kem); mVang.color.setHex(t.vien); dat.material.color.setHex(t.dat);
  nui.children.forEach((m, i) => m.material.color.setHex(t.nui[i % 2 ? 0 : 1]));
  mLa.forEach((m, i) => m.color.setHex(t.la[i]));
  const hx = n => '#' + new THREE.Color(n).getHexString(), sh = (n, f) => '#' + new THREE.Color(n).multiplyScalar(f).getHexString();
  const tD = veNetLua(hx(t.dat), sh(t.dat, 1.18), sh(t.dat, .82)); tD.repeat.set(60, 20); if (dat.material.map) dat.material.map.dispose(); dat.material.map = tD; dat.material.color.setHex(0xffffff); dat.material.needsUpdate = true;
  [0, 1].forEach(j => { const tt = veNetLua(hx(t.ruong[j]), sh(t.ruong[j], 1.2), sh(t.ruong[j], .78)); tt.repeat.set(4, 3); ruong.children.forEach((m, i) => { if ((i % 3 ? 0 : 1) !== j) return; m.material.map = tt; m.material.color.setHex(0xffffff); m.material.needsUpdate = true; }); });
  mLaDa.color.setHex(t.la[1]); mLaTre.color.setHex(t.la[1]); mMay.color.setHex(t.may); sc.fog.near = t.suong ? 40 : 90; sc.fog.far = t.suong ? 170 : 260; }
const tC1 = new THREE.Color(), tC2 = new THREE.Color();
const khoi = []; for (let i = 0; i < 18; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(.35, 8, 6), new THREE.MeshBasicMaterial({ color: 0xdedad2, transparent: true, opacity: .5, depthWrite: false })); c.visible = false; sc.add(c); khoi.push(c); } // khói ống xả lúc nổ máy chờ
/* ---------- vẽ 1 khung ---------- */
const tmpC = new THREE.Color();
function veCua(cua, o) { const key = o ? (o.avt || '') + (o.img ? 1 : 0) + o.ao : '-'; if (key === cua.key) return; cua.key = key; const g = cua.c.getContext('2d'); g.fillStyle = '#9cc9e8'; g.fillRect(0, 0, 160, 160);
  if (o) { if (o.img) { g.save(); g.beginPath(); g.arc(80, 80, 80, 0, 7); g.clip(); g.drawImage(o.img, 0, 0, 160, 160); g.restore(); } else { g.fillStyle = o.ao || '#c0392b'; g.beginPath(); g.ellipse(80, 150, 56, 44, 0, 0, 7); g.fill(); g.fillStyle = '#f1c9a5'; g.beginPath(); g.arc(80, 66, 30, 0, 7); g.fill(); g.fillStyle = '#2b1a12'; g.beginPath(); g.arc(80, 58, 30, Math.PI, 0); g.fill(); } }
  else { g.fillStyle = '#7a2a1a'; g.fillRect(40, 70, 80, 90); g.fillStyle = '#fbf1dc'; g.fillRect(52, 80, 56, 28); }
  cua.t.needsUpdate = true; }
function ve(st) {
  const s = st.S * K, dem = st.dem || 0;
  // trời & ánh sáng theo giờ
  datKieu(st.kieu || 0); const KT = KIEU[kieuDang];
  sc.background = tmpC.set(st.troi || '#9fd0ff').clone(); sc.fog.color.set(st.troiDuoi || '#cfe6ff');
  if (KT.troi) { const a = KT.tron * (1 - Math.min(1, dem * 1.3)); sc.background.lerp(tC1.set(KT.troi[0]), a); sc.fog.color.lerp(tC2.set(KT.troi[1]), a); }
  hemi.intensity = 1.1 - dem * .75; sun.intensity = 2.2 * (1 - dem * .85) * (st.tat ? .25 : 1); sun.color.set(dem > .4 ? 0x8fa0ff : st.gio < 8 || st.gio > 17 ? 0xffc890 : 0xffffff);
  // cảnh trôi
  const lap = (g, chu) => { g.position.x = -((s % chu) + chu) % chu; };
  lap(vach, 8); lap(ruong, 18.5 * 2); lap(cay, 48); lang.position.x = -((s % CHU) + CHU) % CHU; chim.position.x = ((st.tg || 0) * 1.5) % 90 - 30; chim.children.forEach((c, i) => c.children.forEach(w => { w.rotation.z = w.userData.canh * (.35 + Math.sin((st.tg || 0) * 8 + i) * .45); })); may.position.x = -((s * .08 + st.tg * .6) % 72); nui.position.x = -((s * .25) % 54);
  // cổng / bến
  cong.visible = !!st.cong && !st.cong.ben; ben.visible = !!st.cong && st.cong.ben;
  if (st.cong) { const xx = (st.cong.x - 550) * K - 6.5; (st.cong.ben ? ben : cong).position.x = xx; if (!st.cong.ben) datTenCong(st.cong.ten || ''); }
  den2.forEach(l => l.material.emissiveIntensity = .4 + dem * 1.2);
  // xe
  BANH.forEach(b => { b.rotation.z = -(st.quay || 0); }); XE_SAU.forEach((o, k) => { o.banh.forEach(b => b.rotation.z = -(st.quay || 0) - k); o.g.position.y = st.nay ? Math.sin((st.tg || 0) * 22 + k * 2) * .015 : 0; (st['ghe' + (k + 2)] || []).concat(Array(NC).fill(null)).slice(0, NC).forEach((p, i) => o.cua[i] && veCua(o.cua[i], p)); });
  than.position.y = st.nay ? st.nay * .01 : 0;
  /* 29/12 11:26 anh Linh: xe đứng chờ (bến, dừng) thì nổ máy rung rinh, thân nhún trên bánh cho sinh động */
  const T = st.tg || 0, cho = st.cho ? 1 : 0;
  [{ g: than, banh: BANH, k: 0 }].concat(XE_SAU.map((o, i) => ({ g: o.g, banh: o.banh, k: i + 1 }))).forEach(({ g, banh, k }) => { if (!cho) { g.rotation.x = g === than ? g.rotation.x : 0; g.rotation.y = 0; banh.forEach(b => b.position.y = .62); return; }
    const p = T + k * 1.7, nhun = .045 * Math.sin(p * 3.1) + .02 * Math.sin(p * 17) + .012 * Math.sin(p * 29);
    g.position.y = (g === than ? 0 : g.position.y * 0) + nhun + .03; g.rotation.x = .012 * Math.sin(p * 2.3); g.rotation.y = .004 * Math.sin(p * 1.4); banh.forEach(b => b.position.y = .62 - nhun - .03); });
  khoi.forEach((c, i) => { const xe = i < 6 ? than : XE_SAU[(i / 6 | 0) - 1] && XE_SAU[(i / 6 | 0) - 1].g; c.visible = !!(cho && xe); if (!c.visible) return; const u = ((T * .7 + i / 6) % 1); c.position.set(xe.position.x - 5.75 - u * 1.4, .55 + u * 1.6, (xe.position.z || 0) + .9 + Math.sin(i + T) * .15); c.scale.setScalar(.25 + u * .9); c.material.opacity = .55 * (1 - u); });
  xe.rotation.z = st.nghieng === 'doc' ? .07 : 0; than.rotation.x = st.nghieng === 'lop' ? -.04 : 0;
  than.traverse(o => { if (o.userData.den) o.material.emissiveIntensity = st.denTat ? 0 : .2 + dem * 2.5; });
  (st.ghe || []).concat(Array(NC).fill(null)).slice(0, NC).forEach((o, i) => veCua(CUA[i], o));
  datHang(st.noc || []);
  for (const k in QUA) { const q = QUA[k], on = st.vat && st.vat.con === k; q.g.visible = !!on; if (on) { const kk = st.vat.k || 0; q.g.position.set(X_QUA, 0, 6.5 - kk * (13 + q.dai)); q.ds.forEach((o, i) => { o.position.y = Math.abs(Math.sin((st.tg || 0) * (k === 'trau' ? 4 : 10) + i)) * (k === 'trau' ? .05 : .12); o.rotation.y = Math.sin((st.tg || 0) * 3 + i) * .15; }); } }
  R.render(sc, cam); tinhCua(); return cv; }
/* 28/12 19:51: ảnh đại diện TikTok không đưa được vào 3D (ảnh khác tên miền làm WebGL báo lỗi), nên tính vị trí cửa sổ trên màn để trang vẽ ảnh 2D đè lên */
const CUA_MESH = [[], [], []]; than.traverse(m => { if (m.userData.cua !== undefined) CUA_MESH[0][m.userData.cua] = m; }); XE_SAU.forEach((o, k) => o.g.traverse(m => { if (m.userData.cua !== undefined) CUA_MESH[k + 1][m.userData.cua] = m; }));
const wp = new THREE.Vector3(), wp2 = new THREE.Vector3(); let CUA_POS = [[], [], []];
function tinhCua() { CUA_POS = CUA_MESH.map(ds => ds.map(m => { m.getWorldPosition(wp); wp2.copy(wp); wp2.x += .56; const a = chieu(wp.x, wp.y, wp.z), b = chieu(wp2.x, wp2.y, wp2.z); return { x: a.x, y: a.y, r: Math.hypot(b.x - a.x, b.y - a.y) }; })); }
const v3 = new THREE.Vector3(); function chieu(x, y, z) { v3.set(x, y, z).project(cam); return { x: (v3.x + 1) / 2 * W, y: (1 - v3.y) / 2 * H }; }
function cua() { const d = chieu(3.95, .15, D / 2 + .1), l = chieu(3.95, 0, 7.8); return { x: d.x, y: d.y, le: l.y }; } // chân cửa xe đầu và mép cỏ phía trước
window.XE3D = { ve, cv, THREE, cam, sc, chieu, cua, get cuaPos() { return CUA_POS; } };
