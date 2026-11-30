// 時光地球儀互動控制邏輯：雙模式切換、時間軸演變播放、繁中教學字卡聯動

(function () {
  const state = {
    mode: 'history', // 'history' | 'geology'
    historyIndex: 1, // 預設開啟「前 550 年：軸心時代與諸侯爭霸」（視覺與教學感最豐富）
    geologyIndex: 3, // 地質模式預設先落在「7.2 億年前：雪球地球」或從 45 億年前切過去
    selectedEntityId: null,
    isPlaying: false,
    playTimer: null
  };

  // DOM 參照
  const el = {
    stage: document.getElementById('globe-stage'),
    labels: document.getElementById('globe-labels'),
    btnHistory: document.getElementById('btn-mode-history'),
    btnGeology: document.getElementById('btn-mode-geology'),
    btnRotate: document.getElementById('btn-toggle-rotate'),
    btnClouds: document.getElementById('btn-toggle-clouds'),
    btnLabels: document.getElementById('btn-toggle-labels'),
    btnPanel: document.getElementById('btn-toggle-panel'),

    heroEraBadge: document.getElementById('hero-era-badge'),
    heroTimeLabel: document.getElementById('hero-time-label'),
    heroTitle: document.getElementById('hero-title'),

    cardKicker: document.getElementById('card-kicker'),
    cardCounter: document.getElementById('card-step-counter'),
    cardTitle: document.getElementById('card-title'),
    cardSubtitle: document.getElementById('card-subtitle'),
    cardSummary: document.getElementById('card-summary'),

    geoMetricsCard: document.getElementById('geo-metrics-card'),
    metricTemp: document.getElementById('metric-temp'),
    metricOxygen: document.getElementById('metric-oxygen'),
    metricDay: document.getElementById('metric-day'),
    metricLife: document.getElementById('metric-life'),

    focusCard: document.getElementById('focus-card'),
    focusFlag: document.getElementById('focus-flag'),
    focusDot: document.getElementById('focus-dot'),
    focusName: document.getElementById('focus-name'),
    focusSub: document.getElementById('focus-sub'),
    focusMeta: document.getElementById('focus-meta'),
    focusDesc: document.getElementById('focus-desc'),
    btnCloseFocus: document.getElementById('btn-close-focus'),

    entityListLabel: document.getElementById('entity-list-label'),
    entityList: document.getElementById('entity-list'),
    highlightsList: document.getElementById('highlights-list'),
    teachingQuestion: document.getElementById('teaching-question'),

    eraSegments: document.getElementById('era-segments'),
    slider: document.getElementById('timeline-slider'),
    ticks: document.getElementById('timeline-ticks'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    btnPlay: document.getElementById('btn-play'),
    iconPlay: document.getElementById('icon-play'),
    iconPause: document.getElementById('icon-pause'),
    playText: document.getElementById('play-btn-text'),

    btnZoomIn: document.getElementById('btn-zoom-in'),
    btnZoomOut: document.getElementById('btn-zoom-out'),
    btnResetView: document.getElementById('btn-reset-view'),
    btnMobileSheet: document.getElementById('btn-mobile-sheet'),
    btnSheetClose: document.getElementById('btn-sheet-close')
  };

  function isMobileLayout() {
    return window.innerWidth <= 820;
  }

  function setPanelOpen(isOpen) {
    document.body.classList.toggle('panel-collapsed', !isOpen);
    el.btnPanel.classList.toggle('is-active', isOpen);
    syncGlobeLayoutOffset();
  }

  // 初始化 3D 地球儀引擎
  const globe = new window.TimeGlobeEngine(el.stage, el.labels, {
    onMarkerClick: (marker) => {
      selectEntity(marker.id, true);
    }
  });

  function getActiveList() {
    return state.mode === 'history' ? window.HISTORY_EPOCHS : window.GEOLOGY_STAGES;
  }

  function getCurrentIndex() {
    return state.mode === 'history' ? state.historyIndex : state.geologyIndex;
  }

  function setCurrentIndex(idx) {
    const list = getActiveList();
    const clamped = Math.max(0, Math.min(list.length - 1, idx));
    if (state.mode === 'history') {
      state.historyIndex = clamped;
    } else {
      state.geologyIndex = clamped;
    }
    state.selectedEntityId = null;
    renderAll(true);
  }

  function setMode(mode) {
    if (state.mode === mode) return;
    stopPlayback();
    state.mode = mode;
    state.selectedEntityId = null;

    el.btnHistory.classList.toggle('is-active', mode === 'history');
    el.btnHistory.setAttribute('aria-selected', String(mode === 'history'));
    el.btnGeology.classList.toggle('is-active', mode === 'geology');
    el.btnGeology.setAttribute('aria-selected', String(mode === 'geology'));

    renderTimelineStructure();
    renderAll(true);
  }

  function renderTimelineStructure() {
    const isHist = state.mode === 'history';
    const eras = isHist ? window.HISTORY_ERAS : window.GEOLOGY_EONS;
    const items = getActiveList();

    // 時代／宙分區列
    el.eraSegments.innerHTML = '';
    eras.forEach((era) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'era-seg-btn';
      btn.dataset.eraId = era.id;
      btn.style.setProperty('--seg-color', era.color);
      btn.innerHTML = `<span>${era.name}</span><span class="era-seg-range">${era.range}</span>`;
      btn.addEventListener('click', () => {
        stopPlayback();
        const firstIdx = items.findIndex((item) => (isHist ? item.eraId : item.eonId) === era.id);
        if (firstIdx >= 0) setCurrentIndex(firstIdx);
      });
      el.eraSegments.appendChild(btn);
    });

    // 滑桿範圍與節點刻度
    el.slider.min = '0';
    el.slider.max = String(items.length - 1);
    el.ticks.innerHTML = '';
    items.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tick-btn';
      btn.dataset.index = String(idx);
      btn.textContent = isHist ? item.yearLabel.replace('西元 ', '').replace(' 年', '') : item.shortMarker;
      btn.addEventListener('click', () => {
        stopPlayback();
        setCurrentIndex(idx);
      });
      el.ticks.appendChild(btn);
    });
  }

  function renderAll(shouldFlyCamera) {
    const isHist = state.mode === 'history';
    const items = getActiveList();
    const idx = getCurrentIndex();
    const item = items[idx];

    // 更新滑桿與分區高亮
    el.slider.value = String(idx);
    const activeEraId = isHist ? item.eraId : item.eonId;
    const eraMeta = (isHist ? window.HISTORY_ERAS : window.GEOLOGY_EONS).find((e) => e.id === activeEraId);

    el.eraSegments.querySelectorAll('.era-seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.eraId === activeEraId);
    });
    el.ticks.querySelectorAll('.tick-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.index) === idx);
    });

    // 上方大標題字卡
    el.heroEraBadge.textContent = isHist ? item.eraName : item.eonName;
    if (eraMeta) {
      el.heroEraBadge.style.borderColor = eraMeta.color;
      el.heroEraBadge.style.color = '#ffffff';
      el.heroEraBadge.style.background = `${eraMeta.color}38`;
    }
    el.heroTimeLabel.textContent = isHist ? item.yearLabel : item.timeLabel;
    el.heroTitle.textContent = item.title;

    // 右側主摘要字卡
    el.cardKicker.textContent = isHist ? '歷史改朝換代・時代字卡' : '地質年代演變・行星字卡';
    el.cardCounter.textContent = `${idx + 1} / ${items.length}`;
    el.cardTitle.textContent = item.title;
    el.cardSubtitle.textContent = item.subtitle;
    el.cardSummary.textContent = item.summary;

    // 地質環境儀表板
    if (!isHist && item.metrics) {
      el.geoMetricsCard.classList.remove('is-hidden');
      el.metricTemp.textContent = item.metrics.temp;
      el.metricOxygen.textContent = item.metrics.oxygen;
      el.metricDay.textContent = item.metrics.dayLength;
      el.metricLife.textContent = item.metrics.lifeStage;
    } else {
      el.geoMetricsCard.classList.add('is-hidden');
    }

    // 教學重點
    el.highlightsList.innerHTML = '';
    item.highlights.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      el.highlightsList.appendChild(li);
    });

    // 課堂思考題
    el.teachingQuestion.textContent = item.teachingQuestion;

    // 政權或地標清單
    el.entityList.innerHTML = '';
    if (isHist) {
      el.entityListLabel.textContent = `本時期主要政權（共 ${item.polities.length} 個・點擊聚焦）`;
      item.polities.forEach((p) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'entity-chip' + (state.selectedEntityId === p.id ? ' is-active' : '');
        chip.style.setProperty('--chip-color', p.color);
        chip.innerHTML = `<span class="chip-dot"></span><span>${p.name}</span>`;
        chip.addEventListener('click', () => selectEntity(p.id, true));
        el.entityList.appendChild(chip);
      });
      globe.renderHistoryEpoch(item, state.selectedEntityId);
    } else {
      el.entityListLabel.textContent = `重點地質觀測點（共 ${item.hotspots.length} 處・點擊探索）`;
      item.hotspots.forEach((hs, hIdx) => {
        const id = `${item.id}-hs-${hIdx}`;
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'entity-chip' + (state.selectedEntityId === id ? ' is-active' : '');
        chip.style.setProperty('--chip-color', item.visual.atmosphereColor || '#38bdf8');
        chip.innerHTML = `<span class="chip-dot"></span><span>${hs.name}</span>`;
        chip.addEventListener('click', () => selectEntity(id, true));
        el.entityList.appendChild(chip);
      });
      globe.renderGeologyStage(item, state.selectedEntityId);
    }

    renderFocusCard();

    if (shouldFlyCamera && item.camera) {
      globe.flyTo(item.camera.lat, item.camera.lon, globe.getRecommendedDistance(false));
    }
  }

  function selectEntity(entityId, flyToTarget) {
    state.selectedEntityId = state.selectedEntityId === entityId ? null : entityId;
    const isHist = state.mode === 'history';
    const item = getActiveList()[getCurrentIndex()];

    if (isHist) {
      globe.renderHistoryEpoch(item, state.selectedEntityId);
      if (state.selectedEntityId && flyToTarget) {
        const p = item.polities.find((x) => x.id === state.selectedEntityId);
        if (p) globe.flyTo(p.labelPos[0], p.labelPos[1], globe.getRecommendedDistance(true));
      }
    } else {
      globe.renderGeologyStage(item, state.selectedEntityId);
      if (state.selectedEntityId && flyToTarget) {
        const hIdx = Number(state.selectedEntityId.split('-hs-')[1]);
        const hs = item.hotspots[hIdx];
        if (hs) globe.flyTo(hs.lat, hs.lon, globe.getRecommendedDistance(true));
      }
    }

    // 行動裝置點擊地球標籤時自動展開底部詳情抽屜
    if (state.selectedEntityId && isMobileLayout()) {
      setPanelOpen(true);
    }

    // 同步右側按鈕高亮
    const chips = el.entityList.querySelectorAll('.entity-chip');
    if (isHist) {
      item.polities.forEach((p, i) => {
        if (chips[i]) chips[i].classList.toggle('is-active', p.id === state.selectedEntityId);
      });
    } else {
      item.hotspots.forEach((_, i) => {
        const id = `${item.id}-hs-${i}`;
        if (chips[i]) chips[i].classList.toggle('is-active', id === state.selectedEntityId);
      });
    }

    renderFocusCard();
  }

  function renderFocusCard() {
    if (!state.selectedEntityId) {
      el.focusCard.classList.add('is-hidden');
      return;
    }

    const isHist = state.mode === 'history';
    const item = getActiveList()[getCurrentIndex()];

    if (isHist) {
      const p = item.polities.find((x) => x.id === state.selectedEntityId);
      if (!p) {
        el.focusCard.classList.add('is-hidden');
        return;
      }
      // 歷史模式：顯示國旗（無單一國旗者顯示白色問號）
      const flag = typeof window.getPolityFlag === 'function'
        ? window.getPolityFlag(p.id)
        : { hasFlag: false, label: '尚無單一制式國旗', svg: '' };
      el.focusFlag.innerHTML = flag.svg;
      el.focusFlag.title = flag.label;
      el.focusFlag.classList.remove('is-hidden');
      el.focusFlag.classList.toggle('is-unknown', !flag.hasFlag);
      el.focusDot.classList.add('is-hidden');

      el.focusName.textContent = p.name;
      el.focusSub.textContent = `${p.englishName}・${flag.label}`;
      el.focusMeta.innerHTML = `
        <span class="meta-badge">都城：${p.capital ? p.capital.name : '—'}</span>
        <span class="meta-badge">時期：${p.duration}</span>
        <span class="meta-badge">代表：${p.keyFigures}</span>
      `;
      el.focusDesc.textContent = p.summary;
      el.focusCard.classList.remove('is-hidden');
    } else {
      const hIdx = Number(state.selectedEntityId.split('-hs-')[1]);
      const hs = item.hotspots[hIdx];
      if (!hs) {
        el.focusCard.classList.add('is-hidden');
        return;
      }
      const color = item.visual.atmosphereColor || '#38bdf8';
      el.focusFlag.classList.add('is-hidden');
      el.focusDot.classList.remove('is-hidden');
      el.focusDot.style.background = color;
      el.focusDot.style.color = color;
      el.focusName.textContent = hs.name;
      el.focusSub.textContent = `${item.eonName}・${item.timeLabel}`;
      el.focusMeta.innerHTML = `
        <span class="meta-badge">緯度 ${hs.lat > 0 ? hs.lat + '°N' : Math.abs(hs.lat) + '°S'}</span>
        <span class="meta-badge">經度 ${hs.lon >= 0 ? hs.lon + '°E' : Math.abs(hs.lon) + '°W'}</span>
      `;
      el.focusDesc.textContent = hs.summary;
      el.focusCard.classList.remove('is-hidden');
    }

    // 捲動右側面板至聚焦字卡可見
    el.focusCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function startPlayback() {
    if (state.isPlaying) return;
    state.isPlaying = true;
    el.btnPlay.classList.add('is-playing');
    el.iconPlay.classList.add('is-hidden');
    el.iconPause.classList.remove('is-hidden');
    el.playText.textContent = '暫停';

    state.playTimer = window.setInterval(() => {
      const items = getActiveList();
      const next = (getCurrentIndex() + 1) % items.length;
      setCurrentIndex(next);
    }, 4200);
  }

  function stopPlayback() {
    if (!state.isPlaying) return;
    state.isPlaying = false;
    el.btnPlay.classList.remove('is-playing');
    el.iconPlay.classList.remove('is-hidden');
    el.iconPause.classList.add('is-hidden');
    el.playText.textContent = '播放';
    if (state.playTimer) {
      clearInterval(state.playTimer);
      state.playTimer = null;
    }
  }

  // 事件繫結
  el.btnHistory.addEventListener('click', () => setMode('history'));
  el.btnGeology.addEventListener('click', () => setMode('geology'));

  el.slider.addEventListener('input', (e) => {
    stopPlayback();
    setCurrentIndex(Number(e.target.value));
  });

  el.btnPrev.addEventListener('click', () => {
    stopPlayback();
    setCurrentIndex(getCurrentIndex() - 1);
  });

  el.btnNext.addEventListener('click', () => {
    stopPlayback();
    setCurrentIndex(getCurrentIndex() + 1);
  });

  el.btnPlay.addEventListener('click', () => {
    if (state.isPlaying) stopPlayback();
    else startPlayback();
  });

  el.btnCloseFocus.addEventListener('click', () => {
    state.selectedEntityId = null;
    renderAll(false);
  });

  el.btnRotate.addEventListener('click', () => {
    const next = !el.btnRotate.classList.contains('is-active');
    el.btnRotate.classList.toggle('is-active', next);
    globe.setAutoRotate(next);
  });

  el.btnClouds.addEventListener('click', () => {
    const next = !el.btnClouds.classList.contains('is-active');
    el.btnClouds.classList.toggle('is-active', next);
    globe.setShowClouds(next);
  });

  el.btnLabels.addEventListener('click', () => {
    const next = !el.btnLabels.classList.contains('is-active');
    el.btnLabels.classList.toggle('is-active', next);
    globe.setShowLabels(next);
  });

  function syncGlobeLayoutOffset() {
    const collapsed = document.body.classList.contains('panel-collapsed');
    const w = window.innerWidth;
    if (w <= 820) {
      // 手機／直式平板：水平置中，略微上移避開底部時間軸
      globe.setLayoutOffset(0, -18);
    } else if (w <= 1100) {
      globe.setLayoutOffset(!collapsed ? 160 : 0, -14);
    } else {
      globe.setLayoutOffset(!collapsed ? 185 : 0, -14);
    }
  }

  el.btnPanel.addEventListener('click', () => {
    const isOpen = document.body.classList.contains('panel-collapsed');
    setPanelOpen(isOpen);
  });

  if (el.btnMobileSheet) {
    el.btnMobileSheet.addEventListener('click', () => setPanelOpen(true));
  }
  if (el.btnSheetClose) {
    el.btnSheetClose.addEventListener('click', () => setPanelOpen(false));
  }

  let wasMobile = isMobileLayout();
  window.addEventListener('resize', () => {
    const nowMobile = isMobileLayout();
    if (nowMobile !== wasMobile) {
      wasMobile = nowMobile;
      setPanelOpen(!nowMobile);
    } else {
      syncGlobeLayoutOffset();
    }
    const item = getActiveList()[getCurrentIndex()];
    if (item && item.camera) {
      globe.flyTo(item.camera.lat, item.camera.lon, globe.getRecommendedDistance(Boolean(state.selectedEntityId)));
    }
  });

  el.btnZoomIn.addEventListener('click', () => globe.zoomBy(-0.95));
  el.btnZoomOut.addEventListener('click', () => globe.zoomBy(0.95));
  el.btnResetView.addEventListener('click', () => {
    const item = getActiveList()[getCurrentIndex()];
    if (item && item.camera) {
      globe.flyTo(item.camera.lat, item.camera.lon, globe.getRecommendedDistance(false));
    }
  });

  // 鍵盤快捷鍵：左右鍵切換年代、空白鍵播放暫停、1/2 切換模式
  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.key === 'ArrowRight') {
      stopPlayback();
      setCurrentIndex(getCurrentIndex() + 1);
    } else if (e.key === 'ArrowLeft') {
      stopPlayback();
      setCurrentIndex(getCurrentIndex() - 1);
    } else if (e.key === ' ') {
      e.preventDefault();
      if (state.isPlaying) stopPlayback();
      else startPlayback();
    } else if (e.key === '1') {
      setMode('history');
    } else if (e.key === '2') {
      setMode('geology');
    }
  });

  // 啟動初始畫面（手機與直式平板預設先收合底部字卡抽屜，完整展示 3D 地球）
  setPanelOpen(!isMobileLayout());
  renderTimelineStructure();
  renderAll(true);
})();
