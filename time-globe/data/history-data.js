// 歷史改朝換代（「時光地球儀」）繁體中文教學資料集
// 座標格式：polygons 為 [經度 lon, 緯度 lat] 陣列；labelPos 與 capital 為 [緯度 lat, 經度 lon]

window.HISTORY_ERAS = [
  { id: 'ancient', name: '上古時代', range: '前 3000 – 前 500', color: '#f59e0b' },
  { id: 'classical', name: '古典時代', range: '前 500 – 西元 500', color: '#ef4444' },
  { id: 'medieval', name: '中世紀', range: '500 – 1500', color: '#a855f7' },
  { id: 'modern', name: '近現代', range: '1500 – 今日', color: '#38bdf8' }
];

window.HISTORY_EPOCHS = [
  {
    id: 'bce-2500',
    year: -2500,
    yearLabel: '前 2500 年',
    eraId: 'ancient',
    eraName: '上古時代',
    title: '大河古文明曙光',
    subtitle: '尼羅河、兩河流域、印度河與黃河流域率先邁入城市與文字時代',
    summary: '在距今約四千五百年前，人類沿著肥沃的大河沖積平原建立灌溉農業、城邦與早期國家，金字塔、楔形文字與青銅器陸續登場。',
    camera: { lat: 29, lon: 62 },
    highlights: [
      '埃及進入古王國時期，吉薩大金字塔群於此時期建成。',
      '兩河流域蘇美城邦發展出楔形文字、曆法與成文法雛形。',
      '黃河與長江流域的龍山文化、良渚文化展現精細玉器與城址規劃。'
    ],
    teachingQuestion: '為什麼四大古文明不約而同誕生在北緯 20° 至 40° 之間的大河流域？',
    polities: [
      {
        id: 'egypt-old',
        name: '古埃及王國',
        englishName: 'Old Kingdom of Egypt',
        color: '#f59e0b',
        labelPos: [26.5, 30.8],
        capital: { name: '孟菲斯', lat: 29.8, lon: 31.2 },
        duration: '前 2686 – 前 2181 年',
        keyFigures: '古夫、左塞爾、印和闐',
        summary: '法老被視為神在人間的化身，藉尼羅河定期氾濫帶來的肥沃黑土支撐龐大國家工程，興建吉薩金字塔與獅身人面像。',
        polygons: [
          [[25, 31.5], [34, 31.5], [35, 22], [29, 21.5], [25, 26]]
        ]
      },
      {
        id: 'sumer',
        name: '蘇美城邦',
        englishName: 'Sumerian City-States',
        color: '#f97316',
        labelPos: [32.5, 45.2],
        capital: { name: '烏魯克／烏爾', lat: 31.3, lon: 45.6 },
        duration: '前 3500 – 前 2334 年',
        keyFigures: '吉爾伽美什（傳說）',
        summary: '位於底格里斯河與幼發拉底河下游，由烏爾、烏魯克等城邦組成，發明楔形文字、輪子與六十進位制。',
        polygons: [
          [[38, 37], [48, 36], [50, 29.5], [44, 29], [39, 32]]
        ]
      },
      {
        id: 'indus',
        name: '印度河谷文明',
        englishName: 'Indus Valley Civilization',
        color: '#10b981',
        labelPos: [27.5, 69.5],
        capital: { name: '摩亨佐-達羅', lat: 27.3, lon: 68.1 },
        duration: '前 2600 – 前 1900 年',
        keyFigures: '以高度規劃的都市自治著稱',
        summary: '以哈拉帕與摩亨佐-達羅為代表，擁有棋盤式街道、磚造下水道系統與標準化度量衡，並與兩河流域進行海上貿易。',
        polygons: [
          [[64, 32], [75, 33], [77, 23], [67, 22], [63, 27]]
        ]
      },
      {
        id: 'longshan',
        name: '黃河龍山文化',
        englishName: 'Longshan & Liangzhu Cultures',
        color: '#ef4444',
        labelPos: [35.2, 113.5],
        capital: { name: '陶寺遺址', lat: 35.9, lon: 111.5 },
        duration: '前 3000 – 前 1900 年',
        keyFigures: '早期邦國與禮制萌芽',
        summary: '黑陶技術高超、城垣林立，山西陶寺遺址發現古觀象台與朱書文字，象徵中華文明邁向夏商王朝前夜。',
        polygons: [
          [[106, 39], [122, 39], [123, 29], [110, 29], [105, 34]]
        ]
      },
      {
        id: 'minoan',
        name: '米諾斯文明',
        englishName: 'Minoan Civilization',
        color: '#38bdf8',
        labelPos: [35.5, 25.0],
        capital: { name: '克諾索斯', lat: 35.3, lon: 25.2 },
        duration: '前 2700 – 前 1450 年',
        keyFigures: '克里特航海貿易文明',
        summary: '歐洲最早的青銅時代文明，以克里特島為核心，建立繁榮的地中海貿易網絡與宏偉的米諾斯迷宮宮殿。',
        polygons: [
          [[22, 37.5], [27.5, 37.5], [27.5, 34.5], [22, 34.5]]
        ]
      }
    ]
  },
  {
    id: 'bce-550',
    year: -550,
    yearLabel: '前 550 年',
    eraId: 'ancient',
    eraName: '上古時代',
    title: '軸心時代與諸侯爭霸',
    subtitle: '東周春秋列國並立、波斯帝國崛起，孔子、釋迦牟尼與希臘哲人同處一個時代',
    summary: '西元前六世紀被稱為人類思想的「軸心時代」。東亞正值春秋爭霸，西亞由居魯士大帝建立橫跨多民族的波斯帝國，地中海則見證希臘城邦的黃金黎明。',
    camera: { lat: 32, lon: 78 },
    highlights: [
      '東周王室衰微，齊、晉、楚、秦、吳、越諸侯爭霸，百家思想開始萌芽。',
      '波斯阿契美尼德王朝迅速併吞米底亞、呂底亞與新巴比倫，建立第一個跨洲帝國。',
      '希臘城邦（雅典、斯巴達）與迦太基在地中海展開商業與殖民擴張。'
    ],
    teachingQuestion: '軸心時代的儒家、佛教與希臘哲學，在面對社會動盪時各自提出了什麼解方？',
    polities: [
      {
        id: 'zhou-chunqiu',
        name: '東周（周・晉・楚・秦）',
        englishName: 'Eastern Zhou (Spring & Autumn)',
        color: '#ef4444',
        labelPos: [33.5, 112.5],
        capital: { name: '洛邑', lat: 34.6, lon: 112.4 },
        duration: '前 770 – 前 476 年',
        keyFigures: '孔子、老子、齊桓公、晉文公',
        summary: '名義上共尊周天子，實則諸侯各自為政。鐵器與牛耕開始推廣，士階層興起，開啟中國歷史最燦爛的思想黃金期。',
        polygons: [
          [[104, 40], [122, 40], [123, 28], [107, 27], [103, 33]]
        ]
      },
      {
        id: 'persia-achaemenid',
        name: '波斯帝國',
        englishName: 'Achaemenid Persian Empire',
        color: '#a855f7',
        labelPos: [32.0, 52.0],
        capital: { name: '帕薩爾加德／波斯波利斯', lat: 29.9, lon: 52.9 },
        duration: '前 550 – 前 330 年',
        keyFigures: '居魯士大帝、大流士一世',
        summary: '由居魯士大帝建立，以行省總督制、御道驛站與寬容宗教政策統治橫跨西亞、中亞與小亞細亞的廣袤領土。',
        polygons: [
          [[27, 41], [67, 42], [70, 26], [53, 24], [36, 30], [27, 36]]
        ]
      },
      {
        id: 'egypt-saite',
        name: '埃及（第 26 王朝）',
        englishName: 'Saite Egypt',
        color: '#f59e0b',
        labelPos: [26.8, 30.5],
        capital: { name: '塞易斯', lat: 30.9, lon: 30.7 },
        duration: '前 664 – 前 525 年',
        keyFigures: '阿摩西斯二世',
        summary: '埃及獨立統治的最後輝煌時期，推動文化復興並與希臘商人合作，但不久後即於前 525 年被波斯併吞。',
        polygons: [
          [[24, 31.8], [35, 31.5], [35, 22], [25, 22]]
        ]
      },
      {
        id: 'greece-polis',
        name: '希臘城邦',
        englishName: 'Greek City-States',
        color: '#38bdf8',
        labelPos: [38.2, 23.2],
        capital: { name: '雅典／斯巴達', lat: 37.9, lon: 23.7 },
        duration: '前 800 – 前 338 年',
        keyFigures: '梭倫、泰利斯、畢達哥拉斯',
        summary: '由數百個獨立城邦組成，雅典正走向民主政治改革，斯巴達以軍事體制聞名，殖民地遍布愛琴海與南義大利。',
        polygons: [
          [[14, 41], [27, 41.5], [27, 35], [14, 36.5]]
        ]
      },
      {
        id: 'magadha',
        name: '摩揭陀（印度十六大國）',
        englishName: 'Magadha & Mahajanapadas',
        color: '#10b981',
        labelPos: [25.0, 82.0],
        capital: { name: '王舍城', lat: 25.0, lon: 85.4 },
        duration: '前 600 – 前 321 年',
        keyFigures: '釋迦牟尼、摩訶毗羅',
        summary: '恆河流域的強國核心，農業與鐵礦豐富，正是佛教與耆那教誕生並傳播的文化搖籃。',
        polygons: [
          [[71, 31], [89, 28], [88, 20], [74, 19], [70, 25]]
        ]
      },
      {
        id: 'carthage-early',
        name: '迦太基',
        englishName: 'Carthaginian Maritime Power',
        color: '#eab308',
        labelPos: [36.5, 9.5],
        capital: { name: '迦太基', lat: 36.8, lon: 10.3 },
        duration: '前 814 – 前 146 年',
        keyFigures: '腓尼基航海家後裔',
        summary: '由腓尼基人建立於北非突尼斯，掌控西地中海貿易航線、西西里西部與伊比利半島沿岸港口。',
        polygons: [
          [[-6, 37.5], [14, 37.5], [13, 32], [-6, 33]]
        ]
      }
    ]
  },
  {
    id: 'bce-220',
    year: -220,
    yearLabel: '前 220 年',
    eraId: 'classical',
    eraName: '古典時代',
    title: '大一統帝國興起',
    subtitle: '秦始皇統一天下、孔雀王朝雄踞南亞、羅馬與迦太基激戰地中海',
    summary: '歐亞大陸各地從分散的城邦與列國邁向高度中央集權的大帝國。郡縣制、萬里長城、羅馬大道與希臘化文化正在重塑人類政治版圖。',
    camera: { lat: 34, lon: 82 },
    highlights: [
      '秦始皇前 221 年完成統一，實施郡縣制並統一文字、貨幣與度量衡，北築長城抵禦匈奴。',
      '羅馬共和國在布匿戰爭中與漢尼拔激戰，逐步奠定地中海霸權。',
      '亞歷山大帝國分裂後的塞琉古與托勒密王國將希臘文化深植西亞與埃及。'
    ],
    teachingQuestion: '秦帝國與羅馬共和國在整合龐大領土時，分別採用了哪些制度設計？',
    polities: [
      {
        id: 'qin',
        name: '秦帝國',
        englishName: 'Qin Dynasty',
        color: '#ef4444',
        labelPos: [33.5, 111.0],
        capital: { name: '咸陽', lat: 34.3, lon: 108.7 },
        duration: '前 221 – 前 206 年',
        keyFigures: '秦始皇嬴政、李斯、蒙恬',
        summary: '中國第一個大一統專制帝國，廢分封行郡縣、書同文車同軌，修築馳道、靈渠與長城，影響後世兩千年制度格局。',
        polygons: [
          [[102, 41], [123, 41], [122, 21.5], [105, 21.5], [101, 32]]
        ]
      },
      {
        id: 'xiongnu',
        name: '匈奴聯盟',
        englishName: 'Xiongnu Confederacy',
        color: '#f97316',
        labelPos: [46.5, 102.0],
        capital: { name: '龍城', lat: 47.0, lon: 102.5 },
        duration: '前 209 – 西元 93 年',
        keyFigures: '頭曼單于、冒頓單于',
        summary: '亞洲內陸第一個強大的游牧帝國聯盟，控制蒙古高原與河西走廊，深刻牽動歐亞草原與農耕帝國的互動。',
        polygons: [
          [[82, 51], [122, 50], [120, 41.5], [84, 42]]
        ]
      },
      {
        id: 'maurya',
        name: '孔雀帝國',
        englishName: 'Maurya Empire',
        color: '#10b981',
        labelPos: [23.0, 79.0],
        capital: { name: '華氏城', lat: 25.6, lon: 85.1 },
        duration: '前 322 – 前 185 年',
        keyFigures: '旃陀羅笈多、阿育王',
        summary: '首次統一幾乎整個印度次大陸，阿育王皈依佛教後派使團向斯里蘭卡、東南亞與西亞弘法，使佛教走向世界。',
        polygons: [
          [[66, 35], [90, 28], [86, 11], [73, 11], [66, 25]]
        ]
      },
      {
        id: 'seleucid',
        name: '塞琉古帝國',
        englishName: 'Seleucid Empire',
        color: '#a855f7',
        labelPos: [34.0, 48.0],
        capital: { name: '安提阿／塞琉西亞', lat: 36.2, lon: 36.1 },
        duration: '前 312 – 前 63 年',
        keyFigures: '塞琉古一世、安條克三世',
        summary: '亞歷山大帝國最大的繼業者王國，連結地中海與中亞絲路前段，融合希臘藝術與美索不達米亞、波斯傳統。',
        polygons: [
          [[27, 41], [65, 40], [64, 26], [36, 31], [27, 36]]
        ]
      },
      {
        id: 'ptolemaic',
        name: '托勒密埃及',
        englishName: 'Ptolemaic Kingdom',
        color: '#f59e0b',
        labelPos: [27.0, 30.5],
        capital: { name: '亞歷山卓', lat: 31.2, lon: 29.9 },
        duration: '前 305 – 前 30 年',
        keyFigures: '托勒密一世、歐幾里得、阿基米德（往來學者）',
        summary: '以亞歷山卓大圖書館與燈塔聞名於世，成為希臘化時代最高科學與學術中心，亦孕育幾何學與天文測量突破。',
        polygons: [
          [[20, 32.5], [36, 33], [35, 22], [23, 22]]
        ]
      },
      {
        id: 'rome-republic',
        name: '羅馬共和國',
        englishName: 'Roman Republic',
        color: '#dc2626',
        labelPos: [42.0, 13.0],
        capital: { name: '羅馬', lat: 41.9, lon: 12.5 },
        duration: '前 509 – 前 27 年',
        keyFigures: '西庇阿、費邊',
        summary: '已統一義大利半島並掌控西西里、薩丁尼亞，正與迦太基名將漢尼拔展開攸關地中海命運的第二次布匿戰爭。',
        polygons: [
          [[7, 46], [19, 45], [18, 37], [8, 38]]
        ]
      }
    ]
  },
  {
    id: 'ce-117',
    year: 117,
    yearLabel: '西元 117 年',
    eraId: 'classical',
    eraName: '古典時代',
    title: '絲路雙雄：東漢與羅馬',
    subtitle: '四大帝國並立歐亞大陸，陸上與海上絲綢之路串聯東西文明',
    summary: '西元二世紀初，東漢、貴霜、安息（帕提亞）與極盛期的羅馬帝國橫貫整個歐亞大陸，絲綢、玻璃、香料與佛教透過絲路頻繁交流。',
    camera: { lat: 35, lon: 62 },
    highlights: [
      '羅馬帝國在圖拉真統治下版圖達歷史極盛，地中海成為「羅馬的內海」。',
      '東漢蔡倫改進造紙術，班超經營西域，張衡研製候風地動儀。',
      '貴霜帝國位於絲路十字路口，催生融合希臘雕刻風格的犍陀羅佛教藝術。'
    ],
    teachingQuestion: '絲綢之路除了商品貿易之外，對宗教、技術與疾病傳播產生了什麼影響？',
    polities: [
      {
        id: 'eastern-han',
        name: '東漢帝國',
        englishName: 'Eastern Han Dynasty',
        color: '#ef4444',
        labelPos: [34.0, 108.0],
        capital: { name: '洛陽', lat: 34.6, lon: 112.4 },
        duration: '西元 25 – 220 年',
        keyFigures: '漢光武帝、班超、蔡倫、張衡',
        summary: '控制中原與西域都護府，造紙術改良大幅降低知識傳播門檻，成為影響東亞文化圈深遠的典範王朝。',
        polygons: [
          [[76, 43], [126, 42], [123, 18], [100, 21], [95, 34], [76, 37]]
        ]
      },
      {
        id: 'roman-empire',
        name: '羅馬帝國（極盛）',
        englishName: 'Roman Empire at Peak',
        color: '#dc2626',
        labelPos: [41.5, 16.0],
        capital: { name: '羅馬', lat: 41.9, lon: 12.5 },
        duration: '前 27 – 西元 476 年（西羅馬）',
        keyFigures: '圖拉真、哈德良、奧古斯都',
        summary: '領土西起不列顛與伊比利、東抵兩河流域、北達萊茵與多瑙河、南括北非沿岸，羅馬法與工程建築影響西方至今。',
        polygons: [
          [[-10, 44], [-5, 55], [10, 52], [29, 46], [46, 38], [45, 30], [34, 24], [-9, 31]]
        ]
      },
      {
        id: 'parthia',
        name: '安息帝國（帕提亞）',
        englishName: 'Parthian Empire',
        color: '#a855f7',
        labelPos: [33.5, 53.5],
        capital: { name: '泰西封', lat: 33.1, lon: 44.6 },
        duration: '前 247 – 西元 224 年',
        keyFigures: '米特里達梯一世',
        summary: '掌控西亞絲路樞紐，長期與羅馬抗衡並擔任漢朝與羅馬間的中轉貿易商，中國史書稱之為「安息」。',
        polygons: [
          [[45, 39], [64, 40], [63, 25], [47, 29]]
        ]
      },
      {
        id: 'kushan',
        name: '貴霜帝國',
        englishName: 'Kushan Empire',
        color: '#10b981',
        labelPos: [31.5, 72.0],
        capital: { name: '富樓沙（白沙瓦）', lat: 34.0, lon: 71.5 },
        duration: '西元 30 – 375 年',
        keyFigures: '迦膩色伽一世',
        summary: '大月氏後裔所建，橫跨中亞與北印度，大力護持大乘佛教並推動佛教沿絲路傳入中國。',
        polygons: [
          [[63, 41], [83, 30], [80, 22], [65, 25]]
        ]
      },
      {
        id: 'teotihuacan',
        name: '特奧蒂瓦坎',
        englishName: 'Teotihuacan',
        color: '#f59e0b',
        labelPos: [19.7, -98.8],
        capital: { name: '特奧蒂瓦坎', lat: 19.7, lon: -98.8 },
        duration: '前 100 – 西元 550 年',
        keyFigures: '太陽金字塔與月亮金字塔建築者',
        summary: '美洲古典時期規模最大的都會文明之一，人口突破十萬，文化與貿易影響深及馬雅低地。',
        polygons: [
          [[-103, 22], [-94, 21], [-94, 16], [-102, 17]]
        ]
      }
    ]
  },
  {
    id: 'ce-750',
    year: 750,
    yearLabel: '西元 750 年',
    eraId: 'medieval',
    eraName: '中世紀',
    title: '盛唐氣象與伊斯蘭黃金時代',
    subtitle: '長安與巴格達輝映歐亞，東亞文化圈與阿拉伯科學迎來高峰',
    summary: '八世紀中葉是歐亞文化交流最絢爛的時期之一。大唐長安為百萬人口國際都會，阿拔斯帝國興起開啟伊斯蘭科學黃金時代，造紙術隨怛羅斯戰役西傳。',
    camera: { lat: 33, lon: 76 },
    highlights: [
      '大唐開放包容，遣唐使將律令、文字、建築與茶道傳播至奈良日本與新羅。',
      '阿拔斯哈里發國取代倭馬亞，隨後建都巴格達設立「智慧宮」，保存並創新天文、數學與醫學。',
      '吐蕃帝國雄踞青藏高原，與唐朝、阿拔斯在絲路西段形成三強鼎立。'
    ],
    teachingQuestion: '唐朝長安與阿拔斯巴格達為何都能成為當時世界的學術與貿易樞紐？',
    polities: [
      {
        id: 'tang',
        name: '大唐帝國',
        englishName: 'Tang Dynasty',
        color: '#ef4444',
        labelPos: [34.5, 108.5],
        capital: { name: '長安', lat: 34.3, lon: 108.9 },
        duration: '618 – 907 年',
        keyFigures: '唐太宗、武則天、唐玄宗、李白、杜甫',
        summary: '詩歌藝術、科舉制度與國際貿易均達高峰，西域設安西四鎮，是古代中國最具世界主義色彩的盛世。',
        polygons: [
          [[74, 44], [126, 43], [122, 18], [102, 20], [99, 36], [74, 39]]
        ]
      },
      {
        id: 'tibet-tubo',
        name: '吐蕃帝國',
        englishName: 'Tibetan Empire',
        color: '#f97316',
        labelPos: [31.5, 89.0],
        capital: { name: '邏些（拉薩）', lat: 29.6, lon: 91.1 },
        duration: '618 – 842 年',
        keyFigures: '松贊干布、文成公主、赤松德贊',
        summary: '統一青藏高原並創制藏文，融合印度與漢地文化，勢力一度深入河西走廊與西域。',
        polygons: [
          [[77, 37], [102, 36], [100, 27], [79, 28]]
        ]
      },
      {
        id: 'abbasid',
        name: '阿拔斯哈里發國',
        englishName: 'Abbasid Caliphate',
        color: '#10b981',
        labelPos: [31.0, 44.0],
        capital: { name: '巴格達（762年建）', lat: 33.3, lon: 44.4 },
        duration: '750 – 1258 年',
        keyFigures: '哈倫・拉希德、花拉子密',
        summary: '領土西起北非伊比利（後倭馬亞獨立）、東抵中亞與印度河，推動「百年翻譯運動」，代數（Algebra）一詞即源自此時期。',
        polygons: [
          [[-9, 37], [12, 36], [35, 36], [69, 41], [70, 25], [56, 16], [36, 14], [32, 24], [-9, 28]]
        ]
      },
      {
        id: 'byzantine',
        name: '拜占庭帝國',
        englishName: 'Byzantine Empire',
        color: '#a855f7',
        labelPos: [39.5, 30.0],
        capital: { name: '君士坦丁堡', lat: 41.0, lon: 28.9 },
        duration: '395 – 1453 年',
        keyFigures: '君士坦丁五世、查士丁尼（前期）',
        summary: '延續羅馬帝國正統與希臘文化，憑藉堅固城牆與希臘火守衛歐亞門戶，維繫東正教世界的核心。',
        polygons: [
          [[15, 42], [40, 42], [38, 36], [20, 35]]
        ]
      },
      {
        id: 'franks',
        name: '法蘭克王國',
        englishName: 'Frankish Kingdom',
        color: '#3b82f6',
        labelPos: [48.0, 5.0],
        capital: { name: '亞琛（查理曼時期）', lat: 50.8, lon: 6.1 },
        duration: '481 – 843 年',
        keyFigures: '矮子丕平、查理曼大帝',
        summary: '西歐中世紀最強大的日耳曼王國，加洛林王朝即將興起並奠定日後法、德、義三國的歷史基礎。',
        polygons: [
          [[-4, 51], [13, 53], [14, 44], [-2, 43]]
        ]
      },
      {
        id: 'nara-japan',
        name: '奈良日本',
        englishName: 'Nara Japan',
        color: '#ec4899',
        labelPos: [35.5, 136.5],
        capital: { name: '平城京（奈良）', lat: 34.7, lon: 135.8 },
        duration: '710 – 794 年',
        keyFigures: '聖武天皇、阿倍仲麻呂',
        summary: '仿照長安興建平城京，建立律令國家體制，鑄造東大寺大佛，形成兼容唐風與本土神道的華麗文化。',
        polygons: [
          [[129, 31], [142, 41], [141, 33], [130, 30]]
        ]
      },
      {
        id: 'srivijaya',
        name: '室利佛逝',
        englishName: 'Srivijaya Maritime Empire',
        color: '#14b8a6',
        labelPos: [-1.5, 103.5],
        capital: { name: '巨港', lat: -2.9, lon: 104.7 },
        duration: '650 – 1377 年',
        keyFigures: '海上絲路佛教中心',
        summary: '掌控麻六甲海峽的強大海洋王國，是中國、印度與阿拉伯商船往來的關鍵中繼站與佛學重鎮。',
        polygons: [
          [[95, 7], [110, 5], [114, -8], [100, -6]]
        ]
      }
    ]
  },
  {
    id: 'ce-1279',
    year: 1279,
    yearLabel: '西元 1279 年',
    eraId: 'medieval',
    eraName: '中世紀',
    title: '橫跨歐亞：蒙古大帝國',
    subtitle: '人類歷史上最大的連續陸地帝國，打通東西方陸海大通道',
    summary: '1279 年忽必烈建立的元朝統一中國，與欽察、察合台、伊兒四大汗國構成史無前例的「蒙古和平（Pax Mongolica）」，馬可波羅、火藥與活字印刷加速流通。',
    camera: { lat: 41, lon: 84 },
    highlights: [
      '四大汗國與元朝聯手覆蓋從朝鮮半島、中國、中亞、波斯到東歐的廣大版圖。',
      '發達的驛站系統（站赤）保障商旅安全，馬可波羅遊記激起歐洲對東方的無限憧憬。',
      '埃及馬木路克王朝成功阻擋蒙古西進，德里蘇丹國與西非馬利帝國同期繁盛。'
    ],
    teachingQuestion: '蒙古帝國雖然帶來戰火，為什麼歷史學家卻稱它開啟了第一次「歐亞全球化」？',
    polities: [
      {
        id: 'yuan',
        name: '元朝（大蒙古國）',
        englishName: 'Yuan Dynasty',
        color: '#ef4444',
        labelPos: [38.0, 108.0],
        capital: { name: '大都（北京）', lat: 39.9, lon: 116.4 },
        duration: '1271 – 1368 年',
        keyFigures: '忽必烈、郭守敬、馬可波羅（訪客）',
        summary: '首創行省制度，全面推行紙幣（寶鈔），並透過泉州港與大運河連結世界海洋與內陸貿易。',
        polygons: [
          [[80, 54], [136, 54], [129, 34], [122, 18], [97, 21], [82, 34]]
        ]
      },
      {
        id: 'golden-horde',
        name: '欽察汗國（金帳）',
        englishName: 'Golden Horde',
        color: '#f59e0b',
        labelPos: [50.0, 48.0],
        capital: { name: '薩萊', lat: 47.2, lon: 47.4 },
        duration: '1242 – 1502 年',
        keyFigures: '拔都、別兒哥',
        summary: '統治東歐大草原與羅斯諸公國，掌控伏爾加河與黑海貿易線，深遠塑造莫斯科公國與俄羅斯的政治結構。',
        polygons: [
          [[28, 59], [72, 60], [72, 45], [32, 44]]
        ]
      },
      {
        id: 'chagatai',
        name: '察合台汗國',
        englishName: 'Chagatai Khanate',
        color: '#f97316',
        labelPos: [42.0, 74.0],
        capital: { name: '阿力麻里', lat: 44.2, lon: 80.5 },
        duration: '1225 – 1680s',
        keyFigures: '察合台、海都',
        summary: '位居中亞河中地區與天山南北，是絲路心臟地帶，後來演變出帖木兒帝國與蒙兀兒王朝的歷史淵源。',
        polygons: [
          [[60, 46], [86, 46], [82, 35], [61, 36]]
        ]
      },
      {
        id: 'ilkhanate',
        name: '伊兒汗國',
        englishName: 'Ilkhanate',
        color: '#a855f7',
        labelPos: [34.5, 51.0],
        capital: { name: '大不里士', lat: 38.1, lon: 46.3 },
        duration: '1256 – 1335 年',
        keyFigures: '旭烈兀、合贊汗',
        summary: '統治波斯、兩河與安納托利亞東部，大力贊助波斯細密畫、天文台與史書《史集》編纂。',
        polygons: [
          [[36, 42], [65, 40], [63, 25], [40, 29]]
        ]
      },
      {
        id: 'mamluk',
        name: '馬木路克蘇丹國',
        englishName: 'Mamluk Sultanate',
        color: '#10b981',
        labelPos: [28.0, 32.0],
        capital: { name: '開羅', lat: 30.0, lon: 31.2 },
        duration: '1250 – 1517 年',
        keyFigures: '拜巴爾一世',
        summary: '於阿音札魯特戰役擊退蒙古大軍，守護開羅、大馬士革與麥加聖城，掌控紅海香料貿易。',
        polygons: [
          [[24, 32], [40, 37], [42, 20], [32, 18], [24, 22]]
        ]
      },
      {
        id: 'hre-europe',
        name: '神聖羅馬帝國與西歐王國',
        englishName: 'Holy Roman Empire & Western Europe',
        color: '#3b82f6',
        labelPos: [48.5, 10.5],
        capital: { name: '巴黎／法蘭克福', lat: 50.1, lon: 8.7 },
        duration: '962 – 1806 年',
        keyFigures: '法王腓力、義大利城邦銀行家',
        summary: '哥德式大教堂林立、大學（巴黎、波隆那、牛津）蓬勃興起，威尼斯與熱那亞商船活絡地中海貿易。',
        polygons: [
          [[-9, 44], [2, 58], [22, 55], [22, 42], [12, 38], [-9, 36]]
        ]
      },
      {
        id: 'delhi-sultanate',
        name: '德里蘇丹國',
        englishName: 'Delhi Sultanate',
        color: '#14b8a6',
        labelPos: [25.5, 78.5],
        capital: { name: '德里', lat: 28.6, lon: 77.2 },
        duration: '1206 – 1526 年',
        keyFigures: '巴勒班、阿拉丁・卡爾吉',
        summary: '統治北印度並多次抵禦察合台蒙古軍南下，促進印度與伊斯蘭建築、音樂與語言文化的交融。',
        polygons: [
          [[67, 33], [91, 27], [86, 19], [68, 21]]
        ]
      },
      {
        id: 'mali',
        name: '馬利帝國',
        englishName: 'Mali Empire',
        color: '#eab308',
        labelPos: [14.0, -6.0],
        capital: { name: '尼亞尼／廷巴克圖', lat: 16.8, lon: -3.0 },
        duration: '1235 – 1670 年',
        keyFigures: '松迪亞塔、曼薩・穆薩',
        summary: '掌控撒哈拉黃金與食鹽貿易，廷巴克圖成為非洲最負盛名的伊斯蘭學術與手稿中心。',
        polygons: [
          [[-17, 18], [5, 20], [5, 9], [-16, 10]]
        ]
      }
    ]
  },
  {
    id: 'ce-1520',
    year: 1520,
    yearLabel: '西元 1520 年',
    eraId: 'modern',
    eraName: '近現代',
    title: '大航海與火藥帝國',
    subtitle: '麥哲倫艦隊環球航行，哥倫布大交換首次連結舊大陸與美洲',
    summary: '十六世紀初是世界史的分水嶺。歐洲航海家繞過非洲並橫渡大西洋與太平洋，美洲白銀、番薯與玉米改寫全球經濟；歐亞大陸則由大明、鄂圖曼與波斯等強大帝國主導。',
    camera: { lat: 26, lon: 22 },
    highlights: [
      '麥哲倫船隊（1519–1522）完成人類首次環球航行，實證地球是圓的。',
      '哥倫布大交換將馬鈴薯、玉米、番茄帶往歐亞，大幅改變世界人口結構。',
      '鄂圖曼蘇萊曼大帝即位，大明商品經白銀貿易暢銷全球，印加與阿茲特克面臨歐洲衝擊。'
    ],
    teachingQuestion: '「哥倫布大交換」如何改變了今日台灣與世界各地的餐桌飲食？',
    polities: [
      {
        id: 'ming',
        name: '大明帝國',
        englishName: 'Ming Dynasty',
        color: '#ef4444',
        labelPos: [32.5, 112.0],
        capital: { name: '北京', lat: 39.9, lon: 116.4 },
        duration: '1368 – 1644 年',
        keyFigures: '鄭和（前期）、王陽明、徐光啟',
        summary: '絲綢、瓷器與茶葉為全球市場爭相搶購，美洲與日本白銀大量流入中國，帶動江南市鎮商品經濟繁榮。',
        polygons: [
          [[97, 42], [126, 43], [122, 18], [100, 21], [96, 35]]
        ]
      },
      {
        id: 'ottoman-1520',
        name: '鄂圖曼帝國',
        englishName: 'Ottoman Empire',
        color: '#10b981',
        labelPos: [38.0, 32.0],
        capital: { name: '君士坦丁堡（伊斯坦堡）', lat: 41.0, lon: 28.9 },
        duration: '1299 – 1922 年',
        keyFigures: '蘇萊曼大帝、建築師錫南',
        summary: '剛併吞埃及馬木路克並掌控紅海與東地中海，邁向軍事、法律與建築藝術的黃金巔峰。',
        polygons: [
          [[16, 45], [44, 42], [42, 22], [25, 22], [16, 36]]
        ]
      },
      {
        id: 'spain-empire',
        name: '西班牙帝國',
        englishName: 'Spanish Empire',
        color: '#f59e0b',
        labelPos: [39.5, -4.0],
        capital: { name: '馬德里／托雷多', lat: 40.4, lon: -3.7 },
        duration: '1492 – 1898 年',
        keyFigures: '查理五世、麥哲倫',
        summary: '結合哈布斯堡王朝與美洲新大陸，建立第一個「日不落」跨洋帝國，深刻影響拉丁美洲與菲律賓。',
        polygons: [
          [[-10, 44], [5, 44], [5, 36], [-10, 36]],
          [[-105, 25], [-70, 24], [-68, 10], [-102, 14]]
        ]
      },
      {
        id: 'portugal-empire',
        name: '葡萄牙海上帝國',
        englishName: 'Portuguese Empire',
        color: '#38bdf8',
        labelPos: [-12.0, -44.0],
        capital: { name: '里斯本', lat: 38.7, lon: -9.1 },
        duration: '1415 – 1999 年',
        keyFigures: '達伽馬、卡布拉爾',
        summary: '開闢繞行好望角直通印度的航線，並在巴西、果阿、麻六甲建立據點，亦曾稱台灣為「Ilha Formosa（福爾摩沙）」。',
        polygons: [
          [[-52, 0], [-34, -5], [-40, -24], [-52, -20]]
        ]
      },
      {
        id: 'inca',
        name: '印加帝國',
        englishName: 'Inca Empire',
        color: '#eab308',
        labelPos: [-13.5, -72.0],
        capital: { name: '庫斯科', lat: -13.5, lon: -71.9 },
        duration: '1438 – 1533 年',
        keyFigures: '帕查庫特克、瓦伊納・卡帕克',
        summary: '沿安地斯山脈綿延四千公里，以精巧梯田、石造公路網與結繩記事（奇普）治理高山帝國，馬丘比丘為其代表。',
        polygons: [
          [[-81, 2], [-66, -15], [-70, -35], [-76, -34], [-81, -6]]
        ]
      },
      {
        id: 'safavid',
        name: '薩非波斯',
        englishName: 'Safavid Persia',
        color: '#a855f7',
        labelPos: [32.5, 53.5],
        capital: { name: '大不里士／伊斯法罕', lat: 32.6, lon: 51.7 },
        duration: '1501 – 1736 年',
        keyFigures: '伊斯瑪儀一世、阿拔斯大帝',
        summary: '重建波斯統一帝國並確立什葉派伊斯蘭教為國教，波斯地毯與伊斯法罕清真寺建築舉世聞名。',
        polygons: [
          [[44, 41], [66, 39], [64, 25], [47, 29]]
        ]
      },
      {
        id: 'muscovy',
        name: '莫斯科大公國',
        englishName: 'Grand Duchy of Moscow',
        color: '#22c55e',
        labelPos: [57.0, 42.0],
        capital: { name: '莫斯科', lat: 55.8, lon: 37.6 },
        duration: '1283 – 1547 年',
        keyFigures: '伊凡三世（大帝）',
        summary: '擺脫蒙古金帳控制並統一羅斯諸地，正準備向烏拉山以東的西伯利亞展開長達數百年的擴張。',
        polygons: [
          [[29, 66], [62, 67], [60, 52], [30, 52]]
        ]
      }
    ]
  },
  {
    id: 'ce-1790',
    year: 1790,
    yearLabel: '西元 1790 年',
    eraId: 'modern',
    eraName: '近現代',
    title: '乾隆盛世與啟蒙革命',
    subtitle: '清帝國疆域奠定現代中國輪廓，歐美迎來工業革命與民主憲政浪潮',
    summary: '十八世紀末，東亞的清帝國與江戶日本維持高度繁榮與穩定；同一時刻，英國蒸汽機點燃工業革命，美國建國與法國大革命徹底改寫現代政治價值。',
    camera: { lat: 34, lon: 88 },
    highlights: [
      '清帝國乾隆末年領土納入新疆、西藏、蒙古與台灣，人口突破三億。',
      '1789 年法國大革命發表《人權宣言》，美國於同年正式由華盛頓就任首任總統。',
      '英國率先展開工業革命，並拓展印度與澳洲殖民地，全球實力天平開始傾斜。'
    ],
    teachingQuestion: '1790 年代清朝經濟總量仍居世界前列，為何五十年後會在工業化浪潮中陷入被動？',
    polities: [
      {
        id: 'qing-1790',
        name: '大清帝國',
        englishName: 'Qing Dynasty',
        color: '#f59e0b',
        labelPos: [36.0, 105.0],
        capital: { name: '北京', lat: 39.9, lon: 116.4 },
        duration: '1644 – 1912 年',
        keyFigures: '康熙、雍正、乾隆',
        summary: '康乾盛世版圖極盛，北抵外興安嶺、西至蔥嶺、東含台灣與庫頁島，奠定現代東亞多民族疆域格局。',
        polygons: [
          [[73, 49], [140, 55], [129, 39], [123, 21], [98, 21], [78, 30]]
        ]
      },
      {
        id: 'russia-1790',
        name: '俄羅斯帝國',
        englishName: 'Russian Empire',
        color: '#22c55e',
        labelPos: [60.0, 88.0],
        capital: { name: '聖彼得堡', lat: 59.9, lon: 30.3 },
        duration: '1721 – 1917 年',
        keyFigures: '彼得大帝、凱薩琳大帝',
        summary: '橫跨歐亞與阿拉斯加的超級陸權帝國，凱薩琳大帝推行歐化改革並取得黑海出海口。',
        polygons: [
          [[24, 70], [175, 68], [160, 54], [72, 50], [26, 46]]
        ]
      },
      {
        id: 'britain-1790',
        name: '大英帝國',
        englishName: 'British Empire',
        color: '#ef4444',
        labelPos: [53.5, -2.0],
        capital: { name: '倫敦', lat: 51.5, lon: -0.1 },
        duration: '1707 – 20世紀中葉',
        keyFigures: '瓦特、亞當・斯密',
        summary: '雖剛失去北美十三州，卻憑藉工業革命、海軍霸權與東印度公司在印度、加拿大與澳洲開創第二帝國。',
        polygons: [
          [[-10, 59], [2, 59], [2, 50], [-10, 50]],
          [[73, 28], [91, 27], [85, 11], [74, 10]],
          [[-95, 62], [-53, 55], [-60, 44], [-95, 48]]
        ]
      },
      {
        id: 'france-1790',
        name: '法蘭西（大革命）',
        englishName: 'Revolutionary France',
        color: '#3b82f6',
        labelPos: [46.8, 2.5],
        capital: { name: '巴黎', lat: 48.8, lon: 2.3 },
        duration: '1789 年爆發大革命',
        keyFigures: '拉法葉、羅伯斯比、拿破崙（稍後）',
        summary: '自由、平等、博愛與國民主權思想從巴黎席捲全歐，終結封建特權並催生現代民族國家。',
        polygons: [
          [[-5, 51], [8, 50], [8, 42], [-4, 43]]
        ]
      },
      {
        id: 'usa-1790',
        name: '美利堅合眾國',
        englishName: 'United States (Early Republic)',
        color: '#38bdf8',
        labelPos: [38.0, -82.0],
        capital: { name: '紐約／費城', lat: 39.9, lon: -75.1 },
        duration: '1776 年獨立',
        keyFigures: '華盛頓、傑佛遜、富蘭克林',
        summary: '以成文憲法與三權分立建立現代聯邦共和國，領土正從大西洋沿岸向密西西比河推進。',
        polygons: [
          [[-90, 46], [-67, 46], [-74, 31], [-90, 31]]
        ]
      },
      {
        id: 'ottoman-1790',
        name: '鄂圖曼帝國',
        englishName: 'Ottoman Empire',
        color: '#10b981',
        labelPos: [38.0, 33.0],
        capital: { name: '伊斯坦堡', lat: 41.0, lon: 28.9 },
        duration: '1299 – 1922 年',
        keyFigures: '塞利姆三世',
        summary: '仍橫跨巴爾幹、西亞與北非，但面臨俄奧兩強壓力，正嘗試推動軍事與行政現代化改革。',
        polygons: [
          [[14, 45], [46, 41], [44, 21], [12, 23]]
        ]
      },
      {
        id: 'edo-japan',
        name: '江戶幕府（日本）',
        englishName: 'Tokugawa Shogunate',
        color: '#ec4899',
        labelPos: [36.0, 138.0],
        capital: { name: '江戶（東京）', lat: 35.7, lon: 139.7 },
        duration: '1603 – 1868 年',
        keyFigures: '德川幕府、浮世繪大師歌麿與北齋',
        summary: '長達兩百餘年和平統治，識字率高且市民文化繁盛，僅透過長崎出島與荷蘭、中國維持貿易。',
        polygons: [
          [[129, 31], [146, 45], [142, 33], [130, 30]]
        ]
      }
    ]
  },
  {
    id: 'ce-1914',
    year: 1914,
    yearLabel: '西元 1914 年',
    eraId: 'modern',
    eraName: '近現代',
    title: '帝國列強與大戰前夕',
    subtitle: '殖民帝國瓜分全球版圖，歐洲同盟對峙點燃第一次世界大戰',
    summary: '二十世紀初，歐洲列強透過工業與軍事優勢將亞非絕大部分地區納入殖民體系；同時東亞歷經辛亥革命建立中華民國，世界正站在劇烈重組的臨界點。',
    camera: { lat: 34, lon: 55 },
    highlights: [
      '大英帝國、法蘭西、德意志、俄羅斯、奧匈與鄂圖曼等帝國主導歐亞非版圖。',
      '1912 年中華民國成立，結束中國兩千多年帝制；台灣當時處於日治時期。',
      '1914 年塞拉耶佛事件引發一戰，戰後俄羅斯、奧匈、德意志與鄂圖曼四大帝國相繼解體。'
    ],
    teachingQuestion: '觀察 1914 年的世界地圖，殖民劃界如何埋下後來非洲與中東衝突的伏筆？',
    polities: [
      {
        id: 'roc-1914',
        name: '中華民國',
        englishName: 'Republic of China',
        color: '#f59e0b',
        labelPos: [35.0, 104.0],
        capital: { name: '北京', lat: 39.9, lon: 116.4 },
        duration: '1912 年建立',
        keyFigures: '孫中山、新文化運動先驅',
        summary: '亞洲第一個民主共和國，在內憂外患中推動現代教育、報業與民族自決思潮。',
        polygons: [
          [[74, 49], [135, 53], [123, 21], [98, 21], [78, 32]]
        ]
      },
      {
        id: 'russia-1914',
        name: '俄羅斯帝國',
        englishName: 'Russian Empire',
        color: '#22c55e',
        labelPos: [58.0, 82.0],
        capital: { name: '聖彼得堡', lat: 59.9, lon: 30.3 },
        duration: '1721 – 1917 年',
        keyFigures: '尼古拉二世',
        summary: '西伯利亞鐵路已貫通歐亞，版圖涵蓋波蘭東部、芬蘭與中亞，但在一戰後爆發十月革命轉型為蘇聯。',
        polygons: [
          [[20, 70], [178, 68], [140, 51], [62, 40], [22, 46]]
        ]
      },
      {
        id: 'germany-1914',
        name: '德意志帝國',
        englishName: 'German Empire',
        color: '#64748b',
        labelPos: [51.5, 11.0],
        capital: { name: '柏林', lat: 52.5, lon: 13.4 },
        duration: '1871 – 1918 年',
        keyFigures: '俾斯麥（建國）、威廉二世',
        summary: '第二次工業革命中的歐洲強權，化學、電氣與鋼鐵工業領先世界，與奧匈帝國結為同盟國核心。',
        polygons: [
          [[6, 55], [22, 55], [20, 47.5], [6, 48]]
        ]
      },
      {
        id: 'austria-hungary',
        name: '奧匈帝國',
        englishName: 'Austria-Hungary',
        color: '#eab308',
        labelPos: [47.2, 17.5],
        capital: { name: '維也納／布達佩斯', lat: 48.2, lon: 16.4 },
        duration: '1867 – 1918 年',
        keyFigures: '法蘭茲・約瑟夫一世',
        summary: '中歐多民族二元帝國，維也納匯聚音樂、心理學與現代藝術大師，卻因巴爾幹民族矛盾引爆大戰。',
        polygons: [
          [[10, 50], [26, 49.5], [25, 43], [13, 44]]
        ]
      },
      {
        id: 'ottoman-1914',
        name: '鄂圖曼帝國',
        englishName: 'Ottoman Empire',
        color: '#10b981',
        labelPos: [36.5, 36.0],
        capital: { name: '伊斯坦堡', lat: 41.0, lon: 28.9 },
        duration: '1299 – 1922 年',
        keyFigures: '青年土耳其黨',
        summary: '統治安納托利亞、敘利亞、美索不達米亞與漢志地區，一戰戰敗後由凱末爾建立現代土耳其共和國。',
        polygons: [
          [[26, 42], [46, 40], [46, 20], [34, 22], [26, 36]]
        ]
      },
      {
        id: 'british-1914',
        name: '大英帝國',
        englishName: 'British Empire',
        color: '#ef4444',
        labelPos: [23.0, 78.0],
        capital: { name: '倫敦', lat: 51.5, lon: -0.1 },
        duration: '領土佔全球陸地約四分之一',
        keyFigures: '喬治五世',
        summary: '涵蓋英國、加拿大、印度、緬甸、馬來亞、澳洲、紐西蘭及非洲縱貫線，為史上疆域最廣的海洋帝國。',
        polygons: [
          [[-10, 59], [2, 59], [2, 50], [-10, 50]],
          [[66, 35], [99, 28], [97, 8], [72, 8]],
          [[112, -10], [155, -10], [155, -40], [112, -36]],
          [[-140, 70], [-52, 60], [-60, 42], [-135, 49]],
          [[16, 32], [38, 31], [38, -35], [16, -35]]
        ]
      },
      {
        id: 'dutch-east-indies',
        name: '荷屬東印度',
        englishName: 'Dutch East Indies',
        color: '#f97316',
        labelPos: [-3.0, 114.0],
        capital: { name: '巴達維亞（雅加達）', lat: -6.2, lon: 106.8 },
        duration: '1800 – 1949 年',
        keyFigures: '東南亞香料、橡膠與石油產地',
        summary: '荷蘭統治今日印尼群島的殖民地，二戰後獨立成為世界人口第四大國印度尼西亞。',
        polygons: [
          [[95, 6], [141, 2], [141, -11], [95, -9]]
        ]
      },
      {
        id: 'japan-1914',
        name: '大日本帝國',
        englishName: 'Empire of Japan',
        color: '#ec4899',
        labelPos: [36.5, 136.5],
        capital: { name: '東京', lat: 35.7, lon: 139.7 },
        duration: '1868 – 1945 年',
        keyFigures: '明治維新後的工業化強權',
        summary: '明治維新後迅速工業化，1895 年起統治台灣、1910 年併吞朝鮮半島，成為東亞主要強權。',
        polygons: [
          [[120, 22], [146, 46], [142, 30], [125, 34], [120, 26]]
        ]
      },
      {
        id: 'usa-1914',
        name: '美利堅合眾國',
        englishName: 'United States',
        color: '#38bdf8',
        labelPos: [39.0, -98.0],
        capital: { name: '華盛頓特區', lat: 38.9, lon: -77.0 },
        duration: '工業產值躍居世界第一',
        keyFigures: '威爾遜、亨利・福特',
        summary: '已橫跨北美兩洋並開通巴拿馬運河，鋼鐵、汽車與電力產業帶動經濟崛起，即將成為二十世紀主導力量。',
        polygons: [
          [[-126, 49], [-67, 47], [-80, 25], [-118, 32]]
        ]
      }
    ]
  },
  {
    id: 'ce-2026',
    year: 2026,
    yearLabel: '西元 2026 年',
    eraId: 'modern',
    eraName: '近現代',
    title: '全球互聯與當代世界',
    subtitle: '主權國家林立、區域整合深化，人工智慧與氣候轉型定義新時代',
    summary: '二戰後去殖民化讓全球誕生近兩百個主權國家，網際網路、海底電纜、半導體供應鏈與太空探索把地球編織成命運緊密相連的地球村。',
    camera: { lat: 24, lon: 118 },
    highlights: [
      '台灣位處西太平洋與東亞科技樞紐，先進半導體製造牽動全球 AI 與數位發展。',
      '歐盟、東協、非盟等區域組織強化跨國合作，同時面臨氣候變遷與能源轉型挑戰。',
      '回顧五千年改朝換代，版圖分合不斷，唯有知識、科學與跨文化交流持續累積。'
    ],
    teachingQuestion: '從大河文明、絲路帝國到今日的全球數位網路，「地理限制」對人類文明的影響變小了還是改變了形式？',
    polities: [
      {
        id: 'east-asia-modern',
        name: '台灣與東亞科技圈',
        englishName: 'Taiwan & East Asia',
        color: '#38bdf8',
        labelPos: [25.0, 121.5],
        capital: { name: '台北', lat: 25.0, lon: 121.5 },
        duration: '當代',
        keyFigures: '全球先進半導體與精密製造核心',
        summary: '台灣、日本、南韓與東亞沿海城市群構成世界最密集的科技製造與航運網絡，推動 AI 與綠能創新。',
        polygons: [
          [[100, 44], [146, 45], [140, 21], [103, 20]]
        ]
      },
      {
        id: 'eu-modern',
        name: '歐盟與歐洲經濟區',
        englishName: 'European Union',
        color: '#3b82f6',
        labelPos: [49.0, 10.0],
        capital: { name: '布魯塞爾', lat: 50.8, lon: 4.3 },
        duration: '1993 年馬斯垂克條約成立',
        keyFigures: '27 個成員國單一市場',
        summary: '由二戰廢墟走向超國家和平整合，在再生能源、數位治理與基礎科學（如 CERN）居全球領先。',
        polygons: [
          [[-10, 60], [28, 69], [28, 36], [-10, 36]]
        ]
      },
      {
        id: 'north-america-modern',
        name: '北美科技與經濟圈',
        englishName: 'North America',
        color: '#6366f1',
        labelPos: [40.0, -98.0],
        capital: { name: '華盛頓／矽谷', lat: 37.4, lon: -122.1 },
        duration: '當代',
        keyFigures: 'AI、太空探索與金融創新重鎮',
        summary: '涵蓋美國、加拿大與墨西哥，在人工智慧軟體、航太科技與高等教育領域具高度影響力。',
        polygons: [
          [[-135, 68], [-55, 58], [-80, 18], [-125, 25]]
        ]
      },
      {
        id: 'asean-modern',
        name: '東南亞國協（ASEAN）',
        englishName: 'ASEAN',
        color: '#10b981',
        labelPos: [6.0, 108.0],
        capital: { name: '雅加達（秘書處）', lat: -6.2, lon: 106.8 },
        duration: '1967 年成立',
        keyFigures: '印太航道與新興製造基地',
        summary: '人口近七億的年輕經濟體，串聯太平洋與印度洋黃金航線，成為全球供應鏈多元化的關鍵樞紐。',
        polygons: [
          [[94, 21], [140, 18], [140, -10], [95, -9]]
        ]
      },
      {
        id: 'south-asia-modern',
        name: '南亞新興經濟圈',
        englishName: 'South Asia',
        color: '#f59e0b',
        labelPos: [22.0, 79.0],
        capital: { name: '新德里／班加羅爾', lat: 28.6, lon: 77.2 },
        duration: '當代',
        keyFigures: '全球人口最多地區與軟體重鎮',
        summary: '印度成為世界人口第一大國，在軟體工程、太空探測（月球南極登陸）與數位公共基礎設施成長迅速。',
        polygons: [
          [[66, 35], [92, 28], [86, 6], [68, 8]]
        ]
      },
      {
        id: 'africa-modern',
        name: '非洲聯盟（AU）',
        englishName: 'African Union',
        color: '#eab308',
        labelPos: [3.0, 21.0],
        capital: { name: '阿迪斯阿貝巴', lat: 9.0, lon: 38.7 },
        duration: '55 個成員國',
        keyFigures: '全球最年輕人口與關鍵礦產基地',
        summary: '擁有豐富太陽能潛力、生物多樣性與行動支付創新，預期將成為二十一世紀後半葉最重要的成長引擎。',
        polygons: [
          [[-18, 36], [51, 32], [45, -35], [-16, 5]]
        ]
      },
      {
        id: 'latam-modern',
        name: '拉丁美洲與亞馬遜',
        englishName: 'Latin America',
        color: '#14b8a6',
        labelPos: [-12.0, -60.0],
        capital: { name: '聖保羅／布宜諾斯艾利斯', lat: -23.5, lon: -46.6 },
        duration: '當代',
        keyFigures: '地球之肺亞馬遜雨林與綠能礦產',
        summary: '擁有全球最大熱帶雨林與龐大水力、鋰礦資源，在維持地球碳平衡與生物多樣性上肩負核心角色。',
        polygons: [
          [[-82, 12], [-34, -5], [-66, -55], [-81, -18]]
        ]
      }
    ]
  }
];
