// 地質年代演變（45 億年地球史）繁體中文教學資料集

window.GEOLOGY_EONS = [
  { id: 'hadean', name: '冥古宙', range: '45 – 40 億年前', color: '#f97316' },
  { id: 'archean', name: '太古宙', range: '40 – 25 億年前', color: '#14b8a6' },
  { id: 'proterozoic', name: '元古宙', range: '25 – 5.4 億年前', color: '#38bdf8' },
  { id: 'phanerozoic', name: '顯生宙', range: '5.4 億年前 – 今日', color: '#22c55e' }
];

window.GEOLOGY_STAGES = [
  {
    id: 'hadean-4500',
    mya: 4500,
    timeLabel: '45 億年前',
    shortMarker: '45億',
    eonId: 'hadean',
    eonName: '冥古宙',
    title: '炙熱熔岩地球',
    subtitle: '太陽系塵埃聚合誕生地球，地表是一片沸騰的岩漿海',
    summary: '剛誕生的地球不斷遭受微行星與隕石猛烈撞擊，地表溫度高達上千度，沒有液態水與氧氣。一顆火星大小的天體「忒伊亞」斜向撞擊地球，拋射出的物質最終凝聚成月球。',
    camera: { lat: 12, lon: 15 },
    metrics: {
      temp: '約 1,200°C',
      oxygen: '0%（無游離氧）',
      dayLength: '約 6 小時',
      lifeStage: '尚未誕生生命'
    },
    highlights: [
      '重金屬（鐵、鎳）沉降形成地核，產生保護地球免受太陽風剝離的磁場。',
      '忒伊亞大碰撞不僅形成月球，也決定了地球約 23.5° 的自轉軸傾角，帶來日後四季變化。',
      '劇烈火山噴發釋出水蒸氣、二氧化碳與氮氣，構成地球原始大氣層。'
    ],
    teachingQuestion: '如果當年沒有撞擊形成月球與自轉軸傾角，今天的地球氣候與潮汐會有什麼不同？',
    visual: {
      style: 'molten',
      oceanColor: '#1b0b09',
      atmosphereColor: '#ff5a1f',
      atmosphereIntensity: 0.95,
      cloudsOpacity: 0.08,
      cloudColor: '#ffb28a',
      iceLatitude: 95,
      useModernLand: false
    },
    hotspots: [
      {
        name: '全球岩漿海',
        lat: 18,
        lon: 25,
        summary: '熔融矽酸鹽覆蓋整個地表，冷卻後逐漸凝結成暗色玄武岩原始地殼。'
      },
      {
        name: '晚期重轟炸撞擊區',
        lat: -15,
        lon: -35,
        summary: '彗星與含水小行星頻繁撞擊，為地球帶來大量冰與揮發性物質。'
      },
      {
        name: '原始火山氣體噴口',
        lat: 32,
        lon: 110,
        summary: '持續釋放水蒸氣、二氧化碳與硫化氫，孕育未來降雨的雲層。'
      }
    ]
  },
  {
    id: 'archean-3800',
    mya: 3800,
    timeLabel: '38 億年前',
    shortMarker: '38億',
    eonId: 'archean',
    eonName: '太古宙',
    title: '最早的海洋',
    subtitle: '百萬年暴雨匯聚成原始海洋，深海熱泉孕育第一批生命',
    summary: '隨著地表降溫至 100°C 以下，大氣中的水蒸氣凝結降下持續數百萬年的傾盆大雨，形成覆蓋全球的原始海洋。由於海水中富含溶解鐵離子，當時的海洋呈現深綠至藍綠色。',
    camera: { lat: 10, lon: 40 },
    metrics: {
      temp: '約 55–70°C',
      oxygen: '< 0.01%',
      dayLength: '約 14 小時',
      lifeStage: '單細胞原核生物（細菌・古菌）'
    },
    highlights: [
      '原始地球超過 90% 被海洋覆蓋，僅有少數暗色火山島弧與小型原大陸露出海面。',
      '海底鹼性熱泉提供化學能量與礦物質，成為生命起源最有力的候選搖籃。',
      '淺海出現最早的疊層石（藍綠菌菌落化石），留下地球最古老的生命印記。'
    ],
    teachingQuestion: '為什麼科學家認為早期生命先出現在深海而非陸地？（提示：想想當時還沒有臭氧層！）',
    visual: {
      style: 'early_ocean',
      oceanColor: '#0e4d4f',
      oceanDeepColor: '#072a2e',
      landColor: '#4b423b',
      atmosphereColor: '#d99a4e',
      atmosphereIntensity: 0.78,
      cloudsOpacity: 0.25,
      cloudColor: '#f5dec2',
      iceLatitude: 95,
      useModernLand: false
    },
    hotspots: [
      {
        name: '最早的海洋（含鐵綠海）',
        lat: 15,
        lon: 45,
        summary: '無氧環境讓大量二價鐵溶於海水中，使原始海洋呈現獨特的青綠色調。'
      },
      {
        name: '深海熱泉生命搖籃',
        lat: -12,
        lon: 115,
        summary: '海底熱液噴口噴出富含礦物質的高溫液體，驅動最早的有機分子合成與細胞誕生。'
      },
      {
        name: '原始火山微大陸',
        lat: 26,
        lon: -25,
        summary: '花崗岩質地殼開始輕微浮出水面，成為日後克拉通古陸核的雛形。'
      }
    ]
  },
  {
    id: 'proterozoic-2400',
    mya: 2400,
    timeLabel: '24 億年前',
    shortMarker: '24億',
    eonId: 'proterozoic',
    eonName: '元古宙',
    title: '大氧化事件',
    subtitle: '藍綠菌徹底改寫大氣成分，地球天空首次轉為湛藍',
    summary: '數億年間，海洋中的藍綠菌不斷進行光合作用並釋放氧氣。氧氣先將海水中的鐵氧化成紅褐色「條狀鐵層」沉積海底，隨後大量湧入大氣，造成厭氧菌大滅絕，卻為複雜生命開啟契機。',
    camera: { lat: 18, lon: 20 },
    metrics: {
      temp: '約 10–20°C（轉冷）',
      oxygen: '躍升至 1–2%',
      dayLength: '約 18 小時',
      lifeStage: '藍綠菌繁盛・真核生物前夕'
    },
    highlights: [
      '海水中的鐵與氧結合形成紅褐色條狀鐵礦床（BIF），正是今天全球鐵礦的主要來源。',
      '氧氣破壞大氣中的甲烷溫室氣體，引發持續數億年的休倫冰河期。',
      '大氣高層開始累積臭氧層，未來將為生物登上陸地提供防紫外線護盾。'
    ],
    teachingQuestion: '對當時的生物而言，氧氣原本是「劇毒廢氣」，為什麼後來反而成為高階生命的引擎？',
    visual: {
      style: 'oxygenation',
      oceanColor: '#1a4c6e',
      oceanDeepColor: '#0e2c45',
      landColor: '#8d563c',
      coastalRust: '#b4482c',
      atmosphereColor: '#5ea8e6',
      atmosphereIntensity: 0.72,
      cloudsOpacity: 0.28,
      cloudColor: '#e2effa',
      iceLatitude: 62,
      useModernLand: false
    },
    hotspots: [
      {
        name: '條狀鐵礦沉積海岸',
        lat: 22,
        lon: 28,
        summary: '藍綠菌產生的氧與海水溶解鐵劇烈反應，使淺海泛起鐵鏽色並沉積成厚重鐵礦層。'
      },
      {
        name: '早期古陸核（凱諾蘭）',
        lat: -8,
        lon: -40,
        summary: '多個太古宙克拉通碰撞拼接，形成面積漸增的裸露岩石大陸。'
      },
      {
        name: '休倫冰原擴張',
        lat: 68,
        lon: 90,
        summary: '溫室氣體甲烷被氧化消失，高緯度地區開始結出厚實冰蓋。'
      }
    ]
  },
  {
    id: 'snowball-720',
    mya: 720,
    timeLabel: '7.2 億年前',
    shortMarker: '7.2億',
    eonId: 'proterozoic',
    eonName: '元古宙',
    title: '雪球地球',
    subtitle: '極端冰期席捲全球，整顆行星幾乎化作閃耀的白色冰球',
    summary: '羅迪尼亞超大陸在赤道附近裂解加速岩石風化並吸收大量二氧化碳，導致全球氣溫驟降。冰雪擴張反射更多陽光（冰－反照率正回饋），冰層一路推進至赤道，連海洋都封凍數百公尺厚。',
    camera: { lat: 8, lon: 10 },
    metrics: {
      temp: '約 -40°C',
      oxygen: '約 3–5%',
      dayLength: '約 20.5 小時',
      lifeStage: '冰下微生物・海綿等早期多細胞'
    },
    highlights: [
      '冰雪覆蓋幾乎整個行星表面，僅赤道帶可能殘留狹窄的「泥漿海」或冰裂縫供光合作用延續。',
      '數千萬年後，持續噴發的火山在冰層上方累積超高濃度二氧化碳，引發極端溫室效應瞬間融冰。',
      '融冰後大量礦物營養鹽沖入海洋，直接催化了隨後的多細胞生物大演化。'
    ],
    teachingQuestion: '什麼是「冰－反照率正回饋」？為什麼火山活動最後反而拯救了被冰封的地球？',
    visual: {
      style: 'snowball',
      oceanColor: '#164e8c',
      oceanDeepColor: '#0e3260',
      landColor: '#9fb6c9',
      atmosphereColor: '#7dd3fc',
      atmosphereIntensity: 0.85,
      cloudsOpacity: 0.18,
      cloudColor: '#f0f9ff',
      iceLatitude: 14,
      useModernLand: false
    },
    hotspots: [
      {
        name: '雪球地球全球冰蓋',
        lat: 35,
        lon: 15,
        summary: '冰層厚度達數百至上千公尺，從極區一路延伸至低緯度，反射超過 60% 的太陽光。'
      },
      {
        name: '赤道狹窄開闊海帶',
        lat: 0,
        lon: -20,
        summary: '赤道附近因日照較強保留了細長薄冰與開闊水域，成為真核藻類與早期動物的避難所。'
      },
      {
        name: '破冰火山帶',
        lat: -24,
        lon: 105,
        summary: '板塊運動未因冰封停止，火山持續釋放二氧化碳，最終打破冰期僵局。'
      }
    ]
  },
  {
    id: 'cambrian-540',
    mya: 540,
    timeLabel: '5.4 億年前',
    shortMarker: '5.4億',
    eonId: 'phanerozoic',
    eonName: '顯生宙',
    title: '寒武紀生命大爆發',
    subtitle: '溫暖淺海遍布全球，複雜動物門類如煙火般同時綻放',
    summary: '進入顯生宙後，氣候溫暖、海平面上升形成廣闊的淺海大陸棚，氧氣濃度提升促使動物演化出外骨骼、眼睛與掠食行為。在短短數千萬年內，幾乎所有現代動物門的祖先都已登場。',
    camera: { lat: -10, lon: 30 },
    metrics: {
      temp: '約 22°C',
      oxygen: '約 12–14%',
      dayLength: '約 21 小時',
      lifeStage: '三葉蟲・奇蝦・早期脊索動物'
    },
    highlights: [
      '大陸多集中於南半球（岡瓦納大陸）與赤道附近，北半球幾乎是一望無際的泛大洋。',
      '視覺器官（複眼）的出現引發掠食者與獵物之間的「演化軍備競賽」。',
      '雲南澄江與加拿大伯吉斯頁岩化石群保存了這個奇幻海洋世界的珍貴影像。'
    ],
    teachingQuestion: '為什麼眼睛的演化會大幅加速寒武紀物種的多樣化？',
    visual: {
      style: 'cambrian',
      oceanColor: '#126e8a',
      oceanDeepColor: '#093c57',
      landColor: '#b0895c',
      shelfColor: '#2aa8b8',
      atmosphereColor: '#38bdf8',
      atmosphereIntensity: 0.72,
      cloudsOpacity: 0.30,
      cloudColor: '#f8fafc',
      iceLatitude: 95,
      useModernLand: false
    },
    hotspots: [
      {
        name: '岡瓦納南半球大陸',
        lat: -36,
        lon: 35,
        summary: '包含未來南美、非洲、印度、南極與澳洲的巨型南方陸塊，陸地上仍是一片荒蕪岩石。'
      },
      {
        name: '淺海生命搖籃（澄江／伯吉斯）',
        lat: 6,
        lon: -35,
        summary: '陽光充足且富含養分的淺海大陸棚，孕育三葉蟲、奇蝦與最早的脊索動物祖先。'
      },
      {
        name: '無垠泛大洋',
        lat: 35,
        lon: 140,
        summary: '北半球絕大部分被遼闊深海覆蓋，洋流自由循環帶來溫和的全球氣候。'
      }
    ]
  },
  {
    id: 'pangaea-250',
    mya: 250,
    timeLabel: '2.5 億年前',
    shortMarker: '2.5億',
    eonId: 'phanerozoic',
    eonName: '顯生宙',
    title: '盤古超大陸',
    subtitle: '所有大陸拼成巨大的 C 字形超大陸，二疊紀末大滅絕改寫生命史',
    summary: '板塊運動把幾乎所有陸地聚合為南北縱貫的「盤古超大陸（Pangaea）」，東側懷抱溫暖的古特提斯海，外側則是浩瀚的泛大洋。二疊紀末西伯利亞暗色岩超級火山噴發，引發地球史上最嚴重的生物大滅絕。',
    camera: { lat: 12, lon: 18 },
    metrics: {
      temp: '約 28°C（劇烈暖化）',
      oxygen: '約 15–18%',
      dayLength: '約 22.8 小時',
      lifeStage: '二疊紀大滅絕・恐龍與哺乳類祖先登場'
    },
    highlights: [
      '陸地連成一片，動物可以徒步從南極走到北極；但廣大內陸遠離海洋，形成極端酷熱的巨型沙漠。',
      '約 90% 海洋物種與 70% 陸地脊椎動物在二疊紀末滅絕，為三疊紀恐龍崛起清出生態空位。',
      '今天大西洋兩岸（南美洲東岸與非洲西岸）的完美拼圖輪廓，正源自盤古大陸。'
    ],
    teachingQuestion: '科學家是透過哪些化石與地質證據，證明今日分隔兩洋的大陸曾拼在一起？',
    visual: {
      style: 'pangaea',
      oceanColor: '#0e4c78',
      oceanDeepColor: '#072a47',
      landColor: '#c28b52',
      lushColor: '#487a42',
      atmosphereColor: '#60a5fa',
      atmosphereIntensity: 0.70,
      cloudsOpacity: 0.28,
      cloudColor: '#f1f5f9',
      iceLatitude: 95,
      useModernLand: false
    },
    hotspots: [
      {
        name: '盤古內陸巨型沙漠',
        lat: 16,
        lon: 8,
        summary: '海洋水氣難以抵達超大陸腹地，形成極端乾旱高溫與劇烈季風氣候。'
      },
      {
        name: '古特提斯暖海',
        lat: 8,
        lon: 68,
        summary: '嵌在盤古大陸 C 字形開口中的熱帶海洋，孕育豐富珊瑚礁與菊石。'
      },
      {
        name: '西伯利亞超級火山區',
        lat: 56,
        lon: 62,
        summary: '持續數十萬年的玄武岩裂隙噴發釋放巨量溫室氣體，觸發二疊紀末大滅絕。'
      }
    ]
  },
  {
    id: 'jurassic-150',
    mya: 150,
    timeLabel: '1.5 億年前',
    shortMarker: '1.5億',
    eonId: 'phanerozoic',
    eonName: '顯生宙',
    title: '侏羅紀恐龍盛世',
    subtitle: '盤古大陸分裂、大西洋初張，蓊鬱的溫室地球迎來巨獸時代',
    summary: '盤古超大陸沿著大西洋裂谷斷裂為北方的勞亞大陸與南方的岡瓦納大陸。暖濕海風吹入內陸，極區幾乎沒有冰蓋，針葉林與蘇鐵覆蓋大地，腕龍、劍龍與始祖鳥在地球各處繁盛。',
    camera: { lat: 15, lon: 15 },
    metrics: {
      temp: '約 23°C（無極地冰蓋）',
      oxygen: '約 26%',
      dayLength: '約 23.3 小時',
      lifeStage: '巨型恐龍・翼龍・始祖鳥'
    },
    highlights: [
      '北美與非洲之間裂開狹長的新生北大西洋，特提斯海貫通赤道東西兩側。',
      '高濃度二氧化碳與溫暖洋流造就鬱鬱蔥蔥的全球森林，連南極洲都長滿茂密植被。',
      '鳥類祖先（如始祖鳥）開始展翅，開花植物即將在白堊紀改變整個陸地生態系。'
    ],
    teachingQuestion: '為什麼侏羅紀沒有南北極冰蓋，反而有利於恐龍等大型動物在全球分布？',
    visual: {
      style: 'jurassic',
      oceanColor: '#115e8c',
      oceanDeepColor: '#083657',
      landColor: '#3f7d42',
      aridColor: '#9c8b52',
      atmosphereColor: '#38bdf8',
      atmosphereIntensity: 0.72,
      cloudsOpacity: 0.34,
      cloudColor: '#ffffff',
      iceLatitude: 95,
      useModernLand: false
    },
    hotspots: [
      {
        name: '新生北大西洋裂谷',
        lat: 26,
        lon: -38,
        summary: '美洲與歐非板塊持續拉開，海底火山不斷湧出新海洋地殼，大西洋正式誕生。'
      },
      {
        name: '勞亞大陸森林與恐龍棲地',
        lat: 42,
        lon: -15,
        summary: '濕潤暖溫帶氣候滋養大片裸子植物與蕨類森林，供養體長超過 20 公尺的蜥腳類恐龍。'
      },
      {
        name: '岡瓦納南方綠洲',
        lat: -32,
        lon: 28,
        summary: '南美、非洲、印度與南極洲仍彼此相連，呈現生機勃勃的溫帶森林景觀。'
      }
    ]
  },
  {
    id: 'kpg-66',
    mya: 66,
    timeLabel: '6,600 萬年前',
    shortMarker: '6600萬',
    eonId: 'phanerozoic',
    eonName: '顯生宙',
    title: '小行星撞擊與恐龍時代終結',
    subtitle: '希克蘇魯伯撞擊改寫生命劇本，哺乳動物迎來崛起曙光',
    summary: '白堊紀末期，大陸輪廓已接近現代（印度板塊正加速北漂撞向亞洲）。一顆直徑約 10 公里的小行星以每秒 20 公里速度撞擊墨西哥猶加敦半島，拋入高空的塵埃遮蔽陽光多年，結束了 1.6 億年的非鳥類恐龍統治。',
    camera: { lat: 21, lon: -78 },
    metrics: {
      temp: '劇降後震盪（撞擊冬天）',
      oxygen: '約 23%',
      dayLength: '約 23.7 小時',
      lifeStage: '非鳥恐龍滅絕・鳥類與哺乳動物倖存'
    },
    highlights: [
      '撞擊瞬間釋放相當於數十億顆原子彈的能量，引發超級海嘯、全球野火與數年黑暗寒冬。',
      '全球地層中都留下一條富含稀有元素「銥」的 K-Pg 界線黏土層，成為鐵證。',
      '體型嬌小、善於躲藏與雜食的哺乳動物以及鳥類倖存下來，開啟新生代輻射演化。'
    ],
    teachingQuestion: '為什麼地質學家在世界各地的地層中發現高濃度「銥元素」，會將它視為小行星撞擊的鐵證？',
    visual: {
      style: 'kpg',
      oceanColor: '#0e476e',
      oceanDeepColor: '#072742',
      landColor: '#4c7544',
      impactLat: 21.4,
      impactLon: -89.5,
      atmosphereColor: '#e87942',
      atmosphereIntensity: 0.82,
      cloudsOpacity: 0.42,
      cloudColor: '#d6c3b4',
      iceLatitude: 86,
      useModernLand: true
    },
    hotspots: [
      {
        name: '希克蘇魯伯撞擊坑',
        lat: 21.4,
        lon: -89.5,
        summary: '直徑達 180 公里的巨型隕石坑，撞擊汽化富含硫的岩石並將大量塵埃與硫酸氣膠拋向平流層。'
      },
      {
        name: '印度德干暗色岩火山群',
        lat: 12,
        lon: 72,
        summary: '當時印度板塊正快速北漂，同時發生大規模火山噴發，對生態造成雙重壓力。'
      },
      {
        name: '哺乳動物避難生態區',
        lat: 44,
        lon: -105,
        summary: '小型洞穴哺乳類與鳥類仰賴種子與昆蟲撐過生態寒冬，隨後迅速演化出鯨魚、靈長類與人類祖先。'
      }
    ]
  },
  {
    id: 'today-0',
    mya: 0,
    timeLabel: '今天',
    shortMarker: '今天',
    eonId: 'phanerozoic',
    eonName: '顯生宙',
    title: '藍色家園：今日地球',
    subtitle: '七大洲與五大洋交織，板塊依然在腳下緩慢重塑未來地球',
    summary: '經過 45 億年的熔岩冷卻、板塊漂移、冰火考驗與生命演化，地球成為宇宙中已知唯一生機盎然的藍色星球。板塊至今仍以指甲生長般的速度移動，台灣本身就是菲律賓海板塊與歐亞板塊劇烈碰撞抬升的奇蹟。',
    camera: { lat: 23.5, lon: 121 },
    metrics: {
      temp: '約 15°C',
      oxygen: '21%',
      dayLength: '24 小時',
      lifeStage: '人類文明與 870 萬種現生生物'
    },
    highlights: [
      '印度板塊持續擠壓歐亞板塊，讓喜馬拉雅山每年仍以數毫米速度長高。',
      '台灣島誕生於約 500 萬年前的蓬萊造山運動，擁有高山、斷層與豐富地質地形。',
      '若把 45 億年壓縮成 24 小時，現代智人直到最後 4 秒鐘才登場，卻正深刻影響全球氣候。'
    ],
    teachingQuestion: '如果板塊持續以每年數公分的速度移動，兩億五千萬年後的地球大陸可能會變成什麼樣子？',
    visual: {
      style: 'modern',
      oceanColor: '#0c4a82',
      oceanDeepColor: '#06264d',
      landColor: '#3f834f',
      atmosphereColor: '#38bdf8',
      atmosphereIntensity: 0.78,
      cloudsOpacity: 0.36,
      cloudColor: '#ffffff',
      iceLatitude: 74,
      useModernLand: true
    },
    hotspots: [
      {
        name: '台灣蓬萊造山帶',
        lat: 23.7,
        lon: 121.0,
        summary: '歐亞板塊與菲律賓海板塊劇烈聚合處，不到五百萬年就推升出近四千公尺高的玉山群峰。'
      },
      {
        name: '喜馬拉雅碰撞造山帶',
        lat: 28.0,
        lon: 86.9,
        summary: '印度大陸撞入歐亞大陸形成的世界屋脊，至今仍伴隨頻繁地震與地殼抬升。'
      },
      {
        name: '大西洋中洋脊',
        lat: 15.0,
        lon: -45.0,
        summary: '海底岩漿持續湧出製造新海洋地殼，使美洲與歐非每年互相遠離約 2.5 公分。'
      },
      {
        name: '南極冰蓋氣候檔案',
        lat: -78.0,
        lon: 45.0,
        summary: '厚達數公里的冰芯封存數十萬年前的古氣泡，幫助科學家解讀地球氣候變遷史。'
      }
    ]
  }
];
