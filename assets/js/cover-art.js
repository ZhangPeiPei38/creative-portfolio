/* ============================================================
   代码生成的纸雕几何封面（无需图片文件）
   新增封面样式：在 VARIANTS 里加一个函数，并在 projects.js
   的 cover 字段填写它的名字即可。
   ============================================================ */

window.CoverArt = (function () {
  const C = {
    ink: "#2B2823",
    gray: "#D8D1C5",
    gray2: "#BDB5A8",
    gray3: "#6E675D",
    sand: "#D9C6AC",
    paper: "#F9F6F0",
    accent: "#A23A2C"
  };

  let seq = 0;
  function uid(key) {
    seq += 1;
    return `${String(key).replace(/[^a-zA-Z0-9]/g, "")}${seq}`;
  }

  function frame(id, inner) {
    return `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="bg-${id}" x1="0" y1="0" x2="800" y2="600" gradientUnits="userSpaceOnUse">
          <stop stop-color="#F5F1E9"/>
          <stop offset="1" stop-color="#E5DFD3"/>
        </linearGradient>
        <filter id="sh-${id}" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#1D1B17" flood-opacity="0.18"/>
        </filter>
      </defs>
      <rect width="800" height="600" fill="url(#bg-${id})"/>
      <g transform="translate(400 300) scale(1.16) translate(-400 -300)">
        <ellipse cx="400" cy="512" rx="272" ry="20" fill="#1D1B17" opacity="0.08"/>
        ${inner}
      </g>
    </svg>`;
  }

  const VARIANTS = {
    /* 01 拱门与朱砂叶片 */
    arch: (u) => `
      <g filter="url(#sh-${u})">
        <rect x="196" y="92" width="408" height="416" rx="4" fill="${C.paper}"/>
      </g>
      <path d="M296 168h98a98 98 0 0 1-98 98z" fill="${C.accent}"/>
      <path d="M404 420V288a70 70 0 0 1 140 0v132z" fill="${C.ink}"/>
      <rect x="262" y="330" width="88" height="90" fill="${C.gray}"/>
      <rect x="352" y="372" width="50" height="48" fill="${C.gray2}"/>
      <rect x="470" y="356" width="46" height="64" fill="${C.gray3}"/>`,

    /* 02 同心圆与弧线 */
    orbit: (u) => `
      <circle cx="400" cy="286" r="150" stroke="${C.gray}" stroke-width="30"/>
      <circle cx="400" cy="286" r="84" fill="${C.sand}"/>
      <path d="M400 136a150 150 0 0 1 150 150" stroke="${C.accent}" stroke-width="30" stroke-linecap="round"/>
      <g filter="url(#sh-${u})">
        <rect x="262" y="392" width="128" height="66" fill="${C.ink}"/>
      </g>
      <rect x="404" y="408" width="96" height="50" fill="${C.gray2}"/>`,

    /* 03 三角与拱 */
    prism: (u) => `
      <g filter="url(#sh-${u})">
        <rect x="168" y="108" width="464" height="392" rx="4" fill="${C.paper}"/>
      </g>
      <path d="M372 176 520 420H232z" fill="${C.accent}"/>
      <path d="M470 420v-86a54 54 0 0 1 108 0v86z" fill="${C.ink}"/>
      <rect x="252" y="356" width="72" height="64" fill="${C.gray}"/>
      <rect x="330" y="388" width="58" height="32" fill="${C.gray2}"/>`,

    /* 04 抽象字形 */
    type: () => `
      <rect x="226" y="176" width="34" height="252" fill="${C.ink}"/>
      <rect x="296" y="176" width="34" height="252" fill="${C.ink}"/>
      <rect x="296" y="176" width="108" height="30" fill="${C.ink}"/>
      <rect x="296" y="288" width="92" height="28" fill="${C.ink}"/>
      <rect x="438" y="176" width="34" height="252" fill="${C.accent}"/>
      <rect x="438" y="398" width="118" height="30" fill="${C.accent}"/>
      <rect x="580" y="176" width="24" height="252" fill="${C.gray2}"/>
      <line x1="196" y1="448" x2="604" y2="448" stroke="${C.gray2}" stroke-width="2"/>`,

    /* 05 潮汐弧线 */
    wave: () => `
      <path d="M176 470a224 224 0 0 1 448 0" stroke="${C.gray}" stroke-width="26"/>
      <path d="M228 470a172 172 0 0 1 344 0" stroke="${C.gray2}" stroke-width="26"/>
      <path d="M280 470a120 120 0 0 1 240 0" stroke="${C.accent}" stroke-width="26" stroke-linecap="round"/>
      <circle cx="400" cy="470" r="24" fill="${C.ink}"/>`,

    /* 06 几何方块阵列 */
    blocks: (u) => `
      <g filter="url(#sh-${u})">
        <rect x="208" y="158" width="112" height="112" rx="6" fill="${C.gray}"/>
        <rect x="344" y="158" width="112" height="112" rx="6" fill="${C.accent}"/>
        <rect x="480" y="158" width="112" height="112" rx="6" fill="${C.ink}"/>
        <rect x="208" y="294" width="112" height="112" rx="6" fill="${C.paper}" stroke="${C.gray2}" stroke-width="2"/>
        <rect x="344" y="294" width="112" height="112" rx="6" fill="${C.gray2}"/>
        <rect x="480" y="294" width="112" height="112" rx="6" fill="${C.paper}" stroke="${C.gray2}" stroke-width="2"/>
      </g>`
  };

  function render(variant, key) {
    const u = uid(key || variant);
    const draw = VARIANTS[variant] || VARIANTS.arch;
    return frame(u, draw(u));
  }

  /* 首屏右侧的三折展板场景 */
  function heroScene() {
    const u = uid("hero");
    return `
    <svg viewBox="0 0 720 680" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="纸雕几何作品展板">
      <defs>
        <linearGradient id="wall-${u}" x1="0" y1="0" x2="720" y2="680" gradientUnits="userSpaceOnUse">
          <stop stop-color="#F6F2EA" stop-opacity="0"/>
          <stop offset="1" stop-color="#DDD6C9" stop-opacity="0.55"/>
        </linearGradient>
        <filter id="hs-${u}" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="22" stdDeviation="22" flood-color="#1D1B17" flood-opacity="0.2"/>
        </filter>
      </defs>

      <rect width="720" height="680" fill="url(#wall-${u})"/>
      <path d="M470 0h250v680H330z" fill="#FFFFFF" opacity="0.28"/>
      <line x1="40" y1="586" x2="690" y2="586" stroke="#CFC8BC" stroke-width="1.5"/>

      <!-- 左展板 -->
      <g filter="url(#hs-${u})">
        <rect x="78" y="252" width="214" height="306" rx="4" fill="#F1EDE4"/>
      </g>
      <circle cx="185" cy="356" r="52" stroke="${C.gray}" stroke-width="18"/>
      <circle cx="185" cy="356" r="26" fill="${C.sand}"/>
      <path d="M185 304a52 52 0 0 1 52 52" stroke="${C.accent}" stroke-width="18" stroke-linecap="round"/>
      <text x="112" y="470" font-family="Archivo, sans-serif" font-size="20" fill="${C.ink3 || C.gray3}">02</text>
      <rect x="112" y="486" width="96" height="12" fill="${C.ink}" opacity="0.85"/>
      <rect x="112" y="508" width="70" height="10" fill="${C.gray2}"/>
      <rect x="112" y="530" width="34" height="3" fill="${C.accent}"/>

      <!-- 主展板 -->
      <g filter="url(#hs-${u})">
        <rect x="252" y="140" width="258" height="418" rx="4" fill="${C.paper}"/>
      </g>
      <path d="M292 182h66a66 66 0 0 1-66 66z" fill="${C.accent}"/>
      <path d="M392 300v-58a40 40 0 0 1 80 0v58z" fill="${C.ink}"/>
      <rect x="292" y="252" width="58" height="48" fill="${C.gray}"/>
      <rect x="352" y="272" width="36" height="28" fill="${C.gray2}"/>
      <text x="290" y="356" font-family="Archivo, sans-serif" font-size="22" fill="${C.gray3}">01</text>
      <text x="288" y="398" font-family="Archivo, sans-serif" font-size="34" font-weight="700" letter-spacing="-1" fill="${C.ink}">FLOAT</text>
      <text x="290" y="430" font-family="Archivo, sans-serif" font-size="22" fill="${C.gray3}">IN</text>
      <text x="288" y="468" font-family="Archivo, sans-serif" font-size="34" font-weight="700" letter-spacing="-1" fill="${C.accent}">MOTION</text>
      <rect x="290" y="492" width="42" height="3" fill="${C.accent}"/>

      <!-- 右展板 -->
      <g filter="url(#hs-${u})">
        <rect x="486" y="286" width="172" height="272" rx="4" fill="#EFEAE1"/>
      </g>
      <path d="M572 330 624 420H520z" fill="${C.accent}"/>
      <path d="M588 420v-34a26 26 0 0 1 52 0v34z" fill="${C.ink}"/>
      <text x="514" y="478" font-family="Archivo, sans-serif" font-size="18" fill="${C.gray3}">03</text>
      <rect x="514" y="492" width="110" height="10" fill="${C.ink}" opacity="0.8"/>
      <rect x="514" y="512" width="78" height="9" fill="${C.gray2}"/>
      <rect x="514" y="534" width="30" height="3" fill="${C.accent}"/>

      <!-- 前景：石头与书 -->
      <ellipse cx="210" cy="600" rx="118" ry="20" fill="#1D1B17" opacity="0.1"/>
      <path d="M118 596c18-34 52-44 92-40 44 4 86 14 104 40 6 9-4 18-20 18H138c-16 0-26-9-20-18z" fill="#C9BBA8"/>
      <ellipse cx="470" cy="618" rx="34" ry="12" fill="#B7A994"/>
      <g filter="url(#hs-${u})">
        <rect x="408" y="586" width="150" height="16" rx="2" fill="#E7E1D6"/>
        <rect x="420" y="570" width="140" height="16" rx="2" fill="#F4F0E8"/>
      </g>
      <path d="M612 566c30 6 52 24 58 50-30 4-62-6-78-28z" fill="${C.paper}" stroke="${C.gray}" stroke-width="1.5"/>
      <path d="M628 586c14 4 24 12 28 24-16 2-32-3-40-14z" fill="${C.accent}"/>
    </svg>`;
  }

  return { render, heroScene };
})();
