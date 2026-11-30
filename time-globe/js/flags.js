// 歷史政權與當代區域國旗 SVG 資料庫（離線可用；無單一制式國旗者自動顯示白色問號）

(function () {
  function svgBox(inner, bg) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60" role="img" aria-hidden="true">${bg ? `<rect width="90" height="60" fill="${bg}"/>` : ''}${inner}</svg>`;
  }

  // 生成五角星路徑
  function starPoints(cx, cy, rOuter, rInner) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (-90 + i * 36) * (Math.PI / 180);
      const r = i % 2 === 0 ? rOuter : rInner;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
    }
    return pts.join(' ');
  }

  // 歐盟 12 星
  function euStars() {
    let out = '';
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 - 90) * (Math.PI / 180);
      const cx = 45 + 17 * Math.cos(a);
      const cy = 30 + 17 * Math.sin(a);
      out += `<polygon points="${starPoints(cx, cy, 3.2, 1.3)}" fill="#ffcc00"/>`;
    }
    return out;
  }

  // 中華民國青天白日 12 道光芒
  function rocSun(cx, cy) {
    const pts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i * 15 - 90) * (Math.PI / 180);
      const r = i % 2 === 0 ? 11.2 : 6.1;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
    }
    return `
      <polygon points="${pts.join(' ')}" fill="#ffffff"/>
      <circle cx="${cx}" cy="${cy}" r="5.9" fill="#000095"/>
      <circle cx="${cx}" cy="${cy}" r="5.0" fill="#ffffff"/>
    `;
  }

  // 美國 13 州環形星（1790）
  function us1790Stars() {
    let out = '';
    for (let i = 0; i < 13; i++) {
      const a = (i * (360 / 13) - 90) * (Math.PI / 180);
      const cx = 19 + 10.5 * Math.cos(a);
      const cy = 16.2 + 10.5 * Math.sin(a);
      out += `<polygon points="${starPoints(cx, cy, 2.1, 0.85)}" fill="#ffffff"/>`;
    }
    return out;
  }

  // 美國星條（1914）
  function us1914Stars() {
    let out = '';
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 6; col++) {
        const cx = 5.5 + col * 5.4;
        const cy = 5 + row * 5.6;
        out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="1.25" fill="#ffffff"/>`;
      }
    }
    return out;
  }

  function usStripes() {
    let out = '<rect width="90" height="60" fill="#ffffff"/>';
    const sh = 60 / 13;
    for (let i = 0; i < 13; i += 2) {
      out += `<rect y="${(i * sh).toFixed(2)}" width="90" height="${sh.toFixed(2)}" fill="#b22234"/>`;
    }
    return out;
  }

  const UNION_JACK = svgBox(`
    <path d="M0,0 L90,60 M90,0 L0,60" stroke="#ffffff" stroke-width="12"/>
    <path d="M0,0 L90,60 M90,0 L0,60" stroke="#c8102e" stroke-width="5"/>
    <path d="M45,0 V60 M0,30 H90" stroke="#ffffff" stroke-width="18"/>
    <path d="M45,0 V60 M0,30 H90" stroke="#c8102e" stroke-width="10"/>
  `, '#012169');

  const OTTOMAN = svgBox(`
    <circle cx="38" cy="30" r="14" fill="#ffffff"/>
    <circle cx="42" cy="30" r="11.2" fill="#c8102e"/>
    <polygon points="${starPoints(54, 30, 6.2, 2.5)}" fill="#ffffff"/>
  `, '#c8102e');

  const RUSSIA_TRICOLOR = svgBox(`
    <rect y="0" width="90" height="20" fill="#ffffff"/>
    <rect y="20" width="90" height="20" fill="#0039a6"/>
    <rect y="40" width="90" height="20" fill="#d52b1e"/>
  `);

  const ROME_SPQR = svgBox(`
    <rect x="4" y="4" width="82" height="52" fill="none" stroke="#eab308" stroke-width="2.2"/>
    <text x="45" y="37" text-anchor="middle" fill="#facc15" font-family="Georgia, serif" font-weight="900" font-size="22" letter-spacing="2">SPQR</text>
  `, '#8f131b');

  const POLITY_FLAGS = {
    // 古典時代：羅馬
    'rome-republic': { label: '羅馬共和國軍旗（SPQR）', svg: ROME_SPQR },
    'roman-empire': { label: '羅馬帝國旗（SPQR）', svg: ROME_SPQR },

    // 中世紀
    'abbasid': {
      label: '阿拔斯哈里發國黑旗',
      svg: svgBox(`
        <rect x="5" y="5" width="80" height="50" fill="none" stroke="#334155" stroke-width="1.5"/>
        <circle cx="45" cy="30" r="10" fill="none" stroke="#cbd5e1" stroke-width="1.8" opacity="0.65"/>
        <circle cx="45" cy="30" r="3" fill="#e2e8f0" opacity="0.8"/>
      `, '#0b0f19')
    },
    'byzantine': {
      label: '拜占庭帝國皇旗',
      svg: svgBox(`
        <path d="M45,0 V60 M0,30 H90" stroke="#facc15" stroke-width="10"/>
        <text x="22" y="21" text-anchor="middle" fill="#facc15" font-family="Georgia, serif" font-weight="900" font-size="14">B</text>
        <text x="68" y="21" text-anchor="middle" fill="#facc15" font-family="Georgia, serif" font-weight="900" font-size="14">B</text>
        <text x="22" y="51" text-anchor="middle" fill="#facc15" font-family="Georgia, serif" font-weight="900" font-size="14">B</text>
        <text x="68" y="51" text-anchor="middle" fill="#facc15" font-family="Georgia, serif" font-weight="900" font-size="14">B</text>
      `, '#991b1b')
    },
    'mamluk': {
      label: '馬木路克蘇丹國黃旗',
      svg: svgBox(`
        <circle cx="43" cy="30" r="12" fill="#ffffff"/>
        <circle cx="47" cy="30" r="9.5" fill="#d97706"/>
      `, '#d97706')
    },
    'hre-europe': {
      label: '神聖羅馬帝國皇旗',
      svg: svgBox(`
        <rect x="3" y="3" width="84" height="54" fill="none" stroke="#b91c1c" stroke-width="3"/>
        <path d="M45,14 L52,22 L66,20 L57,30 L64,41 L51,38 L45,48 L39,38 L26,41 L33,30 L24,20 L38,22 Z" fill="#111827"/>
        <circle cx="41" cy="18" r="2.2" fill="#111827"/>
        <circle cx="49" cy="18" r="2.2" fill="#111827"/>
      `, '#facc15')
    },

    // 近代早期 1520
    'ottoman-1520': { label: '鄂圖曼帝國國旗', svg: OTTOMAN },
    'spain-empire': {
      label: '西班牙帝國（勃艮第十字旗）',
      svg: svgBox(`
        <path d="M0,0 L90,60 M90,0 L0,60" stroke="#b91c1c" stroke-width="11"/>
        <path d="M0,0 L90,60 M90,0 L0,60" stroke="#991b1b" stroke-width="15" stroke-dasharray="3 9"/>
      `, '#f8fafc')
    },
    'portugal-empire': {
      label: '葡萄牙王國國旗',
      svg: svgBox(`
        <rect x="31" y="13" width="28" height="34" rx="4" fill="#b91c1c"/>
        <rect x="36" y="18" width="18" height="24" rx="2" fill="#ffffff"/>
        <rect x="42.5" y="21" width="5" height="6" fill="#1d4ed8"/>
        <rect x="42.5" y="29" width="5" height="6" fill="#1d4ed8"/>
        <rect x="42.5" y="36" width="5" height="5" fill="#1d4ed8"/>
        <rect x="37" y="29" width="4.5" height="6" fill="#1d4ed8"/>
        <rect x="48.5" y="29" width="4.5" height="6" fill="#1d4ed8"/>
      `, '#f8fafc')
    },
    'safavid': {
      label: '薩非波斯國旗（獅子與太陽）',
      svg: svgBox(`
        <circle cx="45" cy="24" r="10" fill="#facc15"/>
        <path d="M30,42 C34,32 56,32 60,42 L56,46 H34 Z" fill="#eab308"/>
      `, '#15803d')
    },

    // 近代 1790
    'qing-1790': {
      label: '大清帝國黃龍旗',
      svg: svgBox(`
        <circle cx="24" cy="18" r="6.2" fill="#dc2626"/>
        <path d="M26,45 C32,28 45,42 52,26 C58,15 70,22 76,34" fill="none" stroke="#1d4ed8" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M26,45 C32,28 45,42 52,26 C58,15 70,22 76,34" fill="none" stroke="#60a5fa" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round"/>
        <circle cx="75" cy="31" r="4.5" fill="#1e3a8a"/>
        <circle cx="76.5" cy="30" r="1.2" fill="#fef08a"/>
      `, '#facc15')
    },
    'russia-1790': { label: '俄羅斯帝國國旗', svg: RUSSIA_TRICOLOR },
    'britain-1790': { label: '大英帝國國旗（米字旗）', svg: UNION_JACK },
    'france-1790': {
      label: '法蘭西三色旗',
      svg: svgBox(`
        <rect x="0" width="30" height="60" fill="#002395"/>
        <rect x="30" width="30" height="60" fill="#ffffff"/>
        <rect x="60" width="30" height="60" fill="#ed2939"/>
      `)
    },
    'usa-1790': {
      label: '美國建國十三星旗',
      svg: svgBox(`
        ${usStripes()}
        <rect width="38" height="32.3" fill="#0a3161"/>
        ${us1790Stars()}
      `)
    },
    'ottoman-1790': { label: '鄂圖曼帝國國旗', svg: OTTOMAN },
    'edo-japan': {
      label: '德川幕府中黑旗',
      svg: svgBox(`
        <rect y="0" width="90" height="20" fill="#ffffff"/>
        <rect y="20" width="90" height="20" fill="#111827"/>
        <rect y="40" width="90" height="20" fill="#ffffff"/>
      `)
    },

    // 現代 1914
    'roc-1914': {
      label: '中華民國五色旗（1912–1928）',
      svg: svgBox(`
        <rect y="0" width="90" height="12" fill="#de2910"/>
        <rect y="12" width="90" height="12" fill="#ffde00"/>
        <rect y="24" width="90" height="12" fill="#0047a0"/>
        <rect y="36" width="90" height="12" fill="#ffffff"/>
        <rect y="48" width="90" height="12" fill="#111827"/>
      `)
    },
    'russia-1914': { label: '俄羅斯帝國國旗', svg: RUSSIA_TRICOLOR },
    'germany-1914': {
      label: '德意志帝國國旗',
      svg: svgBox(`
        <rect y="0" width="90" height="20" fill="#111827"/>
        <rect y="20" width="90" height="20" fill="#ffffff"/>
        <rect y="40" width="90" height="20" fill="#dd0000"/>
      `)
    },
    'austria-hungary': {
      label: '奧匈帝國商船旗',
      svg: svgBox(`
        <rect y="0" width="90" height="20" fill="#c8102e"/>
        <rect y="20" width="90" height="20" fill="#ffffff"/>
        <rect x="0" y="40" width="45" height="20" fill="#c8102e"/>
        <rect x="45" y="40" width="45" height="20" fill="#00843d"/>
        <rect x="18" y="21" width="12" height="16" rx="2" fill="#c8102e" stroke="#facc15" stroke-width="1.5"/>
        <rect x="60" y="21" width="12" height="16" rx="2" fill="#00843d" stroke="#facc15" stroke-width="1.5"/>
      `)
    },
    'ottoman-1914': { label: '鄂圖曼帝國國旗', svg: OTTOMAN },
    'british-1914': { label: '大英帝國國旗（米字旗）', svg: UNION_JACK },
    'dutch-east-indies': {
      label: '荷屬東印度（荷蘭國旗）',
      svg: svgBox(`
        <rect y="0" width="90" height="20" fill="#ae1c28"/>
        <rect y="20" width="90" height="20" fill="#ffffff"/>
        <rect y="40" width="90" height="20" fill="#21468b"/>
      `)
    },
    'japan-1914': {
      label: '日本國旗（日章旗）',
      svg: svgBox(`<circle cx="45" cy="30" r="16" fill="#bc002d"/>`, '#ffffff')
    },
    'usa-1914': {
      label: '美國國旗（星條旗）',
      svg: svgBox(`
        ${usStripes()}
        <rect width="38" height="32.3" fill="#0a3161"/>
        ${us1914Stars()}
      `)
    },

    // 當代 2026
    'east-asia-modern': {
      label: '中華民國國旗（台灣）',
      svg: svgBox(`
        <rect width="45" height="30" fill="#000095"/>
        ${rocSun(22.5, 15)}
      `, '#fe0000')
    },
    'eu-modern': {
      label: '歐盟旗幟',
      svg: svgBox(euStars(), '#003399')
    },
    'asean-modern': {
      label: '東南亞國協（ASEAN）旗幟',
      svg: svgBox(`
        <circle cx="45" cy="30" r="18" fill="#ffffff"/>
        <circle cx="45" cy="30" r="16" fill="#da251d"/>
        <path d="M40,20 C43,27 43,33 40,40 M45,19 V41 M50,20 C47,27 47,33 50,40" stroke="#ffcd00" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <line x1="39" y1="30" x2="51" y2="30" stroke="#ffcd00" stroke-width="2"/>
      `, '#00247d')
    },
    'africa-modern': {
      label: '非洲聯盟（AU）旗幟',
      svg: svgBox(`
        <circle cx="45" cy="30" r="17" fill="#ffffff"/>
        <path d="M39,18 L50,18 L55,25 L52,33 L47,42 L43,41 L42,32 L36,28 Z" fill="#15803d"/>
      `, '#15803d')
    }
  };

  // 沒有國旗時顯示的白色問號標誌
  const UNKNOWN_FLAG_SVG = svgBox(`
    <rect x="2" y="2" width="86" height="56" rx="4" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="45" y="42" text-anchor="middle" fill="#ffffff" font-family="Noto Sans TC, system-ui, sans-serif" font-weight="900" font-size="34">?</text>
  `, '#1e293b');

  window.getPolityFlag = function (polityId) {
    const entry = POLITY_FLAGS[polityId];
    if (entry) {
      return { hasFlag: true, label: entry.label, svg: entry.svg };
    }
    return { hasFlag: false, label: '尚無單一制式國旗', svg: UNKNOWN_FLAG_SVG };
  };
})();
