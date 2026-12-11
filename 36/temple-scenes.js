// High-craft 2.5D Scenic Temple Illustrations for Stage 2 (Thoi May Mo Tranh) fallback/variety
// Easily overridden per question in questions_bank.json via `"image": "assets/..."`

window.TEMPLE_SCENES = {
  hoang_muoi: `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="s_hm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f7e4bc"/><stop offset="55%" stop-color="#fcefd4"/><stop offset="100%" stop-color="#d7ebd8"/></linearGradient>
      <linearGradient id="r_hm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c94b2d"/><stop offset="100%" stop-color="#872212"/></linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#s_hm)"/>
    <circle cx="640" cy="96" r="46" fill="#fff0b8" opacity="0.85"/>
    <!-- Hong Linh Mountains -->
    <path d="M0 245 Q130 140 280 215 T590 175 T800 220 L800 320 L0 320 Z" fill="#9bc29e" opacity="0.72"/>
    <path d="M0 285 Q180 205 390 265 T800 245 L800 340 L0 340 Z" fill="#7aa881" opacity="0.8"/>
    <!-- Lam River -->
    <path d="M0 320 Q220 295 450 325 T800 315 L800 500 L0 500 Z" fill="#8bc7d1"/>
    <path d="M60 365 Q180 352 310 368 M480 390 Q620 375 740 392" stroke="#fff" stroke-width="5" opacity="0.55" fill="none" stroke-linecap="round"/>
    <!-- Stone Embankment & Courtyard -->
    <path d="M120 355 L680 355 L740 460 L60 460 Z" fill="#ecd9b7" stroke="#c2a372" stroke-width="3"/>
    <!-- Temple Complex -->
    <g transform="translate(205, 130)">
      <rect x="64" y="132" width="262" height="96" fill="#f5e6cb" stroke="#9e7448" stroke-width="3"/>
      <path d="M90 228 L90 168 Q112 152 134 168 L134 228 Z" fill="#5c2816"/>
      <path d="M162 228 L162 152 Q195 134 228 152 L228 228 Z" fill="#5c2816"/>
      <path d="M256 228 L256 168 Q278 152 300 168 L300 228 Z" fill="#5c2816"/>
      <path d="M14 140 Q195 100 376 140 L342 94 Q195 70 48 94 Z" fill="url(#r_hm)" stroke="#ebd07f" stroke-width="3"/>
      <rect x="122" y="64" width="146" height="32" fill="#8f3820"/>
      <path d="M84 72 Q195 42 306 72 L278 34 Q195 18 112 34 Z" fill="url(#r_hm)" stroke="#f0d27d" stroke-width="3"/>
    </g>
    <!-- Yellow Chrysanthemum Pots (Symbol of Ong Hoang Muoi) -->
    <g transform="translate(175, 345)"><rect x="-16" y="12" width="32" height="24" rx="5" fill="#9c5a2c"/><circle cx="0" cy="4" r="16" fill="#f0b829"/><circle cx="-12" cy="8" r="12" fill="#e6a117"/><circle cx="12" cy="8" r="12" fill="#f7cc4d"/></g>
    <g transform="translate(625, 345)"><rect x="-16" y="12" width="32" height="24" rx="5" fill="#9c5a2c"/><circle cx="0" cy="4" r="16" fill="#f0b829"/><circle cx="-12" cy="8" r="12" fill="#e6a117"/><circle cx="12" cy="8" r="12" fill="#f7cc4d"/></g>
  </svg>`,

  phu_tay_ho: `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="s_th" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f5dfb8"/><stop offset="50%" stop-color="#f9edd6"/><stop offset="100%" stop-color="#cfe2e8"/></linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#s_th)"/>
    <circle cx="190" cy="112" r="44" fill="#ffe6a3"/>
    <!-- West Lake Wide Water -->
    <rect x="0" y="275" width="800" height="225" fill="#8ec6d4"/>
    <path d="M30 330 Q180 318 330 330 T660 326 M120 420 Q290 408 480 422" stroke="#fff" stroke-width="4" opacity="0.5" fill="none" stroke-linecap="round"/>
    <!-- Peninsula Bank with Lotus -->
    <path d="M160 280 Q400 240 660 285 L720 370 Q400 405 110 365 Z" fill="#77a86b"/>
    <path d="M210 295 L590 295 L635 352 L175 352 Z" fill="#ebd6b0" stroke="#bfa06d" stroke-width="3"/>
    <!-- Ancient Banyan Left -->
    <g transform="translate(150, 175)"><rect x="24" y="60" width="24" height="90" fill="#784b26"/><circle cx="36" cy="42" r="52" fill="#4f8f54"/><circle cx="0" cy="64" r="38" fill="#5ea363"/><circle cx="72" cy="62" r="36" fill="#447d49"/></g>
    <!-- Phu Tay Ho Gate -->
    <g transform="translate(245, 118)">
      <rect x="44" y="102" width="222" height="84" fill="#f7ebd5" stroke="#996d40" stroke-width="3"/>
      <path d="M68 186 L68 134 Q86 122 104 134 L104 186 Z" fill="#632917"/>
      <path d="M126 186 L126 122 Q155 106 184 122 L184 186 Z" fill="#632917"/>
      <path d="M206 186 L206 134 Q224 122 242 134 L242 186 Z" fill="#632917"/>
      <path d="M6 108 Q155 72 304 108 L274 68 Q155 48 36 68 Z" fill="#b83421" stroke="#ebd07f" stroke-width="3"/>
      <path d="M68 62 Q155 36 242 62 L218 28 Q155 16 92 28 Z" fill="#b83421" stroke="#f2d680" stroke-width="3"/>
    </g>
    <!-- Lotus Pond Foreground -->
    <g transform="translate(140, 425)"><ellipse cx="0" cy="12" rx="34" ry="11" fill="#55945d"/><circle cx="-4" cy="2" r="10" fill="#f7b2c4"/><circle cx="6" cy="4" r="8" fill="#ffd9e3"/></g>
    <g transform="translate(650, 415)"><ellipse cx="0" cy="12" rx="38" ry="12" fill="#55945d"/><circle cx="-2" cy="1" r="11" fill="#f7b2c4"/><circle cx="9" cy="4" r="8" fill="#ffd9e3"/></g>
  </svg>`,

  cua_ong: `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="s_co" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f2e6cb"/><stop offset="55%" stop-color="#dceef2"/><stop offset="100%" stop-color="#7bb4c4"/></linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#s_co)"/>
    <!-- Bai Tu Long Bay Limestone Islands -->
    <path d="M0 305 L800 305 L800 500 L0 500 Z" fill="#6faec2"/>
    <path d="M70 305 Q105 225 148 255 Q176 230 205 305 Z" fill="#6a998a"/>
    <path d="M580 305 Q628 210 682 248 Q722 222 762 305 Z" fill="#5d8c7d"/>
    <!-- Hilltop Terrace Overlooking Bay -->
    <path d="M130 495 L230 270 L570 270 L670 495 Z" fill="#82ab73"/>
    <path d="M225 320 L575 320 L615 495 L185 495 Z" fill="#e6d4b3" stroke="#b59769" stroke-width="3"/>
    <!-- Stone Steps Climbing Up -->
    <rect x="330" y="340" width="140" height="150" fill="#d4be96"/>
    <line x1="330" y1="365" x2="470" y2="365" stroke="#a88e64" stroke-width="3"/>
    <line x1="330" y1="395" x2="470" y2="395" stroke="#a88e64" stroke-width="3"/>
    <line x1="330" y1="425" x2="470" y2="425" stroke="#a88e64" stroke-width="3"/>
    <line x1="330" y1="455" x2="470" y2="455" stroke="#a88e64" stroke-width="3"/>
    <!-- Hilltop Temple Gate -->
    <g transform="translate(245, 115)">
      <rect x="46" y="106" width="218" height="86" fill="#f7ebd5" stroke="#996d40" stroke-width="3"/>
      <path d="M126 192 L126 124 Q155 108 184 124 L184 192 Z" fill="#612817"/>
      <path d="M10 112 Q155 76 300 112 L270 70 Q155 48 40 70 Z" fill="#b83421" stroke="#ebd07f" stroke-width="3"/>
      <path d="M72 64 Q155 38 238 64 L214 30 Q155 18 96 30 Z" fill="#b83421" stroke="#f2d680" stroke-width="3"/>
    </g>
  </svg>`,

  dong_cuong: `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="500" fill="#ecf3e4"/>
    <path d="M0 240 Q180 120 390 205 T800 175 L800 340 L0 340 Z" fill="#82ad7c"/>
    <path d="M0 325 Q240 290 500 340 T800 315 L800 500 L0 500 Z" fill="#c7956d" opacity="0.65"/>
    <path d="M0 365 Q260 335 540 375 T800 355 L800 500 L0 500 Z" fill="#a87551" opacity="0.5"/>
    <!-- Sacred Courtyard -->
    <ellipse cx="410" cy="340" rx="285" ry="62" fill="#e8d7b7" stroke="#bda071" stroke-width="3"/>
    <!-- Sacred Ancient Mit Tree -->
    <g transform="translate(565, 125)"><rect x="26" y="96" width="28" height="106" fill="#6e4422"/><circle cx="40" cy="68" r="64" fill="#3f7d49"/><circle cx="-12" cy="94" r="42" fill="#4f9458"/><circle cx="84" cy="92" r="44" fill="#356e3e"/></g>
    <!-- Dong Cuong Temple -->
    <g transform="translate(215, 132)">
      <rect x="44" y="102" width="222" height="84" fill="#f7ebd5" stroke="#996d40" stroke-width="3"/>
      <path d="M68 186 L68 134 Q86 122 104 134 L104 186 Z" fill="#5e2616"/>
      <path d="M126 186 L126 122 Q155 106 184 122 L184 186 Z" fill="#5e2616"/>
      <path d="M206 186 L206 134 Q224 122 242 134 L242 186 Z" fill="#5e2616"/>
      <path d="M8 108 Q155 72 302 108 L272 68 Q155 48 38 68 Z" fill="#b83421" stroke="#ebd07f" stroke-width="3"/>
      <path d="M68 62 Q155 36 242 62 L218 28 Q155 16 92 28 Z" fill="#b83421" stroke="#f2d680" stroke-width="3"/>
    </g>
  </svg>`
};
