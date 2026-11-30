// 3D 時光地球儀渲染引擎（Three.js + 動態高解析地球紋理 + 大氣層著色器 + 3D 標記投影）

(function () {
  const DEG2RAD = Math.PI / 180;
  const GLOBE_RADIUS = 2.0;

  // 座標轉換：與 Three.js SphereGeometry UV 完全一致
  function latLonToVector3(lat, lon, radius) {
    const r = radius || GLOBE_RADIUS;
    const phi = (lon + 180) * DEG2RAD;
    const theta = (90 - lat) * DEG2RAD;
    return new THREE.Vector3(
      -r * Math.cos(phi) * Math.sin(theta),
      r * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta)
    );
  }

  // 快速確定性偽雜訊（用於程序化地質紋理與雲層）
  function hash2(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function valueNoise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  // 球面可無縫銜接的雜訊（避免經度 ±180° 出現接縫）
  function sphericalFbm(lonRad, latRad, freq, octaves, seed) {
    const x = Math.cos(latRad) * Math.cos(lonRad);
    const y = Math.sin(latRad);
    const z = Math.cos(latRad) * Math.sin(lonRad);
    let val = 0;
    let amp = 0.5;
    let f = freq;
    for (let i = 0; i < octaves; i++) {
      val += amp * valueNoise(x * f + z * f * 0.73 + seed, y * f - z * f * 0.61 + seed * 1.3);
      f *= 2.05;
      amp *= 0.5;
    }
    return val;
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const bigint = parseInt(clean, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // 在 equirectangular 畫布上繪製多邊形（妥善處理跨越換日線）
  function traceRingOnCanvas(ctx, ring, w, h) {
    if (!ring || ring.length < 3) return;
    let prevLon = ring[0][0];
    ctx.moveTo(((prevLon + 180) / 360) * w, ((90 - ring[0][1]) / 180) * h);
    for (let i = 1; i < ring.length; i++) {
      const lon = ring[i][0];
      const lat = ring[i][1];
      const x = ((lon + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (Math.abs(lon - prevLon) > 180) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
      prevLon = lon;
    }
    ctx.closePath();
  }

  // 在 equirectangular 畫布上繪製圓弧化邊界多邊形（將每個轉角轉為平滑二次貝茲圓弧，同時保留領土範圍）
  function traceRoundedRingOnCanvas(ctx, ring, w, h, roundness) {
    if (!ring || ring.length < 3) return;
    const t = typeof roundness === 'number' ? roundness : 0.28;

    // 先轉成畫布座標點列（避開跨換日線的跳躍）
    const pts = [];
    for (let i = 0; i < ring.length; i++) {
      const lon = ring[i][0];
      const lat = ring[i][1];
      pts.push([((lon + 180) / 360) * w, ((90 - lat) / 180) * h, lon]);
    }

    // 若跨越換日線則回退直線分段處理
    for (let i = 0; i < pts.length; i++) {
      const next = pts[(i + 1) % pts.length];
      if (Math.abs(pts[i][2] - next[2]) > 180) {
        traceRingOnCanvas(ctx, ring, w, h);
        return;
      }
    }

    const n = pts.length;
    const lerpPt = (a, b, ratio) => [a[0] + (b[0] - a[0]) * ratio, a[1] + (b[1] - a[1]) * ratio];

    // 起點為最後一點往第 0 點靠近 (1 - t) 處，逐點以頂點作為控制點繪製圓弧轉角
    const startPt = lerpPt(pts[n - 1], pts[0], 1 - t);
    ctx.moveTo(startPt[0], startPt[1]);

    for (let i = 0; i < n; i++) {
      const cur = pts[i];
      const next = pts[(i + 1) % n];
      const exitPt = lerpPt(cur, next, t);
      const nextEnterPt = lerpPt(cur, next, 1 - t);
      ctx.quadraticCurveTo(cur[0], cur[1], exitPt[0], exitPt[1]);
      ctx.lineTo(nextEnterPt[0], nextEnterPt[1]);
    }
    ctx.closePath();
  }

  function drawWorldLandPath(ctx, w, h) {
    const rings = window.WORLD_LAND_RINGS || [];
    ctx.beginPath();
    for (let i = 0; i < rings.length; i++) {
      traceRingOnCanvas(ctx, rings[i], w, h);
    }
  }

  // 建立預計算的現代陸地遮罩畫布（讓歷史疆域與現代地貌精準貼合真實海岸線）
  function createLandMaskCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    drawWorldLandPath(ctx, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    return c;
  }

  // 建立柔美雲層紋理
  function createCloudTexture() {
    const w = 1024;
    const h = 512;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(w, h);
    const data = img.data;

    for (let y = 0; y < h; y++) {
      const latRad = (0.5 - y / h) * Math.PI;
      for (let x = 0; x < w; x++) {
        const lonRad = (x / w) * Math.PI * 2;
        const n1 = sphericalFbm(lonRad, latRad, 3.5, 4, 11.4);
        const n2 = sphericalFbm(lonRad + 0.5, latRad * 1.2, 7.0, 3, 27.1);
        const cloud = n1 * 0.68 + n2 * 0.32;
        const alpha = Math.max(0, Math.min(255, (cloud - 0.52) * 580));
        const idx = (y * w + x) * 4;
        data[idx] = 255;
        data[idx + 1] = 255;
        data[idx + 2] = 255;
        data[idx + 3] = alpha;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }

  class TimeGlobeEngine {
    constructor(container, labelContainer, options) {
      this.container = container;
      this.labelContainer = labelContainer;
      this.options = options || {};

      this.texW = 2048;
      this.texH = 1024;
      this.landMask = createLandMaskCanvas(this.texW, this.texH);
      this.textureCache = new Map();

      // 互動攝影機狀態（以 lat/lon/distance 表示，方便平順飛至任意地點）
      this.camState = {
        lat: 30,
        lon: 90,
        dist: 7.0,
        targetLat: 30,
        targetLon: 90,
        targetDist: 7.0
      };
      this.viewOffsetX = 0;
      this.targetViewOffsetX = 0;

      this.autoRotate = true;
      this.showClouds = true;
      this.showLabels = true;
      this.isDragging = false;
      this.activePointers = new Map();
      this.pointerStart = { x: 0, y: 0 };
      this.lastPointer = { x: 0, y: 0 };
      this.lastPinchDist = 0;
      this.viewOffsetY = -14;

      this.markers = [];
      this.activeMarkerId = null;
      this.beaconMeshes = [];

      this._initScene();
      this._initEvents();
      this._animate();
    }

    _initScene() {
      const width = this.container.clientWidth || window.innerWidth;
      const height = this.container.clientHeight || window.innerHeight;

      this.scene = new THREE.Scene();

      this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
      this._updateCameraFromState();

      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
      this.renderer.setSize(width, height);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.container.appendChild(this.renderer.domElement);

      // 燈光配置：立體明暗層次分明且不讓雪球地球過曝
      const ambient = new THREE.AmbientLight(0xdbeafe, 0.66);
      this.scene.add(ambient);

      this.sunLight = new THREE.DirectionalLight(0xfff7ed, 0.72);
      this.sunLight.position.set(8, 5, 10);
      this.scene.add(this.sunLight);

      const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.28);
      rimLight.position.set(-10, -4, -8);
      this.scene.add(rimLight);

      // 深空星空背景
      this._createStarfield();

      // 主地球儀
      const sphereGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 96, 64);
      this.globeCanvas = document.createElement('canvas');
      this.globeCanvas.width = this.texW;
      this.globeCanvas.height = this.texH;
      this.globeTexture = new THREE.CanvasTexture(this.globeCanvas);
      this.globeTexture.anisotropy = 8;
      this.globeTexture.encoding = THREE.sRGBEncoding;

      this.globeMaterial = new THREE.MeshPhongMaterial({
        map: this.globeTexture,
        specular: new THREE.Color(0x1e3a5f),
        shininess: 18
      });

      this.globeMesh = new THREE.Mesh(sphereGeo, this.globeMaterial);
      this.scene.add(this.globeMesh);

      // 雲層球體
      const cloudGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.014, 64, 48);
      this.cloudMaterial = new THREE.MeshLambertMaterial({
        map: createCloudTexture(),
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
        color: new THREE.Color(0xffffff)
      });
      this.cloudMesh = new THREE.Mesh(cloudGeo, this.cloudMaterial);
      this.scene.add(this.cloudMesh);

      // 大氣層柔邊 Fresnel 光暈著色器（外緣自然漸散至深空）
      const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.16, 64, 48);
      this.atmoUniforms = {
        glowColor: { value: new THREE.Color('#38bdf8') },
        intensity: { value: 0.72 }
      };
      this.atmoMaterial = new THREE.ShaderMaterial({
        uniforms: this.atmoUniforms,
        vertexShader: `
          varying vec3 vWorldNormal;
          varying vec3 vWorldPos;
          void main() {
            vWorldNormal = normalize(mat3(modelMatrix) * normal);
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPos = worldPosition.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 glowColor;
          uniform float intensity;
          varying vec3 vWorldNormal;
          varying vec3 vWorldPos;
          void main() {
            vec3 viewDir = normalize(cameraPosition - vWorldPos);
            float ndv = clamp(-dot(normalize(vWorldNormal), viewDir), 0.0, 1.0);
            float glow = pow(ndv, 3.6) * intensity * 1.35;
            gl_FragColor = vec4(glowColor, clamp(glow, 0.0, 0.88));
          }
        `,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false
      });
      this.atmoMesh = new THREE.Mesh(atmoGeo, this.atmoMaterial);
      this.scene.add(this.atmoMesh);

      // 地表 3D 標記點群組
      this.beaconGroup = new THREE.Group();
      this.scene.add(this.beaconGroup);
    }

    _createStarfield() {
      const count = 2200;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const palette = [
        new THREE.Color('#ffffff'),
        new THREE.Color('#bae6fd'),
        new THREE.Color('#fde68a'),
        new THREE.Color('#c7d2fe')
      ];
      for (let i = 0; i < count; i++) {
        const r = 34 + Math.random() * 48;
        const theta = Math.acos(2 * Math.random() - 1);
        const phi = Math.random() * Math.PI * 2;
        positions[i * 3] = r * Math.sin(theta) * Math.cos(phi);
        positions[i * 3 + 1] = r * Math.cos(theta);
        positions[i * 3 + 2] = r * Math.sin(theta) * Math.sin(phi);
        const col = palette[i % palette.length];
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.16,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false
      });
      this.starfield = new THREE.Points(geo, mat);
      this.scene.add(this.starfield);
    }

    _initEvents() {
      const dom = this.renderer.domElement;
      dom.style.touchAction = 'none';

      const getPinchDistance = () => {
        const pts = Array.from(this.activePointers.values());
        if (pts.length < 2) return 0;
        return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      };

      dom.addEventListener('pointerdown', (e) => {
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        dom.setPointerCapture(e.pointerId);

        if (this.activePointers.size === 1) {
          this.isDragging = true;
          this.pointerStart = { x: e.clientX, y: e.clientY };
          this.lastPointer = { x: e.clientX, y: e.clientY };
          this.lastPinchDist = 0;
        } else if (this.activePointers.size === 2) {
          this.isDragging = false;
          this.lastPinchDist = getPinchDistance();
        }
      });

      dom.addEventListener('pointermove', (e) => {
        if (!this.activePointers.has(e.pointerId)) return;
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (this.activePointers.size === 2) {
          const dist = getPinchDistance();
          if (this.lastPinchDist > 0 && dist > 0) {
            const delta = this.lastPinchDist - dist;
            this.camState.targetDist = Math.max(3.8, Math.min(14.0, this.camState.targetDist + delta * 0.022));
          }
          this.lastPinchDist = dist;
          return;
        }

        if (!this.isDragging) return;
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        this.lastPointer = { x: e.clientX, y: e.clientY };

        const scale = (this.camState.dist / 6.0) * 0.28;
        this.camState.targetLon -= dx * scale;
        this.camState.targetLat = Math.max(-80, Math.min(80, this.camState.targetLat + dy * scale));
      });

      const endPointer = (e) => {
        this.activePointers.delete(e.pointerId);
        if (this.activePointers.size === 1) {
          const remaining = Array.from(this.activePointers.values())[0];
          this.lastPointer = { x: remaining.x, y: remaining.y };
          this.isDragging = true;
          this.lastPinchDist = 0;
        } else {
          this.isDragging = false;
          this.lastPinchDist = 0;
        }
      };
      dom.addEventListener('pointerup', endPointer);
      dom.addEventListener('pointercancel', endPointer);

      dom.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.camState.targetDist = Math.max(3.8, Math.min(14.0, this.camState.targetDist + e.deltaY * 0.003));
      }, { passive: false });

      window.addEventListener('resize', () => this.resize());
    }

    getRecommendedDistance(isFocused) {
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      const aspect = w / Math.max(1, h);
      // 直式手機螢幕自動拉遠鏡頭，確保整顆地球與大氣層完整置中不裁切
      const portraitFactor = aspect < 0.95 ? Math.min(1.68, 0.98 / Math.max(aspect, 0.48)) : 1.0;
      const base = isFocused ? 5.75 : 7.0;
      return Math.min(13.2, base * portraitFactor);
    }

    setLayoutOffset(pxX, pxY) {
      this.targetViewOffsetX = pxX || 0;
      this.viewOffsetY = typeof pxY === 'number' ? pxY : -14;
      this._applyCameraOffset();
    }

    setHorizontalOffset(px) {
      this.targetViewOffsetX = px || 0;
    }

    resize() {
      const width = this.container.clientWidth || window.innerWidth;
      const height = this.container.clientHeight || window.innerHeight;
      this.camera.aspect = width / height;
      this._applyCameraOffset();
      this.renderer.setSize(width, height);
    }

    _applyCameraOffset() {
      const width = this.container.clientWidth || window.innerWidth;
      const height = this.container.clientHeight || window.innerHeight;
      const ox = Math.abs(this.viewOffsetX) > 0.5 ? this.viewOffsetX : 0;
      this.camera.setViewOffset(width, height, ox, this.viewOffsetY, width, height);
      this.camera.updateProjectionMatrix();
    }

    flyTo(lat, lon, dist) {
      // 最短路徑旋轉經度
      let curLon = this.camState.targetLon;
      let diff = ((lon - curLon + 540) % 360) - 180;
      this.camState.targetLat = Math.max(-78, Math.min(78, lat));
      this.camState.targetLon = curLon + diff;
      if (typeof dist === 'number') {
        this.camState.targetDist = Math.max(3.8, Math.min(14.0, dist));
      }
    }

    zoomBy(delta) {
      this.camState.targetDist = Math.max(3.8, Math.min(14.0, this.camState.targetDist + delta));
    }

    setAutoRotate(val) {
      this.autoRotate = Boolean(val);
    }

    setShowClouds(val) {
      this.showClouds = Boolean(val);
      this.cloudMesh.visible = this.showClouds;
    }

    setShowLabels(val) {
      this.showLabels = Boolean(val);
      this.labelContainer.style.display = this.showLabels ? 'block' : 'none';
    }

    // 繪製歷史模式地球紋理（含真實大陸海岸線 + 貼合海岸線的朝代疆域）
    renderHistoryEpoch(epoch, selectedPolityId) {
      const cacheKey = `hist:${epoch.id}:${selectedPolityId || ''}`;
      let cached = this.textureCache.get(cacheKey);
      if (!cached) {
        cached = this._buildHistoryCanvas(epoch, selectedPolityId);
        // 避免快取過大
        if (this.textureCache.size > 28) {
          const firstKey = this.textureCache.keys().next().value;
          this.textureCache.delete(firstKey);
        }
        this.textureCache.set(cacheKey, cached);
      }

      const ctx = this.globeCanvas.getContext('2d');
      ctx.clearRect(0, 0, this.texW, this.texH);
      ctx.drawImage(cached, 0, 0);
      this.globeTexture.needsUpdate = true;

      // 調整歷史模式大氣與雲層質感
      this.atmoUniforms.glowColor.value.set('#38bdf8');
      this.atmoUniforms.intensity.value = 0.72;
      this.cloudMaterial.color.set('#e0f2fe');
      this.cloudMaterial.opacity = 0.16;
      this.cloudMesh.visible = this.showClouds;
      this.globeMaterial.shininess = 20;
      this.globeMaterial.specular.set('#1e3a5f');

      // 更新 3D 標籤與首都光點
      const markers = epoch.polities.map((p) => ({
        id: p.id,
        name: p.name,
        sub: p.capital ? p.capital.name : '',
        lat: p.labelPos[0],
        lon: p.labelPos[1],
        color: p.color,
        type: 'polity',
        data: p
      }));
      this._setMarkers(markers, selectedPolityId);
    }

    _buildHistoryCanvas(epoch, selectedPolityId) {
      const w = this.texW;
      const h = this.texH;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');

      // 1. 深邃海圖背景
      const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
      oceanGrad.addColorStop(0, '#0b223d');
      oceanGrad.addColorStop(0.25, '#0c2c4f');
      oceanGrad.addColorStop(0.5, '#0e355e');
      oceanGrad.addColorStop(0.75, '#0c2c4f');
      oceanGrad.addColorStop(1, '#091d36');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. 細緻經緯網格線
      ctx.strokeStyle = 'rgba(148, 197, 255, 0.085)';
      ctx.lineWidth = 1;
      for (let lon = -150; lon <= 180; lon += 30) {
        const x = ((lon + 180) / 360) * w;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let lat = -60; lat <= 60; lat += 30) {
        const y = ((90 - lat) / 180) * h;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // 3. 真實大陸底圖
      drawWorldLandPath(ctx, w, h);
      const landGrad = ctx.createLinearGradient(0, 0, 0, h);
      landGrad.addColorStop(0, '#364656');
      landGrad.addColorStop(0.2, '#2a3845');
      landGrad.addColorStop(0.5, '#2d3b43');
      landGrad.addColorStop(0.8, '#283541');
      landGrad.addColorStop(1, '#3b4a59');
      ctx.fillStyle = landGrad;
      ctx.fill();

      // 4. 在離屏畫布繪製朝代疆域並精準裁切至真實陸地遮罩
      const polityLayer = document.createElement('canvas');
      polityLayer.width = w;
      polityLayer.height = h;
      const pCtx = polityLayer.getContext('2d');

      for (const p of epoch.polities) {
        const isSelected = selectedPolityId === p.id;
        pCtx.save();
        pCtx.beginPath();
        for (const ring of p.polygons) {
          traceRoundedRingOnCanvas(pCtx, ring, w, h, 0.34);
        }
        pCtx.fillStyle = hexToRgba(p.color, isSelected ? 0.78 : 0.56);
        pCtx.fill();

        pCtx.strokeStyle = isSelected ? '#ffffff' : hexToRgba(p.color, 0.95);
        pCtx.lineWidth = isSelected ? 4.8 : 2.8;
        pCtx.lineJoin = 'round';
        pCtx.lineCap = 'round';
        pCtx.stroke();
        pCtx.restore();
      }

      // 只保留落在真實陸地內的領土著色（自動貼合島嶼與海岸線）
      pCtx.globalCompositeOperation = 'destination-in';
      pCtx.drawImage(this.landMask, 0, 0);
      pCtx.globalCompositeOperation = 'source-over';

      ctx.drawImage(polityLayer, 0, 0);

      // 5. 繪製清晰海岸線輪廓
      drawWorldLandPath(ctx, w, h);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.34)';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      return canvas;
    }

    // 繪製地質年代演變紋理
    renderGeologyStage(stage, selectedHotspotId) {
      const cacheKey = `geo:${stage.id}`;
      let cached = this.textureCache.get(cacheKey);
      if (!cached) {
        cached = this._buildGeologyCanvas(stage);
        this.textureCache.set(cacheKey, cached);
      }

      const ctx = this.globeCanvas.getContext('2d');
      ctx.clearRect(0, 0, this.texW, this.texH);
      ctx.drawImage(cached, 0, 0);
      this.globeTexture.needsUpdate = true;

      const v = stage.visual;
      this.atmoUniforms.glowColor.value.set(v.atmosphereColor || '#38bdf8');
      this.atmoUniforms.intensity.value = v.atmosphereIntensity || 0.75;
      this.cloudMaterial.color.set(v.cloudColor || '#ffffff');
      this.cloudMaterial.opacity = v.cloudsOpacity != null ? v.cloudsOpacity : 0.25;
      this.cloudMesh.visible = this.showClouds && this.cloudMaterial.opacity > 0.02;

      if (v.style === 'molten') {
        this.globeMaterial.shininess = 8;
        this.globeMaterial.specular.set('#7c2d12');
      } else if (v.style === 'snowball') {
        this.globeMaterial.shininess = 8;
        this.globeMaterial.specular.set('#284b6e');
      } else {
        this.globeMaterial.shininess = 16;
        this.globeMaterial.specular.set('#1e3a5f');
      }

      const markers = (stage.hotspots || []).map((hs, idx) => ({
        id: `${stage.id}-hs-${idx}`,
        name: hs.name,
        sub: stage.timeLabel,
        lat: hs.lat,
        lon: hs.lon,
        color: v.atmosphereColor || '#38bdf8',
        type: 'hotspot',
        data: hs
      }));
      this._setMarkers(markers, selectedHotspotId);
    }

    _buildGeologyCanvas(stage) {
      const style = stage.visual.style;
      // 針對地質程序化紋理使用 1024x512 生成再放大繪製至 2048x1024，兼具視覺細膩與極速生成（<80ms）
      const pw = 768;
      const ph = 384;
      const proc = document.createElement('canvas');
      proc.width = pw;
      proc.height = ph;
      const pctx = proc.getContext('2d');
      const img = pctx.createImageData(pw, ph);
      const d = img.data;

      if (style === 'modern' || style === 'kpg') {
        return this._buildModernOrKpgCanvas(stage);
      }

      for (let y = 0; y < ph; y++) {
        const lat = 90 - (y / ph) * 180;
        const absLat = Math.abs(lat);
        const latRad = lat * DEG2RAD;
        for (let x = 0; x < pw; x++) {
          const lon = (x / pw) * 360 - 180;
          const lonRad = lon * DEG2RAD;
          const idx = (y * pw + x) * 4;

          let r = 10, g = 40, b = 80;

          if (style === 'molten') {
            const n = sphericalFbm(lonRad, latRad, 3.8, 4, 1.7);
            const crack = Math.abs(sphericalFbm(lonRad + 1.2, latRad, 7.5, 3, 9.2) - 0.5);
            const lava = Math.max(0, 1 - crack * 9.5) + Math.max(0, (n - 0.62) * 2.2);
            const t = Math.min(1, lava);
            r = 26 + t * 229;
            g = 12 + Math.pow(t, 1.55) * 165;
            b = 12 + Math.pow(t, 3.0) * 60;
          } else if (style === 'early_ocean') {
            const n = sphericalFbm(lonRad, latRad, 3.6, 4, 4.3);
            const island = sphericalFbm(lonRad, latRad, 6.8, 3, 14.1);
            if (n > 0.68 && island > 0.55) {
              // 暗色火山微大陸
              const hFactor = (n - 0.68) * 3.5;
              r = 68 + hFactor * 38;
              g = 56 + hFactor * 32;
              b = 48 + hFactor * 22;
            } else {
              // 含鐵藍綠原始海
              const depth = n;
              r = 8 + depth * 22;
              g = 54 + depth * 64;
              b = 58 + depth * 56;
            }
          } else if (style === 'oxygenation') {
            const n = sphericalFbm(lonRad, latRad, 2.7, 4, 7.9);
            const iceEdge = 63 + (n - 0.5) * 14;
            if (absLat > iceEdge) {
              r = 216; g = 232; b = 245;
            } else if (n > 0.58) {
              // 紅褐氧化裸岩古陸
              const hFactor = (n - 0.58) * 2.6;
              r = 122 + hFactor * 52;
              g = 72 + hFactor * 34;
              b = 52 + hFactor * 20;
            } else if (n > 0.52) {
              // 條狀鐵礦鏽紅淺海帶
              r = 148; g = 74; b = 56;
            } else {
              r = 16 + n * 42;
              g = 56 + n * 76;
              b = 92 + n * 86;
            }
          } else if (style === 'snowball') {
            const n = sphericalFbm(lonRad, latRad, 3.4, 4, 19.2);
            const crevasse = sphericalFbm(lonRad, latRad, 9.5, 3, 5.1);
            // 柔順抗鋸齒冰緣過渡：兩極厚冰蓋覆蓋至低緯度，赤道保留狹窄深藍開闊海帶
            const eqBand = 15.5 + (n - 0.5) * 12;
            const iceBlend = Math.max(0, Math.min(1, (absLat - (eqBand - 3.5)) / 5.0));
            const s = iceBlend * iceBlend * (3 - 2 * iceBlend);

            // 冰原色（柔和冰藍白，保留冰隙陰影避免過曝）
            const shade = 0.78 + crevasse * 0.16;
            const ir = 204 * shade;
            const ig = 226 * shade;
            const ib = 244 * shade;

            // 赤道深藍海＋零星冰封古陸
            let or, og, ob;
            const landBlend = Math.max(0, Math.min(1, (n - 0.58) / 0.09));
            const seaR = 14 + n * 24;
            const seaG = 56 + n * 62;
            const seaB = 118 + n * 74;
            or = seaR + (146 - seaR) * landBlend;
            og = seaG + (170 - seaG) * landBlend;
            ob = seaB + (192 - seaB) * landBlend;

            r = or + (ir - or) * s;
            g = og + (ig - og) * s;
            b = ob + (ib - ob) * s;
          } else if (style === 'cambrian') {
            const n = sphericalFbm(lonRad, latRad, 2.5, 4, 22.8);
            // 南半球岡瓦納古大陸 + 赤道散落古陸
            const gondwanaBias = lat < -8 ? 0.17 * Math.cos((lon - 35) * DEG2RAD * 0.6) : -0.10;
            const eqIslands = Math.abs(lat - 5) < 22 ? 0.06 * Math.sin(lon * DEG2RAD * 2.2) : 0;
            const elev = n + gondwanaBias + eqIslands;
            if (elev > 0.60) {
              // 荒蕪古陸岩石
              const hf = Math.min(1, (elev - 0.60) * 3.5);
              r = 162 + hf * 38;
              g = 128 + hf * 30;
              b = 88 + hf * 18;
            } else if (elev > 0.53) {
              // 溫暖生機盎然的淺海大陸棚
              r = 34; g = 158; b = 176;
            } else {
              r = 10 + elev * 34;
              g = 56 + elev * 88;
              b = 98 + elev * 96;
            }
          } else if (style === 'pangaea') {
            const n = sphericalFbm(lonRad, latRad, 2.4, 4, 31.5);
            // 經典 C 字形盤古超大陸（集中於經度 -55° ~ +65°，東側凹進古特提斯海）
            const dLon = ((lon - 8 + 540) % 360) - 180;
            const coreDist = Math.hypot(dLon / 66, lat / 76);
            const tethysCut = Math.exp(-(Math.pow((dLon - 34) / 28, 2) + Math.pow((lat - 4) / 24, 2)));
            const mask = (1.0 - coreDist) * 0.68 - tethysCut * 0.44 + (n - 0.48) * 0.48;
            if (mask > 0.16) {
              // 內陸乾旱沙漠與沿海綠帶
              const coastal = Math.min(1, (mask - 0.16) * 3.2);
              const arid = Math.max(0, 1 - absLat / 44) * coastal;
              r = 76 + arid * 124;
              g = 118 + arid * 34;
              b = 64 + arid * 22;
            } else if (mask > 0.10) {
              r = 26; g = 132; b = 158;
            } else {
              r = 9 + n * 24;
              g = 48 + n * 62;
              b = 92 + n * 76;
            }
          } else if (style === 'jurassic') {
            const n = sphericalFbm(lonRad, latRad, 2.6, 4, 41.2);
            const dLon = ((lon - 10 + 540) % 360) - 180;
            // 盤古分裂為北方勞亞＋南方岡瓦納，大西洋裂谷張開
            const laurasia = Math.exp(-(Math.pow((dLon - 5) / 80, 2) + Math.pow((lat - 42) / 26, 2)));
            const gondwana = Math.exp(-(Math.pow((dLon - 18) / 72, 2) + Math.pow((lat + 32) / 30, 2)));
            const atlanticRift = Math.exp(-(Math.pow((dLon + 34) / 14, 2) + Math.pow((lat - 18) / 36, 2)));
            const tethysSea = Math.exp(-(Math.pow((dLon - 35) / 52, 2) + Math.pow((lat - 8) / 14, 2)));
            const elev = Math.max(laurasia, gondwana) * 0.72 - atlanticRift * 0.42 - tethysSea * 0.45 + (n - 0.5) * 0.36;
            if (elev > 0.25) {
              // 侏羅紀鬱鬱蔥蔥的溫室森林（無極地冰）
              const lush = Math.min(1, (elev - 0.25) * 2.8);
              r = 58 + (1 - lush) * 58;
              g = 114 + lush * 42;
              b = 62 + (1 - lush) * 14;
            } else if (elev > 0.19) {
              r = 32; g = 148; b = 172;
            } else {
              r = 10 + n * 24;
              g = 58 + n * 68;
              b = 104 + n * 76;
            }
          }

          d[idx] = Math.max(0, Math.min(255, r));
          d[idx + 1] = Math.max(0, Math.min(255, g));
          d[idx + 2] = Math.max(0, Math.min(255, b));
          d[idx + 3] = 255;
        }
      }

      pctx.putImageData(img, 0, 0);

      const finalCanvas = document.createElement('canvas');
      finalCanvas.width = this.texW;
      finalCanvas.height = this.texH;
      const fctx = finalCanvas.getContext('2d');
      fctx.imageSmoothingEnabled = true;
      fctx.drawImage(proc, 0, 0, this.texW, this.texH);
      return finalCanvas;
    }

    // 繪製白堊紀末（6600萬年前小行星撞擊）或今日藍色地球（採用真實自然陸地＋生態系著色）
    _buildModernOrKpgCanvas(stage) {
      const w = this.texW;
      const h = this.texH;
      const isKpg = stage.visual.style === 'kpg';
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');

      // 海洋漸層
      const ocean = ctx.createLinearGradient(0, 0, 0, h);
      ocean.addColorStop(0, isKpg ? '#0d3b60' : '#0b3d70');
      ocean.addColorStop(0.5, isKpg ? '#10507c' : '#0f5594');
      ocean.addColorStop(1, isKpg ? '#092e4f' : '#0a3563');
      ctx.fillStyle = ocean;
      ctx.fillRect(0, 0, w, h);

      // 陸地自然生態系底圖（裁切在真實陸地上）
      const landLayer = document.createElement('canvas');
      landLayer.width = w;
      landLayer.height = h;
      const lctx = landLayer.getContext('2d');

      const bio = lctx.createLinearGradient(0, 0, 0, h);
      if (isKpg) {
        bio.addColorStop(0.0, '#6a8e5c');
        bio.addColorStop(0.25, '#4c7c48');
        bio.addColorStop(0.5, '#3b733e');
        bio.addColorStop(0.75, '#4d7a47');
        bio.addColorStop(1.0, '#6c8d5e');
      } else {
        bio.addColorStop(0.0, '#edf5fb');
        bio.addColorStop(0.11, '#dbe9f4');
        bio.addColorStop(0.22, '#4c7550');
        bio.addColorStop(0.34, '#8d9259');
        bio.addColorStop(0.49, '#317642');
        bio.addColorStop(0.66, '#7f8f54');
        bio.addColorStop(0.84, '#567554');
        bio.addColorStop(0.91, '#e8f1f8');
        bio.addColorStop(1.0, '#f4f8fc');
      }
      lctx.fillStyle = bio;
      lctx.fillRect(0, 0, w, h);

      // 現代地球：加上撒哈拉、阿拉伯、澳洲與中亞沙漠色塊以及雨林深綠
      if (!isKpg) {
        const paintBiome = (lon, lat, rx, ry, color) => {
          const cx = ((lon + 180) / 360) * w;
          const cy = ((90 - lat) / 180) * h;
          const rad = Math.max(rx, ry);
          const g = lctx.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
          g.addColorStop(0, color);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          lctx.save();
          lctx.translate(cx, cy);
          lctx.scale(rx / rad, ry / rad);
          lctx.translate(-cx, -cy);
          lctx.fillStyle = g;
          lctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
          lctx.restore();
        };
        // 沙漠帶
        paintBiome(15, 23, 210, 88, 'rgba(198, 166, 114, 0.85)'); // 撒哈拉
        paintBiome(46, 23, 95, 65, 'rgba(196, 162, 110, 0.82)');  // 阿拉伯
        paintBiome(92, 40, 145, 70, 'rgba(182, 154, 108, 0.72)'); // 中亞戈壁
        paintBiome(134, -24, 115, 68, 'rgba(192, 134, 88, 0.78)'); // 澳洲紅土
        // 熱帶雨林
        paintBiome(-62, -4, 120, 75, 'rgba(26, 102, 48, 0.75)');   // 亞馬遜
        paintBiome(22, 0, 85, 60, 'rgba(28, 104, 50, 0.72)');      // 剛果盆地
        paintBiome(112, 2, 130, 72, 'rgba(30, 112, 58, 0.70)');    // 東南亞
        // 格陵蘭冰蓋
        paintBiome(-42, 72, 100, 62, 'rgba(241, 247, 252, 0.92)');
      }

      lctx.globalCompositeOperation = 'destination-in';
      lctx.drawImage(this.landMask, 0, 0);
      lctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(landLayer, 0, 0);

      // 細緻海岸線高光
      drawWorldLandPath(ctx, w, h);
      ctx.strokeStyle = isKpg ? 'rgba(255, 224, 178, 0.25)' : 'rgba(186, 230, 253, 0.32)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // 若是 6,600 萬年前：在猶加敦半島繪製震撼的小行星撞擊火環與全球塵埃尾跡
      if (isKpg) {
        const ix = ((stage.visual.impactLon + 180) / 360) * w;
        const iy = ((90 - stage.visual.impactLat) / 180) * h;

        // 塵埃衝擊雲
        const plume = ctx.createRadialGradient(ix, iy, 8, ix + 30, iy - 10, 260);
        plume.addColorStop(0, 'rgba(255, 250, 220, 0.98)');
        plume.addColorStop(0.14, 'rgba(255, 145, 36, 0.92)');
        plume.addColorStop(0.32, 'rgba(220, 56, 24, 0.62)');
        plume.addColorStop(0.62, 'rgba(92, 48, 36, 0.36)');
        plume.addColorStop(1, 'rgba(40, 24, 20, 0)');
        ctx.fillStyle = plume;
        ctx.beginPath();
        ctx.arc(ix, iy, 260, 0, Math.PI * 2);
        ctx.fill();

        // 衝擊波同心圓
        ctx.strokeStyle = 'rgba(255, 214, 130, 0.72)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(ix, iy, 48, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 138, 76, 0.45)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(ix, iy, 95, 0, Math.PI * 2);
        ctx.stroke();
      }

      return canvas;
    }

    _setMarkers(markers, activeId) {
      this.markers = markers;
      this.activeMarkerId = activeId || null;

      // 清除舊 3D 光點
      while (this.beaconGroup.children.length > 0) {
        const obj = this.beaconGroup.children[0];
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
        this.beaconGroup.remove(obj);
      }

      // 清除舊 HTML 標籤
      this.labelContainer.innerHTML = '';

      const pinGeo = new THREE.SphereGeometry(0.032, 16, 16);
      const ringGeo = new THREE.RingGeometry(0.045, 0.068, 24);

      for (const m of this.markers) {
        const pos = latLonToVector3(m.lat, m.lon, GLOBE_RADIUS * 1.008);
        m.worldPos = pos;

        const isActive = m.id === this.activeMarkerId;

        // 3D 發光點
        const pinMat = new THREE.MeshBasicMaterial({
          color: isActive ? '#ffffff' : m.color
        });
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.position.copy(pos);
        this.beaconGroup.add(pin);

        // 貼合球面的發光環
        const ringMat = new THREE.MeshBasicMaterial({
          color: m.color,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: isActive ? 0.95 : 0.7
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.copy(latLonToVector3(m.lat, m.lon, GLOBE_RADIUS * 1.006));
        ring.lookAt(latLonToVector3(m.lat, m.lon, GLOBE_RADIUS * 2.0));
        this.beaconGroup.add(ring);

        // 銳利繁中浮動標籤
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'globe-label' + (isActive ? ' is-active' : '');
        el.style.setProperty('--tag-color', m.color);
        el.innerHTML = `<span class="globe-label-dot"></span><span class="globe-label-text">${m.name}</span>`;
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          if (typeof this.options.onMarkerClick === 'function') {
            this.options.onMarkerClick(m);
          }
        });
        this.labelContainer.appendChild(el);
        m.el = el;
      }
    }

    _updateCameraFromState() {
      const pos = latLonToVector3(this.camState.lat, this.camState.lon, this.camState.dist);
      this.camera.position.copy(pos);
      this.camera.lookAt(0, 0, 0);
    }

    _updateLabels() {
      if (!this.showLabels || !this.markers.length) return;
      const w = this.container.clientWidth || window.innerWidth;
      const h = this.container.clientHeight || window.innerHeight;
      const isMobileSheet = w <= 820;
      const camDir = this.camera.position.clone().normalize();
      const temp = new THREE.Vector3();
      const rightSafeLimit = (isMobileSheet || document.body.classList.contains('panel-collapsed'))
        ? w - 20
        : w - (w <= 1024 ? 344 : 404);
      const topSafeLimit = isMobileSheet ? 172 : 118;
      const bottomSafeLimit = isMobileSheet ? h - 178 : h - 134;

      const visible = [];
      for (const m of this.markers) {
        if (!m.el || !m.worldPos) continue;
        const pointDir = m.worldPos.clone().normalize();
        const facing = pointDir.dot(camDir);

        // 背面隱藏，邊緣柔和淡出
        if (facing < 0.18) {
          m.el.style.opacity = '0';
          m.el.style.pointerEvents = 'none';
          continue;
        }

        temp.copy(m.worldPos).project(this.camera);
        const sx = (temp.x * 0.5 + 0.5) * w;
        const sy = (-temp.y * 0.5 + 0.5) * h;

        // 避開右側教學字卡區、頂部列與底部時間軸
        if (sx < 24 || sx > rightSafeLimit || sy < topSafeLimit || sy > bottomSafeLimit) {
          m.el.style.opacity = '0';
          m.el.style.pointerEvents = 'none';
          continue;
        }

        const alpha = Math.min(1, (facing - 0.18) / 0.24);
        visible.push({ m, sx, sy, alpha, facing });
      }

      // 輕量 2D 標籤防重疊微調（依螢幕 Y 排序後拉開垂直距離）
      const minGapX = isMobileSheet ? 98 : 126;
      const minGapY = isMobileSheet ? 28 : 30;
      visible.sort((a, b) => a.sy - b.sy);
      for (let i = 1; i < visible.length; i++) {
        const cur = visible[i];
        for (let j = 0; j < i; j++) {
          const prev = visible[j];
          if (Math.abs(cur.sx - prev.sx) < minGapX && Math.abs(cur.sy - prev.sy) < minGapY) {
            cur.sy = prev.sy + minGapY + 2;
          }
        }
      }

      for (const item of visible) {
        const { m, sy, alpha, facing } = item;
        let sx = item.sx;
        if (isMobileSheet) {
          const halfW = Math.min(82, (m.el.offsetWidth || 100) * 0.5);
          sx = Math.max(halfW + 8, Math.min(w - halfW - 8, sx));
        }
        m.el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -125%)`;
        m.el.style.opacity = alpha.toFixed(2);
        m.el.style.pointerEvents = alpha > 0.35 ? 'auto' : 'none';
        m.el.style.zIndex = m.id === this.activeMarkerId ? '30' : String(Math.round(facing * 20));
      }
    }

    _animate() {
      requestAnimationFrame(() => this._animate());

      // 柔和自動自轉（拖曳時暫停）
      if (this.autoRotate && !this.isDragging) {
        this.camState.targetLon += 0.045;
      }

      // 阻尼插值
      const lerp = 0.085;
      this.camState.lat += (this.camState.targetLat - this.camState.lat) * lerp;
      this.camState.lon += (this.camState.targetLon - this.camState.lon) * lerp;
      this.camState.dist += (this.camState.targetDist - this.camState.dist) * lerp;

      if (Math.abs(this.viewOffsetX - this.targetViewOffsetX) > 0.2) {
        this.viewOffsetX += (this.targetViewOffsetX - this.viewOffsetX) * 0.12;
        this._applyCameraOffset();
      }

      this._updateCameraFromState();

      // 雲層與星空緩慢流動
      if (this.cloudMesh && this.cloudMesh.visible) {
        this.cloudMesh.rotation.y += 0.00035;
      }
      if (this.starfield) {
        this.starfield.rotation.y += 0.00008;
      }

      // 讓陽光大致從鏡頭右上側照亮，確保使用者轉到哪一洲都清晰明亮
      this.sunLight.position.copy(this.camera.position).multiplyScalar(1.6).add(new THREE.Vector3(4, 6, 3));

      this.renderer.render(this.scene, this.camera);
      this._updateLabels();
    }
  }

  window.TimeGlobeEngine = TimeGlobeEngine;
})();
