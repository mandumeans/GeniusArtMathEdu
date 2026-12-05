/**
 * GeniusArtMathEdu (G.A.M.E.) — Commercial-Grade Playlearning World & Tactile Toddler UI
 * Benchmarks: Lingokids Playlearning™ × Sago Mini Road Trip
 *
 * Key Upgrades:
 *  1. 1024x1024 HD Sprite Sheets (`cars_sheet` + `toys_sheet`, 256x256 per frame) — Razor-sharp at all scales.
 *  2. Eye- & Windshield-Preserving HSV Body Paint Recoloring — Zero `setTint` jaundiced eyes!
 *  3. 100% Tactile Toddler Tool UX in Car Wash (Draggable Soapy Sponge, Water Spray Hose, Bouncy Paint Balloons, Star Decal).
 *  4. Real 3D Bridge Road Girders & Smiling Monster Toy Block Tower in Shape Bridge.
 *  5. Vroomy's Rainbow Honk-Xylophone & Bilingual Parade Concert Stage (Xylophone / Brass Horn / Animal Modes + 100% HD Sprite Cards).
 *  6. 3-Second Hold Parental Gate with Live SVG Ring & STEAM Cognitive Developmental Analytics Modal.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GameUI = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
  'use strict';

  var FONT_STACK = 'Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", "Segoe UI", system-ui, sans-serif';

  var MODE_BG_KEYS = {
    town_hub: 'playworld_bg',
    art_carwash: 'bg_carwash',
    math_fuel: 'bg_fuel',
    math_bridge: 'bg_bridge',
    art_xylophone: 'bg_phonics'
  };

  // Target Hues & RGB Accents for Eye-Preserving HSV Body Recoloring
  var PAINT_SPECS = {
    red: { hue: 356, satScale: 1.05, valScale: 1.0, hex: 0xff4d5a, badgeKo: '새빨간 부릉이!' },
    orange: { hue: 26, satScale: 1.08, valScale: 1.04, hex: 0xff8c2b, badgeKo: '빨강+노랑 = 주황색!' },
    yellow: { hue: 48, satScale: 1.05, valScale: 1.08, hex: 0xffd53d, badgeKo: '샛노란 부릉이!' },
    green: { hue: 134, satScale: 0.98, valScale: 1.02, hex: 0x22c55e, badgeKo: '노랑+파랑 = 초록색!' },
    blue: { hue: 212, satScale: 1.04, valScale: 1.04, hex: 0x3b82f6, badgeKo: '시원한 파란 부릉이!' },
    purple: { hue: 278, satScale: 0.96, valScale: 1.04, hex: 0xa855f7, badgeKo: '빨강+파랑 = 보라색!' },
    rainbow: { hue: 0, satScale: 1.0, valScale: 1.0, hex: 0xff6fd8, badgeKo: '3색 혼합 = 무지개 레이서!' }
  };

  // 100% HD Illustrated Parade Chant Deck (Zero geometric programmer art!)
  var PARADE_CHANT_CARDS = [
    { letter: 'A', pair: 'Aa', wordEn: 'APPLE', wordKo: '아삭아삭 사과', sheet: 'cars_sheet', frame: 9, accent: '#EF4444' },
    { letter: 'B', pair: 'Bb', wordEn: 'BANANA', wordKo: '달콤한 바나나', sheet: 'cars_sheet', frame: 10, accent: '#F59E0B' },
    { letter: 'C', pair: 'Cc', wordEn: 'CAR', wordKo: '부릉부릉 자동차', sheet: 'cars_sheet', frame: 0, accent: '#FF4D5A' },
    { letter: 'D', pair: 'Dd', wordEn: 'DUMP TRUCK', wordKo: '힘센 덤프트럭', sheet: 'cars_sheet', frame: 3, accent: '#EA580C' },
    { letter: 'F', pair: 'Ff', wordEn: 'FIRE TRUCK', wordKo: '용감한 소방차', sheet: 'cars_sheet', frame: 1, accent: '#DC2626' },
    { letter: 'P', pair: 'Pp', wordEn: 'POLICE CAR', wordKo: '출동 경찰차', sheet: 'cars_sheet', frame: 2, accent: '#2563EB' },
    { letter: 'R', pair: 'Rr', wordEn: 'RAINBOW CAR', wordKo: '무지개 레이서', sheet: 'cars_sheet', frame: 4, accent: '#EC4899' },
    { letter: 'S', pair: 'Ss', wordEn: 'STRAWBERRY', wordKo: '새콤달콤 딸기', sheet: 'cars_sheet', frame: 11, accent: '#F43F5E' },
    { letter: 'L', pair: 'Ll', wordEn: 'LUPA', wordKo: '핑크 친구 루파', imageKey: 'lupa_clean', accent: '#EC4899' },
    { letter: 'M', pair: 'Mm', wordEn: 'MOSSI', wordKo: '민트 강아지 모시', imageKey: 'mossi_clean', accent: '#10B981' },
    { letter: 'W', pair: 'Ww', wordEn: 'WHEEL', wordKo: '데구르르 바퀴', sheet: 'cars_sheet', frame: 12, accent: '#0284C7' },
    { letter: 'T', pair: 'Tt', wordEn: 'TROPHY', wordKo: '반짝 별 트로피', sheet: 'cars_sheet', frame: 7, accent: '#D97706' },
    { letter: 'H', pair: 'Hh', wordEn: 'HORN', wordKo: '빵빵 황금 나팔', sheet: 'toys_sheet', frame: 11, accent: '#B45309' },
    { letter: 'X', pair: 'Xx', wordEn: 'XYLOPHONE', wordKo: '딩동댕 실로폰', sheet: 'toys_sheet', frame: 12, accent: '#8B5CF6' },
    { letter: 'Y', pair: 'Yy', wordEn: 'YELLOW DUCK', wordKo: '꽥꽥 노란 오리', sheet: 'toys_sheet', frame: 13, accent: '#EAB308' },
    { letter: 'G', pair: 'Gg', wordEn: 'GIFT BOX', wordKo: '깜짝 선물상자', sheet: 'toys_sheet', frame: 14, accent: '#0D9488' }
  ];

  // Twinkle Twinkle Little Star 14-note guided melody on 0..7 scale
  var TWINKLE_MELODY = [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0];

  var STICKER_META = [
    { id: 'sticker_vroomy_red', nameKo: '빨간 부릉이', nameEn: 'Red Vroomy', frameIdx: 0, voiceKey: 'red_car' },
    { id: 'sticker_fire_truck', nameKo: '용감한 소방차', nameEn: 'Fire Truck', frameIdx: 1, voiceKey: 'fire_truck' },
    { id: 'sticker_police_car', nameKo: '폴리 경찰차', nameEn: 'Police Car', frameIdx: 2, voiceKey: 'police_car' },
    { id: 'sticker_dump_truck', nameKo: '힘센 덤프트럭', nameEn: 'Dump Truck', frameIdx: 3, voiceKey: 'dump_truck' },
    { id: 'sticker_rainbow_racer', nameKo: '무지개 레이서', nameEn: 'Rainbow Racer', frameIdx: 4, voiceKey: 'rainbow_car' },
    { id: 'sticker_lupa_bubble', nameKo: '핑크 루파', nameEn: 'Artist Lupa', singleKey: 'lupa_clean', voiceKey: 'friend_lupa' },
    { id: 'sticker_mossi_smash', nameKo: '강아지 모시', nameEn: 'Hero Mossi', singleKey: 'mossi_clean', voiceKey: 'friend_mossi' },
    { id: 'sticker_bubble_sponge', nameKo: '보글 스펀지', nameEn: 'Bubble Sponge', frameIdx: 5, voiceKey: 'color_blue' },
    { id: 'sticker_paint_palette', nameKo: '무지개 팔레트', nameEn: 'Magic Palette', frameIdx: 6, voiceKey: 'color_rainbow' },
    { id: 'sticker_golden_trophy', nameKo: '별 트로피', nameEn: 'Star Trophy', frameIdx: 7, voiceKey: 'shape_star' },
    { id: 'sticker_fruit_fuel_pump', nameKo: '과일 주유기', nameEn: 'Fruit Pump', frameIdx: 8, voiceKey: 'count_5' },
    { id: 'sticker_happy_apple', nameKo: '방긋 사과', nameEn: 'Happy Apple', frameIdx: 9, voiceKey: 'count_1' },
    { id: 'sticker_sunny_banana', nameKo: '달콤 바나나', nameEn: 'Sunny Banana', frameIdx: 10, voiceKey: 'count_2' },
    { id: 'sticker_sweet_strawberry', nameKo: '새콤 딸기', nameEn: 'Strawberry', frameIdx: 11, voiceKey: 'count_3' },
    { id: 'sticker_circle_wheel', nameKo: '동그라미 바퀴', nameEn: 'Rainbow Wheel', frameIdx: 12, voiceKey: 'shape_circle' },
    { id: 'sticker_star_booster', nameKo: '별빛 부스터', nameEn: 'Star Booster', frameIdx: 15, voiceKey: 'shape_star' }
  ];

  // Oval Asphalt Road Track Parameters matching playworld_bg.png road loop
  var TRACK_CENTER_X = 480;
  var TRACK_CENTER_Y = 392;
  var TRACK_RADIUS_X = 352;
  var TRACK_RADIUS_Y = 82;

  // Grounded Meadow Positions in Town Hub (Standing firmly on grass, NEVER floating on roofs!)
  var LUPA_HOME_POS = { x: 372, y: 300 };
  var MOSSI_HOME_POS = { x: 588, y: 300 };

  var appState = null;
  var activeScene = null;
  var popupTimer = null;
  var croppedFrameDataUris = {};
  var croppedToyDataUris = {};
  var rawCarsSheetImage = null;
  var paintedCarTexCache = {};

  function getTypes() {
    return typeof window !== 'undefined' && window.GameTypes ? window.GameTypes : null;
  }

  function getEngine() {
    return typeof window !== 'undefined' && window.GameEngine ? window.GameEngine : null;
  }

  function getAudio() {
    return typeof window !== 'undefined' && window.GameAudio ? window.GameAudio : null;
  }

  function getTrackPoint(theta) {
    return {
      x: TRACK_CENTER_X + TRACK_RADIUS_X * Math.cos(theta),
      y: TRACK_CENTER_Y + TRACK_RADIUS_Y * Math.sin(theta)
    };
  }

  function normalizeAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  // =========================================================================
  // Eye- & Windshield-Preserving HSV Body Paint Recolor Engine
  // =========================================================================
  function rgbToHsv(r, g, b) {
    var rf = r / 255;
    var gf = g / 255;
    var bf = b / 255;
    var max = Math.max(rf, gf, bf);
    var min = Math.min(rf, gf, bf);
    var d = max - min;
    var h = 0;
    var s = max === 0 ? 0 : d / max;
    var v = max;

    if (d !== 0) {
      if (max === rf) {
        h = ((gf - bf) / d) % 6;
      } else if (max === gf) {
        h = (bf - rf) / d + 2;
      } else {
        h = (rf - gf) / d + 4;
      }
      h *= 60;
      if (h < 0) h += 360;
    }
    return [h, s, v];
  }

  function hsvToRgb(h, s, v) {
    var c = v * s;
    var x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    var m = v - c;
    var r1 = 0, g1 = 0, b1 = 0;
    if (h < 60) { r1 = c; g1 = x; b1 = 0; }
    else if (h < 120) { r1 = x; g1 = c; b1 = 0; }
    else if (h < 180) { r1 = 0; g1 = c; b1 = x; }
    else if (h < 240) { r1 = 0; g1 = x; b1 = c; }
    else if (h < 300) { r1 = x; g1 = 0; b1 = c; }
    else { r1 = c; g1 = 0; b1 = x; }
    return [
      Math.round(Math.max(0, Math.min(255, (r1 + m) * 255))),
      Math.round(Math.max(0, Math.min(255, (g1 + m) * 255))),
      Math.round(Math.max(0, Math.min(255, (b1 + m) * 255)))
    ];
  }

  function getOrCreatePaintedCarTexture(scene, variantFrameIdx, paintColor) {
    if (!scene || !rawCarsSheetImage || typeof document === 'undefined') return null;
    if (!paintColor || paintColor === 'rainbow') return null;

    var cacheKey = 'car_painted_' + variantFrameIdx + '_' + paintColor;
    if (paintedCarTexCache[cacheKey] && scene.textures.exists(cacheKey)) {
      return cacheKey;
    }

    var spec = PAINT_SPECS[paintColor];
    if (!spec) return null;

    var fw = 256;
    var fh = 256;
    var col = variantFrameIdx % 4;
    var row = Math.floor(variantFrameIdx / 4);

    var canvas = document.createElement('canvas');
    canvas.width = fw;
    canvas.height = fh;
    var ctx = canvas.getContext('2d');
    ctx.drawImage(rawCarsSheetImage, col * fw, row * fh, fw, fh, 0, 0, fw, fh);

    var imgData = ctx.getImageData(0, 0, fw, fh);
    var d = imgData.data;

    for (var i = 0; i < d.length; i += 4) {
      var a = d[i + 3];
      if (a < 25) continue;

      var r = d[i];
      var g = d[i + 1];
      var b = d[i + 2];
      var hsv = rgbToHsv(r, g, b);
      var h = hsv[0];
      var s = hsv[1];
      var v = hsv[2];

      // Preserve dark outlines, black pupils, gray tires & rims, and white eye/tooth highlights!
      if (v < 0.27 || s < 0.28) continue;

      // Preserve light-cyan/ice-blue windshield area around Vroomy's eyes!
      if (h >= 178 && h <= 216 && v > 0.68 && s < 0.62) continue;

      // Preserve warm pale yellow headlights on red cars (small high-value yellow-white spots)
      if (variantFrameIdx <= 1 && h >= 36 && h <= 62 && v > 0.88 && s < 0.65) continue;

      var newS = Math.min(0.96, s * spec.satScale);
      var newV = Math.min(1.0, v * spec.valScale);
      var rgb = hsvToRgb(spec.hue, newS, newV);
      d[i] = rgb[0];
      d[i + 1] = rgb[1];
      d[i + 2] = rgb[2];
    }

    ctx.putImageData(imgData, 0, 0);
    if (scene.textures.exists(cacheKey)) {
      scene.textures.remove(cacheKey);
    }
    scene.textures.addCanvas(cacheKey, canvas);
    paintedCarTexCache[cacheKey] = true;
    return cacheKey;
  }

  function drawRoundedCard(scene, x, y, w, h, radius, fillHex, fillAlpha, strokeHex, strokeWidth) {
    var g = scene.add.graphics();
    g.fillStyle(0x0f172a, 0.14);
    g.fillRoundedRect(x - w / 2, y - h / 2 + 5, w, h, radius);
    g.fillStyle(fillHex, typeof fillAlpha === 'number' ? fillAlpha : 0.96);
    g.fillRoundedRect(x - w / 2, y - h / 2, w, h, radius);
    if (strokeWidth && strokeWidth > 0) {
      g.lineStyle(strokeWidth, strokeHex || 0xffffff, 1);
      g.strokeRoundedRect(x - w / 2, y - h / 2, w, h, radius);
    }
    return g;
  }

  function showBilingualToast(enText, koText) {
    if (typeof document === 'undefined') return;
    var el = document.getElementById('bilingual-popup');
    if (!el) return;
    var enNode = el.querySelector('.pop-en');
    var koNode = el.querySelector('.pop-ko');
    if (enNode) enNode.textContent = enText || 'Vroom Vroom!';
    if (koNode) koNode.textContent = koText || '부릉부릉!';
    el.classList.add('show');
    if (popupTimer) clearTimeout(popupTimer);
    popupTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 1750);
  }

  function applyDomJellyBounce(el) {
    if (!el) return;
    el.classList.remove('jelly-bounce');
    void el.offsetWidth;
    el.classList.add('jelly-bounce');
  }

  function updateParentalReportDom() {
    if (typeof document === 'undefined' || !appState) return;
    var starsEl = document.getElementById('report-stars-val');
    if (starsEl) starsEl.textContent = String(appState.stars);

    var stickersEl = document.getElementById('report-stickers-val');
    if (stickersEl) stickersEl.textContent = appState.unlockedStickers.length + ' / 16';

    var stepsEl = document.getElementById('report-steps-val');
    if (stepsEl) stepsEl.textContent = appState.stepCount + '회';

    var m = appState.eduMetrics || {};
    var domains = [
      { valId: 'metric-art-val', barId: 'metric-art-bar', val: m.artColorScore || 0, unit: ' pt', cap: 60 },
      { valId: 'metric-math-val', barId: 'metric-math-bar', val: m.mathCountScore || 0, unit: ' pt', cap: 60 },
      { valId: 'metric-shape-val', barId: 'metric-shape-bar', val: m.shapeLogicScore || 0, unit: ' pt', cap: 60 },
      { valId: 'metric-bilingual-val', barId: 'metric-bilingual-bar', val: m.bilingualWords || 0, unit: ' 단어', cap: 80 },
      { valId: 'metric-motor-val', barId: 'metric-motor-bar', val: m.fineMotorTaps || 0, unit: ' 회', cap: 100 }
    ];
    domains.forEach(function (d) {
      var vNode = document.getElementById(d.valId);
      var bNode = document.getElementById(d.barId);
      if (vNode) vNode.textContent = d.val + d.unit;
      if (bNode) {
        var pct = Math.max(12, Math.min(100, Math.round((d.val / d.cap) * 100)));
        bNode.style.width = pct + '%';
      }
    });

    var cs = appState.characterStats || {};
    var lNode = document.getElementById('affinity-lupa');
    var mNode = document.getElementById('affinity-mossi');
    var vNode = document.getElementById('affinity-vroomy');
    if (lNode && cs.lupa) lNode.textContent = '루파 교감: ' + cs.lupa.taps + '회';
    if (mNode && cs.mossi) mNode.textContent = '모시 교감: ' + cs.mossi.taps + '회';
    if (vNode && cs.vroomy) vNode.textContent = '부릉이 교감: ' + cs.vroomy.taps + '회';
  }

  function syncHudFromState() {
    if (typeof document === 'undefined' || !appState) return;
    var starCountEl = document.getElementById('star-count-val');
    if (starCountEl) starCountEl.textContent = String(appState.stars);

    var focusEl = document.getElementById('focus-gauge-val');
    if (focusEl) focusEl.textContent = String(appState.focusGauge || 100) + '%';

    var stickerCountEl = document.getElementById('sticker-count-val');
    if (stickerCountEl) {
      stickerCountEl.textContent = appState.unlockedStickers.length + '/16';
    }

    var modeBtns = document.querySelectorAll('.mode-giant-btn');
    for (var i = 0; i < modeBtns.length; i++) {
      var btn = modeBtns[i];
      var m = btn.getAttribute('data-mode');
      if (m === appState.mode) btn.classList.add('active');
      else btn.classList.remove('active');
    }

    var carBtns = document.querySelectorAll('.car-chip-btn');
    for (var j = 0; j < carBtns.length; j++) {
      var cBtn = carBtns[j];
      var v = cBtn.getAttribute('data-variant');
      if (v === appState.selectedCarVariant) cBtn.classList.add('active');
      else cBtn.classList.remove('active');
    }

    var stickerModal = document.getElementById('sticker-book-modal');
    if (stickerModal) {
      if (appState.stickerBookOpen) {
        stickerModal.classList.remove('hidden');
        renderStickerBookGrid();
      } else {
        stickerModal.classList.add('hidden');
      }
    }

    var parentModal = document.getElementById('parental-report-modal');
    if (parentModal) {
      if (appState.parentalReportOpen) {
        updateParentalReportDom();
        parentModal.classList.remove('hidden');
      } else {
        parentModal.classList.add('hidden');
      }
    }
  }

  function dispatchAction(action, options) {
    var opts = options || {};
    var Engine = getEngine();
    var Audio = getAudio();
    if (!Engine) return null;
    if (!appState) appState = Engine.createInitialState();

    appState = Engine.dispatch(appState, action);
    syncHudFromState();

    if (opts.silent || action.type === 'TAP_WORLD') {
      return appState;
    }

    if (appState.lastEvent) {
      showBilingualToast(appState.lastEvent.messageEn, appState.lastEvent.messageKo);
      if (Audio && appState.lastEvent.voiceKey) {
        Audio.speakByKey(appState.lastEvent.voiceKey);
      }
    }
    return appState;
  }

  function prepareHudThumbnails(carsImg, toysImg) {
    if (typeof document === 'undefined') return;
    var fw = 256;

    if (carsImg) {
      rawCarsSheetImage = carsImg;
      for (var i = 0; i < 16; i++) {
        var col = i % 4;
        var row = Math.floor(i / 4);
        var c = document.createElement('canvas');
        c.width = 96;
        c.height = 96;
        c.getContext('2d').drawImage(carsImg, col * fw, row * fw, fw, fw, 0, 0, 96, 96);
        croppedFrameDataUris[i] = c.toDataURL('image/png');
      }
    }

    if (toysImg) {
      for (var t = 0; t < 16; t++) {
        var tCol = t % 4;
        var tRow = Math.floor(t / 4);
        var tc = document.createElement('canvas');
        tc.width = 96;
        tc.height = 96;
        tc.getContext('2d').drawImage(toysImg, tCol * fw, tRow * fw, fw, fw, 0, 0, 96, 96);
        croppedToyDataUris[t] = tc.toDataURL('image/png');
      }
    }

    var variantFrameMap = {
      red_sport: 0,
      fire_truck: 1,
      police_car: 2,
      dump_truck: 3,
      rainbow_racer: 4
    };
    var carBtns = document.querySelectorAll('.car-chip-btn');
    for (var j = 0; j < carBtns.length; j++) {
      var btn = carBtns[j];
      var v = btn.getAttribute('data-variant');
      var fIdx = variantFrameMap[v];
      if (typeof fIdx === 'number' && croppedFrameDataUris[fIdx]) {
        btn.innerHTML = '<img src="' + croppedFrameDataUris[fIdx] + '" alt="' + v + '" />';
      }
    }

    var dockSlots = document.querySelectorAll('.mode-giant-btn .mode-icon-slot');
    for (var k = 0; k < dockSlots.length; k++) {
      var slot = dockSlots[k];
      var carFrameAttr = slot.getAttribute('data-frame');
      var toyFrameAttr = slot.getAttribute('data-toy-frame');
      if (carFrameAttr !== null) {
        var cIdx = parseInt(carFrameAttr, 10);
        if (!isNaN(cIdx) && croppedFrameDataUris[cIdx]) {
          slot.innerHTML = '<img src="' + croppedFrameDataUris[cIdx] + '" alt="" />';
        }
      } else if (toyFrameAttr !== null) {
        var tIdx = parseInt(toyFrameAttr, 10);
        if (!isNaN(tIdx) && croppedToyDataUris[tIdx]) {
          slot.innerHTML = '<img src="' + croppedToyDataUris[tIdx] + '" alt="" />';
        }
      }
    }
  }

  function spawnStickerInSandboxAndWorld(item) {
    var Audio = getAudio();
    var bundle = window.SnowmanAssetBundle;
    var imgSrc = null;
    if (item.singleKey && bundle && bundle.PNG_TEXTURES[item.singleKey]) {
      imgSrc = bundle.PNG_TEXTURES[item.singleKey].dataUri;
    } else if (typeof item.frameIdx === 'number' && croppedFrameDataUris[item.frameIdx]) {
      imgSrc = croppedFrameDataUris[item.frameIdx];
    }

    var stage = typeof document !== 'undefined' ? document.getElementById('sticker-sandbox-stage') : null;
    if (stage && imgSrc) {
      var rect = stage.getBoundingClientRect();
      var sx = 65 + Math.random() * Math.max(120, (rect.width || 480) - 130);
      var sy = 56 + Math.random() * 82;

      var stEl = document.createElement('img');
      stEl.className = 'placed-sandbox-sticker';
      stEl.src = imgSrc;
      stEl.alt = item.nameEn;
      stEl.style.left = sx + 'px';
      stEl.style.top = sy + 'px';

      var isDragging = false;
      stEl.addEventListener('pointerdown', function (e) {
        e.stopPropagation();
        isDragging = true;
        try { stEl.setPointerCapture(e.pointerId); } catch (err) {}
        if (Audio) {
          Audio.playPop();
          Audio.speakSimpleWord(item.nameEn, item.nameKo);
        }
        showBilingualToast(item.nameEn.toUpperCase(), item.nameKo);
      });
      stEl.addEventListener('pointermove', function (e) {
        if (!isDragging) return;
        var r = stage.getBoundingClientRect();
        stEl.style.left = Math.max(28, Math.min(r.width - 28, e.clientX - r.left)) + 'px';
        stEl.style.top = Math.max(28, Math.min(r.height - 28, e.clientY - r.top)) + 'px';
      });
      stEl.addEventListener('pointerup', function () {
        isDragging = false;
      });
      stage.appendChild(stEl);
    }

    if (activeScene && activeScene.spawnInteractiveWorldSticker) {
      activeScene.spawnInteractiveWorldSticker(item);
    }
  }

  function clearAllPlacedStickers() {
    var stage = typeof document !== 'undefined' ? document.getElementById('sticker-sandbox-stage') : null;
    if (stage) {
      var nodes = stage.querySelectorAll('.placed-sandbox-sticker');
      for (var i = 0; i < nodes.length; i++) nodes[i].remove();
    }
    if (activeScene && activeScene.placedWorldStickersContainer) {
      activeScene.placedWorldStickersContainer.removeAll(true);
    }
  }

  function renderStickerBookGrid() {
    if (typeof document === 'undefined' || !appState) return;
    var grid = document.getElementById('sticker-grid');
    if (!grid) return;
    var bundle = window.SnowmanAssetBundle;
    var Audio = getAudio();
    var Types = getTypes();
    grid.innerHTML = '';

    STICKER_META.forEach(function (item) {
      var isUnlocked = appState.unlockedStickers.indexOf(item.id) !== -1;
      var cell = document.createElement('div');
      cell.className = 'sticker-cell ' + (isUnlocked ? 'unlocked' : 'locked');

      var img = document.createElement('img');
      img.className = 'sticker-thumb';
      if (item.singleKey && bundle && bundle.PNG_TEXTURES[item.singleKey]) {
        img.src = bundle.PNG_TEXTURES[item.singleKey].dataUri;
      } else if (typeof item.frameIdx === 'number' && croppedFrameDataUris[item.frameIdx]) {
        img.src = croppedFrameDataUris[item.frameIdx];
      }
      img.alt = item.nameKo;

      var label = document.createElement('div');
      label.className = 'sticker-name';
      label.textContent = isUnlocked ? (item.nameKo) : '터치해서 열기';

      cell.appendChild(img);
      cell.appendChild(label);

      cell.addEventListener('pointerdown', function () {
        applyDomJellyBounce(cell);
        if (!isUnlocked && Types) {
          dispatchAction({ type: Types.ACTIONS.OPEN_GIFT_STICKER, stickerId: item.id }, { silent: true });
          if (Audio) Audio.playFanfare();
          renderStickerBookGrid();
        }
        spawnStickerInSandboxAndWorld(item);
        if (Audio) {
          Audio.playPop();
          Audio.speakSimpleWord(item.nameEn, item.nameKo);
        }
        showBilingualToast(item.nameEn.toUpperCase(), item.nameKo);
      });

      grid.appendChild(cell);
    });
  }

  // =========================================================================
  // PHASER 3 SCENES (HD Textures + 5 Commercial Playlearning Worlds)
  // =========================================================================
  function createPhaserScenes() {
    if (typeof Phaser === 'undefined') return [];

    var BootScene = new Phaser.Class({
      Extends: Phaser.Scene,
      initialize: function BootScene() {
        Phaser.Scene.call(this, { key: 'BootScene' });
      },
      create: function () {
        var scene = this;
        var bundle = window.SnowmanAssetBundle;
        if (!bundle || !bundle.PNG_TEXTURES) {
          scene.scene.start('PlayWorldScene');
          return;
        }
        var singleKeys = [
          'lupa_clean',
          'mossi_clean',
          'playworld_bg',
          'bg_carwash',
          'bg_fuel',
          'bg_bridge',
          'bg_phonics'
        ].filter(function (k) {
          return Boolean(bundle.PNG_TEXTURES[k]);
        });

        var loaded = 0;
        singleKeys.forEach(function (key) {
          var img = new Image();
          img.onload = function () {
            if (!scene.textures.exists(key)) {
              scene.textures.addImage(key, img);
            }
            loaded += 1;
            if (loaded === singleKeys.length) {
              var carsImg = new Image();
              carsImg.onload = function () {
                if (!scene.textures.exists('cars_sheet')) {
                  scene.textures.addSpriteSheet('cars_sheet', carsImg, {
                    frameWidth: bundle.ATLAS_CONFIG.frameWidth,
                    frameHeight: bundle.ATLAS_CONFIG.frameHeight
                  });
                }
                if (bundle.PNG_TEXTURES.toys_spritesheet_clean) {
                  var toysImg = new Image();
                  toysImg.onload = function () {
                    if (!scene.textures.exists('toys_sheet')) {
                      scene.textures.addSpriteSheet('toys_sheet', toysImg, {
                        frameWidth: (bundle.TOYS_ATLAS_CONFIG || bundle.ATLAS_CONFIG).frameWidth,
                        frameHeight: (bundle.TOYS_ATLAS_CONFIG || bundle.ATLAS_CONFIG).frameHeight
                      });
                    }
                    prepareHudThumbnails(carsImg, toysImg);
                    scene.scene.start('PlayWorldScene');
                  };
                  toysImg.src = bundle.PNG_TEXTURES.toys_spritesheet_clean.dataUri;
                } else {
                  prepareHudThumbnails(carsImg, null);
                  scene.scene.start('PlayWorldScene');
                }
              };
              carsImg.src = bundle.PNG_TEXTURES.cars_spritesheet_clean.dataUri;
            }
          };
          img.src = bundle.PNG_TEXTURES[key].dataUri;
        });
      }
    });

    var PlayWorldScene = new Phaser.Class({
      Extends: Phaser.Scene,
      initialize: function PlayWorldScene() {
        Phaser.Scene.call(this, { key: 'PlayWorldScene' });
      },
      create: function () {
        var scene = this;
        activeScene = scene;
        var Types = getTypes();
        var Audio = getAudio();

        scene.input.addPointer(3);
        scene.lastInputTime = scene.time.now;

        scene.trackAngle = Math.PI * 0.52;
        scene.targetTrackAngle = null;
        scene.trackBoostTimer = 0;
        scene.lastDustTime = 0;
        scene.isJumpingRamp = false;
        scene.jumpOffsetY = 0;
        scene.passengerId = null;
        scene.isBoardingAnim = false;
        scene.townCollectibles = [];
        scene.melodyCursor = 0;

        // Fullscreen Dynamic World Background
        scene.bgImage = scene.add.image(480, 270, 'playworld_bg');
        scene.bgImage.setDisplaySize(960, 540);
        scene.bgImage.setDepth(1);

        scene.stageBackdropContainer = scene.add.container(0, 0).setDepth(6);
        scene.roadFxContainer = scene.add.container(0, 0).setDepth(12);
        scene.modeContainer = scene.add.container(0, 0).setDepth(20);
        scene.carOverlayContainer = scene.add.container(0, 0).setDepth(42);
        scene.foregroundFxContainer = scene.add.container(0, 0).setDepth(52);
        scene.placedWorldStickersContainer = scene.add.container(0, 0).setDepth(68);

        // Grounded Lupa & Mossi Containers with Soft Contact Shadows
        scene.lupaContainer = scene.add.container(LUPA_HOME_POS.x, LUPA_HOME_POS.y).setDepth(24);
        scene.lupaShadow = scene.add.ellipse(0, -3, 72, 18, 0x0f172a, 0.24);
        scene.lupa = scene.add.image(0, 0, 'lupa_clean').setOrigin(0.5, 0.95).setDisplaySize(98, 98);
        scene.lupaContainer.add([scene.lupaShadow, scene.lupa]);

        scene.lupa.setInteractive({ useHandCursor: true });
        scene.lupa.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          if (Audio) Audio.playGiggle();
          if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'lupa' });

          if (appState && appState.mode === 'town_hub') {
            scene.animateCharacterBoarding('lupa');
          } else {
            scene.playGroundedCharacterBounce(scene.lupa);
            scene.spawnBubbleBurst(scene.lupaContainer.x, scene.lupaContainer.y - 52, 6);
          }
        });

        scene.mossiContainer = scene.add.container(MOSSI_HOME_POS.x, MOSSI_HOME_POS.y).setDepth(24);
        scene.mossiShadow = scene.add.ellipse(0, -3, 74, 18, 0x0f172a, 0.24);
        scene.mossi = scene.add.image(0, 0, 'mossi_clean').setOrigin(0.5, 0.95).setDisplaySize(98, 98).setFlipX(true);
        scene.mossiContainer.add([scene.mossiShadow, scene.mossi]);

        scene.mossi.setInteractive({ useHandCursor: true });
        scene.mossi.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          if (Audio) Audio.playHonk();
          if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'mossi' });

          if (appState && appState.mode === 'town_hub') {
            scene.animateCharacterBoarding('mossi');
          } else {
            scene.playGroundedCharacterBounce(scene.mossi);
            scene.spawnStarburst(scene.mossiContainer.x, scene.mossiContainer.y - 52, 6);
          }
        });

        // Alive Squash-Breathing Idle Motion
        scene.tweens.add({
          targets: [scene.lupa, scene.mossi],
          displayHeight: { from: 98, to: 93 },
          displayWidth: { from: 98, to: 103 },
          angle: { from: -3.2, to: 3.2 },
          duration: 720,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });

        scene.lupaAnchorX = LUPA_HOME_POS.x;
        scene.mossiAnchorX = MOSSI_HOME_POS.x;

        scene.time.addEvent({
          delay: 2600,
          loop: true,
          callback: function () {
            if (!scene.lupaContainer || !scene.mossiContainer) return;
            if (scene.lupaContainer.visible && !scene.isBoardingAnim) {
              var walkL = Phaser.Math.Between(-18, 18);
              scene.lupa.setFlipX(walkL < 0);
              scene.tweens.add({
                targets: scene.lupaContainer,
                x: Phaser.Math.Clamp(scene.lupaAnchorX + walkL, 58, 902),
                duration: 680,
                ease: 'Sine.easeInOut'
              });
            }
            if (scene.mossiContainer.visible && !scene.isBoardingAnim) {
              var walkM = Phaser.Math.Between(-18, 18);
              scene.mossi.setFlipX(walkM < 0);
              scene.tweens.add({
                targets: scene.mossiContainer,
                x: Phaser.Math.Clamp(scene.mossiAnchorX + walkM, 58, 902),
                duration: 680,
                ease: 'Sine.easeInOut'
              });
            }
          }
        });

        // Main Hero Vehicle Container (Vroomy)
        scene.vroomyContainer = scene.add.container(480, 474).setDepth(35);
        scene.vroomyShadow = scene.add.ellipse(0, 38, 132, 28, 0x0f172a, 0.28);
        scene.nitroFlameOuter = scene.add.ellipse(62, 16, 42, 17, 0xff4d5a, 0.88).setVisible(false);
        scene.nitroFlameInner = scene.add.ellipse(52, 16, 25, 9, 0xffd53d, 0.96).setVisible(false);
        scene.passengerSprite = scene.add.image(6, -26, 'mossi_clean').setDisplaySize(60, 60).setVisible(false);
        scene.vroomy = scene.add.sprite(0, 0, 'cars_sheet', 0).setDisplaySize(138, 138);
        scene.vroomyDecalBadge = scene.add.sprite(-28, 14, 'cars_sheet', 15).setDisplaySize(28, 28).setVisible(false);

        scene.vroomyContainer.add([
          scene.vroomyShadow,
          scene.nitroFlameOuter,
          scene.nitroFlameInner,
          scene.passengerSprite,
          scene.vroomy,
          scene.vroomyDecalBadge
        ]);

        scene.vroomy.setInteractive({ useHandCursor: true });
        scene.vroomy.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          if (appState && appState.mode === 'art_carwash') {
            scene.playSquashStretch(scene.vroomy, 232, 232);
            if (Audio) Audio.playHonk();
          } else {
            scene.activateTurboAndJump();
          }
          if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' });
        });

        // Soft Glowing Concentric Guide Halo (Replaces ugly OS `👆` emoji!)
        scene.guideHalo = scene.add.container(480, 380).setDepth(92).setAlpha(0);
        var haloOuter = scene.add.circle(0, 0, 32, 0xfef08a, 0.22).setStrokeStyle(3.5, 0xfbbf24, 0.9);
        var haloInner = scene.add.circle(0, 0, 14, 0xffffff, 0.72);
        scene.guideHalo.add([haloOuter, haloInner]);

        scene.input.on('pointerdown', function (pointer) {
          scene.lastInputTime = scene.time.now;
          scene.hideFingerHint();
          if (Audio) Audio.startHappyBgm();
          scene.spawnTouchRipple(pointer.x, pointer.y);

          if (appState && appState.mode === 'town_hub') {
            if (pointer.y > 40 && pointer.y < 525) {
              scene.steerVroomyAlongTrackTo(pointer.x, pointer.y);
            }
          }
        });

        scene.input.on('pointermove', function (pointer) {
          if (!pointer.isDown) return;
          scene.lastInputTime = scene.time.now;
          if (!scene.lastTrailTime || scene.time.now - scene.lastTrailTime > 80) {
            scene.lastTrailTime = scene.time.now;
            scene.spawnRainbowTrailDot(pointer.x, pointer.y);
          }

          if (appState && appState.mode === 'town_hub') {
            if (pointer.y > 240 && pointer.y < 485) {
              scene.steerVroomyAlongTrackTo(pointer.x, pointer.y);
            }
          } else if (appState && appState.mode === 'art_xylophone') {
            scene.checkXylophoneGlissando(pointer.x, pointer.y);
          }
        });

        scene.renderActiveMode(appState ? appState.mode : 'town_hub');
      },

      update: function (time, delta) {
        if (time - this.lastInputTime > 4800 && this.guideHalo.alpha === 0) {
          this.showFingerHint();
        }
        if (appState && appState.mode === 'town_hub') {
          this.updateTownTrackDriving(time, delta);
        }
      },

      showFingerHint: function () {
        if (!this.guideHalo) return;
        var tx = this.vroomyContainer ? this.vroomyContainer.x : 480;
        var ty = this.vroomyContainer ? this.vroomyContainer.y : 380;
        if (this.hintTarget && this.hintTarget.active) {
          tx = this.hintTarget.x;
          ty = this.hintTarget.y;
        }
        this.guideHalo.setPosition(tx, ty).setScale(0.85).setAlpha(0.92);
        this.tweens.killTweensOf(this.guideHalo);
        this.tweens.add({
          targets: this.guideHalo,
          scale: 1.25,
          alpha: 0.35,
          duration: 750,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });
      },

      hideFingerHint: function () {
        if (!this.guideHalo) return;
        this.tweens.killTweensOf(this.guideHalo);
        this.guideHalo.setAlpha(0);
      },

      animateCharacterBoarding: function (charId) {
        var scene = this;
        var Audio = getAudio();
        if (scene.isBoardingAnim) return;

        var targetContainer = charId === 'lupa' ? scene.lupaContainer : scene.mossiContainer;
        var homePos = charId === 'lupa' ? LUPA_HOME_POS : MOSSI_HOME_POS;
        var texKey = charId === 'lupa' ? 'lupa_clean' : 'mossi_clean';

        if (scene.passengerId === charId) {
          scene.EjectCurrentPassenger();
          return;
        }
        if (scene.passengerId && scene.passengerId !== charId) {
          scene.EjectCurrentPassenger();
        }

        scene.isBoardingAnim = true;
        targetContainer.setVisible(false);

        var jumper = scene.add.image(homePos.x, homePos.y - 44, texKey).setDisplaySize(96, 96).setDepth(90);
        scene.spawnShockwaveRing(homePos.x, homePos.y - 20, 0xffd53d);
        if (Audio) Audio.playPop();

        scene.tweens.add({
          targets: jumper,
          x: scene.vroomyContainer.x,
          y: scene.vroomyContainer.y - 74,
          scaleX: 0.7,
          scaleY: 0.7,
          duration: 220,
          ease: 'Quad.easeOut',
          onComplete: function () {
            scene.tweens.add({
              targets: jumper,
              x: scene.vroomyContainer.x,
              y: scene.vroomyContainer.y - 26,
              duration: 130,
              ease: 'Cubic.easeIn',
              onComplete: function () {
                jumper.destroy();
                scene.passengerId = charId;
                scene.passengerSprite.setTexture(texKey).setDisplaySize(60, 60).setVisible(true);
                scene.playSquashStretch(scene.vroomy, 138, 138);
                scene.spawnShockwaveRing(scene.vroomyContainer.x, scene.vroomyContainer.y, 0x4cd964);
                scene.trackBoostTimer = 2200;
                scene.isBoardingAnim = false;
              }
            });
          }
        });
      },

      EjectCurrentPassenger: function () {
        var scene = this;
        if (!scene.passengerId) return;
        var prevId = scene.passengerId;
        scene.passengerId = null;
        scene.passengerSprite.setVisible(false);

        var prevContainer = prevId === 'lupa' ? scene.lupaContainer : scene.mossiContainer;
        var prevHome = prevId === 'lupa' ? LUPA_HOME_POS : MOSSI_HOME_POS;
        var prevTex = prevId === 'lupa' ? 'lupa_clean' : 'mossi_clean';

        var flyer = scene.add.image(scene.vroomyContainer.x, scene.vroomyContainer.y - 24, prevTex)
          .setDisplaySize(62, 62)
          .setDepth(89);

        scene.tweens.add({
          targets: flyer,
          x: prevHome.x,
          y: prevHome.y - 44,
          displayWidth: 98,
          displayHeight: 98,
          duration: 290,
          ease: 'Back.easeOut',
          onComplete: function () {
            flyer.destroy();
            prevContainer.setPosition(prevHome.x, prevHome.y).setVisible(true).setAlpha(1);
            scene.playGroundedCharacterBounce(prevId === 'lupa' ? scene.lupa : scene.mossi);
          }
        });
      },

      boardPassenger: function (charId) {
        this.animateCharacterBoarding(charId);
      },

      playGroundedCharacterBounce: function (charImg) {
        if (!charImg || !charImg.scene) return;
        this.tweens.killTweensOf(charImg);
        charImg.y = 0;
        this.tweens.add({
          targets: charImg,
          y: -22,
          duration: 165,
          yoyo: true,
          ease: 'Quad.easeOut',
          onComplete: function () {
            charImg.y = 0;
          }
        });
      },

      setCharacterAnchors: function (lx, ly, mx, my) {
        this.lupaAnchorX = lx;
        this.mossiAnchorX = mx;
        this.tweens.killTweensOf(this.lupaContainer);
        this.tweens.killTweensOf(this.mossiContainer);
        this.lupaContainer.setPosition(lx, ly);
        this.mossiContainer.setPosition(mx, my);
        this.lupa.y = 0;
        this.mossi.y = 0;
      },

      playSquashStretch: function (target, baseW, baseH) {
        if (!target || !target.scene) return;
        var w = baseW || target.displayWidth || 128;
        var h = baseH || target.displayHeight || 128;
        target.setDisplaySize(w * 1.15, h * 0.86);
        this.tweens.add({
          targets: target,
          displayWidth: w,
          displayHeight: h,
          duration: 260,
          ease: 'Back.easeOut'
        });
      },

      spawnTouchRipple: function (x, y) {
        var ring = this.add.circle(x, y, 10).setStrokeStyle(3, 0xffffff, 0.8).setDepth(99);
        this.tweens.add({
          targets: ring,
          radius: 42,
          alpha: 0,
          duration: 250,
          ease: 'Quad.easeOut',
          onComplete: function () { ring.destroy(); }
        });
      },

      spawnRainbowTrailDot: function (x, y) {
        var cols = [0xff4d5a, 0xffd53d, 0x4cd964, 0x38bdf8, 0xa855f7];
        var dot = this.add.circle(x, y, 6, cols[Math.floor(Math.random() * cols.length)], 0.65).setDepth(98);
        this.tweens.add({
          targets: dot,
          scale: 0.15,
          alpha: 0,
          duration: 240,
          onComplete: function () { dot.destroy(); }
        });
      },

      spawnStarburst: function (x, y, count) {
        var palette = [0xffd53d, 0xff8c2b, 0x4cd964, 0x3b9eff, 0xf472b6];
        var n = Math.min(count || 6, 8);
        for (var i = 0; i < n; i++) {
          var angle = (Math.PI * 2 * i) / n;
          var star = this.add.star(x, y, 5, 5, 10, palette[i % palette.length]).setDepth(99);
          this.tweens.add({
            targets: star,
            x: x + Math.cos(angle) * 48,
            y: y + Math.sin(angle) * 48,
            scale: 0.2,
            alpha: 0,
            duration: 320,
            ease: 'Quad.easeOut',
            onComplete: function () { star.destroy(); }
          });
        }
      },

      spawnBubbleBurst: function (x, y, count) {
        var n = Math.min(count || 6, 9);
        var hasToyBubble = this.textures.exists('toys_sheet');
        for (var i = 0; i < n; i++) {
          var bx = x + Phaser.Math.Between(-42, 42);
          var by = y + Phaser.Math.Between(-24, 24);
          var sz = Phaser.Math.Between(24, 44);
          var b = hasToyBubble
            ? this.add.sprite(bx, by, 'toys_sheet', 15).setDisplaySize(sz, sz).setAlpha(0.9)
            : this.add.circle(bx, by, sz / 2, 0xe0f2fe, 0.8).setStrokeStyle(2.5, 0xffffff, 0.95);
          b.setDepth(99);
          this.tweens.add({
            targets: b,
            y: by - Phaser.Math.Between(32, 68),
            alpha: 0,
            duration: 460,
            onComplete: function () { b.destroy(); }
          });
        }
      },

      spawnShockwaveRing: function (x, y, colorHex) {
        var ring = this.add.circle(x, y, 14).setStrokeStyle(4, colorHex || 0xffd53d, 0.82).setDepth(98);
        this.tweens.add({
          targets: ring,
          radius: 62,
          alpha: 0,
          duration: 290,
          ease: 'Quad.easeOut',
          onComplete: function () { ring.destroy(); }
        });
      },

      spawnConfettiShower: function () {
        var palette = [0xff4d5a, 0xffd53d, 0x4cd964, 0x3b9eff, 0xa55eea, 0xf472b6];
        for (var i = 0; i < 22; i++) {
          var sx = Phaser.Math.Between(120, 840);
          var sy = Phaser.Math.Between(-30, 0);
          var piece = this.add.rectangle(sx, sy, 11, 15, palette[i % palette.length]).setDepth(105);
          this.tweens.add({
            targets: piece,
            y: Phaser.Math.Between(420, 520),
            x: sx + Phaser.Math.Between(-45, 45),
            angle: Phaser.Math.Between(-140, 140),
            alpha: { from: 0.95, to: 0 },
            duration: Phaser.Math.Between(880, 1300),
            ease: 'Sine.easeOut',
            onComplete: function () { piece.destroy(); }
          });
        }
      },

      spawnInteractiveWorldSticker: function (item) {
        var scene = this;
        var Audio = getAudio();
        if (!scene.placedWorldStickersContainer) return;

        var sx = Phaser.Math.Between(180, 780);
        var sy = Phaser.Math.Between(155, 340);

        var holder = scene.add.container(sx, sy);
        var shadow = scene.add.ellipse(0, 34, 64, 16, 0x0f172a, 0.22);
        var spr = item.singleKey
          ? scene.add.image(0, 0, item.singleKey).setDisplaySize(80, 80)
          : scene.add.sprite(0, 0, 'cars_sheet', item.frameIdx || 0).setDisplaySize(80, 80);

        holder.add([shadow, spr]);
        holder.setSize(92, 92);
        holder.setInteractive({ draggable: true, useHandCursor: true });
        scene.input.setDraggable(holder);

        holder.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          scene.playSquashStretch(spr, 80, 80);
          if (Audio) {
            Audio.playPop();
            Audio.speakSimpleWord(item.nameEn, item.nameKo);
          }
          showBilingualToast(item.nameEn.toUpperCase(), item.nameKo);
        });

        holder.on('drag', function (pointer, dragX, dragY) {
          holder.setPosition(dragX, dragY);
        });

        scene.placedWorldStickersContainer.add(holder);
      },

      syncVroomyVariantSprite: function (targetSize) {
        if (!this.vroomy || !appState) return;
        var sz = targetSize || (appState.mode === 'art_carwash' ? 232 : (appState.mode === 'math_fuel' ? 176 : 138));
        var frameIdxMap = {
          red_sport: 0,
          fire_truck: 1,
          police_car: 2,
          dump_truck: 3,
          rainbow_racer: 4
        };
        var idx = frameIdxMap[appState.selectedCarVariant] || 0;

        // Apply Eye-Preserving HSV Body Paint across ALL modes when custom-painted!
        var paintCol = appState.carwash ? appState.carwash.paintColor : 'red';
        var hasCustomPaint = appState.carwash && appState.carwash.appliedPrimaries && appState.carwash.appliedPrimaries.length > 0;
        if (paintCol === 'rainbow' || appState.selectedCarVariant === 'rainbow_racer') {
          this.vroomy.setTexture('cars_sheet', 4);
        } else if (hasCustomPaint && paintCol) {
          var customTex = getOrCreatePaintedCarTexture(this, idx, paintCol);
          if (customTex) {
            this.vroomy.setTexture(customTex);
          } else {
            this.vroomy.setTexture('cars_sheet', idx);
          }
        } else {
          this.vroomy.setTexture('cars_sheet', idx);
        }

        this.vroomy.clearTint();
        this.vroomy.setDisplaySize(sz, sz);
        if (this.vroomyDecalBadge) {
          var decalSz = sz > 200 ? 42 : 28;
          var decalX = sz > 200 ? -44 : -26;
          var decalY = sz > 200 ? 20 : 12;
          this.vroomyDecalBadge.setPosition(decalX, decalY).setDisplaySize(decalSz, decalSz);
        }
        this.playSquashStretch(this.vroomy, sz, sz);
      },

      activateTurboAndJump: function () {
        var scene = this;
        var Audio = getAudio();
        if (!scene.vroomy) return;
        if (Audio) {
          if (appState && (appState.selectedCarVariant === 'fire_truck' || appState.selectedCarVariant === 'police_car')) {
            Audio.playSiren(appState.selectedCarVariant);
          } else {
            Audio.playHonk();
          }
        }
        scene.trackBoostTimer = 1900;
        scene.playSquashStretch(scene.vroomy, scene.vroomy.displayWidth, scene.vroomy.displayHeight);

        if (!scene.isJumpingRamp) {
          scene.isJumpingRamp = true;
          scene.tweens.add({
            targets: scene,
            jumpOffsetY: -46,
            duration: 235,
            yoyo: true,
            ease: 'Quad.easeOut',
            onComplete: function () {
              scene.jumpOffsetY = 0;
              scene.isJumpingRamp = false;
            }
          });
        }
      },

      steerVroomyAlongTrackTo: function (pointerX, pointerY) {
        var Types = getTypes();
        var dx = (pointerX - TRACK_CENTER_X) / TRACK_RADIUS_X;
        var dy = (pointerY - TRACK_CENTER_Y) / TRACK_RADIUS_Y;
        this.targetTrackAngle = Math.atan2(dy, dx);
        this.trackBoostTimer = 1500;

        var targetPt = getTrackPoint(this.targetTrackAngle);
        this.spawnShockwaveRing(targetPt.x, targetPt.y, 0xffffff);

        if (Types) {
          dispatchAction(
            { type: Types.ACTIONS.TAP_WORLD, x: Math.round(targetPt.x), y: Math.round(targetPt.y) },
            { silent: true }
          );
        }
      },

      updateTownTrackDriving: function (time, delta) {
        var dt = Math.min(delta, 50) / 1000;
        var isBoosting = this.trackBoostTimer > 0;
        var speed = 0.58;
        if (isBoosting) {
          this.trackBoostTimer -= delta;
          speed = 1.45;
        }

        if (typeof this.targetTrackAngle === 'number') {
          var forwardDiff = this.targetTrackAngle - this.trackAngle;
          while (forwardDiff < 0) forwardDiff += Math.PI * 2;
          while (forwardDiff >= Math.PI * 2) forwardDiff -= Math.PI * 2;

          if (forwardDiff < 0.14 || forwardDiff > Math.PI * 2 - 0.14) {
            this.targetTrackAngle = null;
          } else {
            speed = Math.max(speed, 1.65);
          }
        }

        this.trackAngle = normalizeAngle(this.trackAngle + speed * dt);

        var pt = getTrackPoint(this.trackAngle);
        var depthFactor = 0.84 + ((pt.y - (TRACK_CENTER_Y - TRACK_RADIUS_Y)) / (TRACK_RADIUS_Y * 2)) * 0.22;
        var bobY = Math.sin(time / 95) * 1.4;

        this.vroomyContainer.setPosition(pt.x, pt.y + bobY + (this.jumpOffsetY || 0));
        this.vroomyContainer.setScale(depthFactor);

        this.vroomyShadow.y = 38 - (this.jumpOffsetY || 0);
        this.vroomyShadow.setScale(this.isJumpingRamp ? 0.72 : 1);

        var tangentX = -TRACK_RADIUS_X * Math.sin(this.trackAngle);
        var tangentY = TRACK_RADIUS_Y * Math.cos(this.trackAngle);
        var movingRight = tangentX > 0;

        this.vroomy.setFlipX(movingRight);
        this.passengerSprite.setFlipX(movingRight);
        this.passengerSprite.x = movingRight ? -8 : 8;
        // Subtle banking tilt along oval curves!
        var bankDeg = Phaser.Math.Clamp((tangentY / TRACK_RADIUS_Y) * (movingRight ? 5.5 : -5.5), -6, 6);
        this.vroomy.setAngle(bankDeg);

        this.nitroFlameOuter.setVisible(isBoosting);
        this.nitroFlameInner.setVisible(isBoosting);
        if (isBoosting) {
          var flameSign = movingRight ? -1 : 1;
          this.nitroFlameOuter.x = flameSign * 62;
          this.nitroFlameInner.x = flameSign * 51;
          if (time - this.lastDustTime > 120) {
            this.lastDustTime = time;
            var puff = this.add.circle(pt.x + flameSign * 52, pt.y + 22, 8, 0xffffff, 0.65).setDepth(14);
            this.tweens.add({
              targets: puff,
              scale: 1.8,
              alpha: 0,
              y: puff.y - 10,
              duration: 280,
              onComplete: function () { puff.destroy(); }
            });
          }
        }

        this.checkTownRoadInteractions(pt.x, pt.y);
      },

      checkTownRoadInteractions: function (carX, carY) {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();
        if (!scene.townCollectibles) return;

        for (var i = 0; i < scene.townCollectibles.length; i++) {
          var item = scene.townCollectibles[i];
          if (!item.active) continue;
          if (Phaser.Math.Distance.Between(carX, carY, item.x, item.y) < 56) {
            item.active = false;
            item.container.setScale(0.01);

            if (Types) {
              dispatchAction(
                { type: Types.ACTIONS.POP_TOWN_BUBBLE, x: Math.round(item.x), y: Math.round(item.y), voiceKey: item.voiceKey },
                { silent: true }
              );
            }
            if (Audio) {
              Audio.playPop();
              Audio.speakSimpleWord(item.wordEn, item.wordKo);
            }
            scene.spawnBubbleBurst(item.x, item.y, 5);
            scene.spawnStarburst(item.x, item.y, 5);
            showBilingualToast(item.wordEn, item.wordKo);

            (function (captured) {
              scene.time.delayedCall(3800, function () {
                if (!captured.container || !captured.container.scene) return;
                captured.active = true;
                scene.tweens.add({
                  targets: captured.container,
                  scale: 1,
                  duration: 380,
                  ease: 'Back.easeOut'
                });
              });
            })(item);
          }
        }
      },

      // =========================================================================
      // FULLSCREEN WORLD SCENE SWITCHER
      // =========================================================================
      renderActiveMode: function (modeId) {
        var scene = this;
        scene.stageBackdropContainer.removeAll(true);
        scene.roadFxContainer.removeAll(true);
        scene.modeContainer.removeAll(true);
        scene.carOverlayContainer.removeAll(true);
        scene.foregroundFxContainer.removeAll(true);
        scene.tweens.killTweensOf(scene.vroomyContainer);

        var bgKey = MODE_BG_KEYS[modeId] || 'playworld_bg';
        if (scene.bgImage && scene.textures.exists(bgKey)) {
          scene.bgImage.setTexture(bgKey).setDisplaySize(960, 540);
        }

        scene.vroomy.clearTint();
        scene.vroomy.setAlpha(1).setAngle(0).setFlipX(true);
        scene.vroomyContainer.setVisible(true).setScale(1);
        scene.vroomyDecalBadge.setVisible(Boolean(appState && appState.carwash && appState.carwash.decals && appState.carwash.decals.length > 0));
        scene.nitroFlameOuter.setVisible(false);
        scene.nitroFlameInner.setVisible(false);
        scene.jumpOffsetY = 0;
        scene.isJumpingRamp = false;
        scene.isBoardingAnim = false;
        scene.isSmashingTower = false;

        scene.lupaContainer.setAlpha(1).setScale(1);
        scene.mossiContainer.setAlpha(1).setScale(1);

        if (modeId === 'town_hub') {
          scene.lupaContainer.setVisible(scene.passengerId !== 'lupa');
          scene.mossiContainer.setVisible(scene.passengerId !== 'mossi');
          scene.passengerSprite.setVisible(Boolean(scene.passengerId));
          scene.syncVroomyVariantSprite(138);
          scene.buildTownHubMode();
        } else {
          scene.lupaContainer.setVisible(true);
          scene.mossiContainer.setVisible(true);
          scene.passengerSprite.setVisible(false);
          if (modeId === 'art_carwash') {
            scene.syncVroomyVariantSprite(232);
            scene.buildCarWashMode();
          } else if (modeId === 'math_fuel') {
            scene.syncVroomyVariantSprite(176);
            scene.buildFuelStationMode();
          } else if (modeId === 'math_bridge') {
            scene.syncVroomyVariantSprite(132);
            scene.buildShapeBridgeMode();
          } else if (modeId === 'art_xylophone') {
            scene.syncVroomyVariantSprite(118);
            scene.buildXylophoneMode();
          }
        }
      },

      // =========================================================================
      // MODE 1: VROOMY'S PLAYLEARNING TOWN HUB (`playworld_bg`)
      // =========================================================================
      buildTownHubMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(LUPA_HOME_POS.x, LUPA_HOME_POS.y, MOSSI_HOME_POS.x, MOSSI_HOME_POS.y);

        // Animated Portal Badges on Car Wash Arch & Fruit Fuel Stand
        var washPortal = scene.add.container(168, 178);
        var washBubble = scene.textures.exists('toys_sheet')
          ? scene.add.sprite(0, 0, 'toys_sheet', 15).setDisplaySize(64, 64)
          : scene.add.circle(0, 0, 28, 0xffffff, 0.9);
        var washIcon = scene.add.sprite(0, 0, 'cars_sheet', 5).setDisplaySize(42, 42);
        washPortal.add([washBubble, washIcon]);

        var fuelPortal = scene.add.container(832, 172);
        var fuelBubble = scene.textures.exists('toys_sheet')
          ? scene.add.sprite(0, 0, 'toys_sheet', 15).setDisplaySize(64, 64)
          : scene.add.circle(0, 0, 28, 0xffffff, 0.9);
        var fuelIcon = scene.add.sprite(0, 0, 'cars_sheet', 8).setDisplaySize(42, 42);
        fuelPortal.add([fuelBubble, fuelIcon]);

        scene.tweens.add({
          targets: [washPortal, fuelPortal],
          y: '-=8',
          duration: 900,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });

        var washZone = scene.add.circle(168, 228, 82, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
        washZone.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          scene.spawnBubbleBurst(168, 228, 8);
          if (Audio) Audio.playBubbleScrub();
          if (Types) {
            dispatchAction({ type: Types.ACTIONS.SWITCH_MODE, mode: 'art_carwash' }, { silent: true });
            scene.renderActiveMode('art_carwash');
          }
        });

        var fuelZone = scene.add.circle(832, 228, 82, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
        fuelZone.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          scene.spawnStarburst(832, 228, 6);
          if (Audio) Audio.playFuelGlug(3);
          if (Types) {
            dispatchAction({ type: Types.ACTIONS.SWITCH_MODE, mode: 'math_fuel' }, { silent: true });
            scene.renderActiveMode('math_fuel');
          }
        });

        scene.modeContainer.add([washPortal, fuelPortal, washZone, fuelZone]);

        // Iridescent Soap-Bubble Collectibles Floating Along the Oval Track
        scene.townCollectibles = [];
        var trackItemDefs = [
          { angle: 0.04, wordEn: 'APPLE', wordKo: '사과', frame: 9, voiceKey: 'count_1' },
          { angle: Math.PI * 0.36, wordEn: 'BANANA', wordKo: '바나나', frame: 10, voiceKey: 'count_2' },
          { angle: Math.PI * 0.72, wordEn: 'DUMP TRUCK', wordKo: '덤프트럭', frame: 3, voiceKey: 'dump_truck' },
          { angle: Math.PI * 1.02, wordEn: 'STRAWBERRY', wordKo: '딸기', frame: 11, voiceKey: 'count_3' },
          { angle: -Math.PI * 0.64, wordEn: 'FIRE TRUCK', wordKo: '소방차', frame: 1, voiceKey: 'fire_truck' },
          { angle: -Math.PI * 0.28, wordEn: 'STAR', wordKo: '반짝반짝 별', frame: 15, voiceKey: 'shape_star' }
        ];

        trackItemDefs.forEach(function (def, idx) {
          var pt = getTrackPoint(def.angle);
          var holder = scene.add.container(pt.x, pt.y - 8);
          var shadow = scene.add.ellipse(0, 28, 40, 11, 0x0f172a, 0.2);
          var bubbleShell = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(0, 0, 'toys_sheet', 15).setDisplaySize(68, 68).setAlpha(0.84)
            : scene.add.circle(0, 0, 28, 0xffffff, 0.45).setStrokeStyle(3, 0xffffff, 0.9);
          var spr = scene.add.sprite(0, 0, 'cars_sheet', def.frame).setDisplaySize(44, 44);
          var glossDot = scene.add.circle(-12, -14, 5, 0xffffff, 0.72);

          holder.add([shadow, bubbleShell, spr, glossDot]);
          scene.modeContainer.add(holder);

          scene.tweens.add({
            targets: [bubbleShell, spr, glossDot],
            y: '-=5',
            duration: 780 + idx * 90,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });

          var hitArea = scene.add.circle(0, 0, 44, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          holder.add(hitArea);
          hitArea.on('pointerdown', function (pointer, lx, ly, event) {
            if (event && event.stopPropagation) event.stopPropagation();
            scene.steerVroomyAlongTrackTo(pt.x, pt.y);
          });

          scene.townCollectibles.push({
            angle: def.angle,
            x: pt.x,
            y: pt.y,
            wordEn: def.wordEn,
            wordKo: def.wordKo,
            frame: def.frame,
            voiceKey: def.voiceKey,
            container: holder,
            active: true
          });
        });

        scene.hintTarget = scene.vroomyContainer;
      },

      // =========================================================================
      // MODE 2: TACTILE RAINBOW BUBBLE CAR WASH & PAINT MIX WORKSHOP (`bg_carwash`)
      // Zero text buttons! Real finger-draggable Sponge, Water Hose, 3 Paint Balloons & Star Stamp!
      // =========================================================================
      buildCarWashMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(152, 342, 808, 342);

        var carX = 480;
        var carY = 292;
        scene.vroomyContainer.setPosition(carX, carY);
        scene.vroomyShadow.setPosition(0, 62).setSize(205, 36);
        scene.vroomyDecalBadge.setPosition(-44, 20).setDisplaySize(42, 42);

        // 1. Real Illustrated Mud Splatters ON TOP of Vroomy (`carOverlayContainer`, depth 42 > vroomy 35!)
        scene.mudSplats = [];
        var mudCoords = [
          { x: carX - 58, y: carY + 8, sz: 78, rot: -12 },
          { x: carX - 8, y: carY + 22, sz: 88, rot: 8 },
          { x: carX + 52, y: carY + 12, sz: 76, rot: 22 },
          { x: carX + 12, y: carY - 22, sz: 68, rot: -18 },
          { x: carX - 32, y: carY - 18, sz: 64, rot: 14 }
        ];
        mudCoords.forEach(function (mc) {
          var splat = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(mc.x, mc.y, 'toys_sheet', 5).setDisplaySize(mc.sz, mc.sz).setAngle(mc.rot)
            : scene.add.circle(mc.x, mc.y, mc.sz / 2, 0x78350f, 0.85);
          scene.carOverlayContainer.add(splat);
          scene.mudSplats.push({ sprite: splat, baseSz: mc.sz });
        });

        // 2. Iridescent Soap Foam Bubbles Coat ON TOP of Vroomy
        scene.foamBubbles = [];
        var foamCoords = [
          { x: carX - 66, y: carY + 6, sz: 68 },
          { x: carX - 24, y: carY - 24, sz: 76 },
          { x: carX + 24, y: carY - 22, sz: 74 },
          { x: carX + 64, y: carY + 8, sz: 68 },
          { x: carX - 18, y: carY + 24, sz: 72 },
          { x: carX + 28, y: carY + 24, sz: 72 }
        ];
        foamCoords.forEach(function (fc) {
          var fb = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(fc.x, fc.y, 'toys_sheet', 15).setDisplaySize(fc.sz, fc.sz)
            : scene.add.circle(fc.x, fc.y, fc.sz / 2, 0xffffff, 0.9);
          fb.setAlpha(0).setScale(0.2);
          scene.carOverlayContainer.add(fb);
          scene.foamBubbles.push({ sprite: fb, baseSz: fc.sz });
        });

        scene.syncCarWashOverlays = function () {
          if (!appState) return;
          var mudRatio = (appState.carwash.mudLevel || 0) / 100;
          var foamRatio = (typeof appState.carwash.foamLevel === 'number' ? appState.carwash.foamLevel : 0) / 100;
          scene.mudSplats.forEach(function (m, idx) {
            var threshold = idx / scene.mudSplats.length;
            var visiblePart = mudRatio > threshold ? Math.min(1, (mudRatio - threshold) * 2.5) : 0;
            m.sprite.setAlpha(visiblePart);
            m.sprite.setDisplaySize(m.baseSz * (0.45 + visiblePart * 0.55), m.baseSz * (0.45 + visiblePart * 0.55));
          });
          scene.foamBubbles.forEach(function (f) {
            f.sprite.setAlpha(foamRatio * 0.92);
            f.sprite.setDisplaySize(f.baseSz * (0.5 + foamRatio * 0.55), f.baseSz * (0.5 + foamRatio * 0.55));
          });
          scene.vroomyDecalBadge.setVisible(Boolean(appState.carwash.decals && appState.carwash.decals.length > 0));
        };
        scene.syncCarWashOverlays();

        // 3. Glossy Tactile Toy Dock Tray at Bottom (6 Giant Physical Toy Tools, ZERO Reading Needed!)
        var dockTray = drawRoundedCard(scene, 480, 466, 760, 96, 44, 0xffffff, 0.94, 0xbae6fd, 3.5);
        scene.modeContainer.add(dockTray);

        var scrubStepAt = function (wx, wy) {
          if (Audio) Audio.playBubbleScrub();
          scene.spawnBubbleBurst(wx, wy, 4);
          if (Types) {
            var wasDirty = appState.carwash.mudLevel > 0;
            dispatchAction({ type: Types.ACTIONS.SCRUB_CAR_MUD, amount: 25 }, { silent: wasDirty && appState.carwash.mudLevel > 25 });
            if (wasDirty && appState.carwash.mudLevel === 0) {
              scene.playGroundedCharacterBounce(scene.lupa);
            }
          }
          scene.syncCarWashOverlays();
          scene.playSquashStretch(scene.vroomy, 232, 232);
        };

        var rinseCarClean = function () {
          if (Audio) {
            if (Audio.playWaterSpray) Audio.playWaterSpray();
            Audio.playFanfare();
          }
          // Water droplet shower streams across Vroomy!
          for (var i = 0; i < 14; i++) {
            (function (idx) {
              scene.time.delayedCall(idx * 22, function () {
                var drop = scene.add.circle(
                  carX + Phaser.Math.Between(-95, 95),
                  carY - 80,
                  Phaser.Math.Between(6, 11),
                  0x38bdf8,
                  0.85
                ).setDepth(56);
                scene.tweens.add({
                  targets: drop,
                  y: carY + 65,
                  alpha: 0,
                  duration: 280,
                  onComplete: function () { drop.destroy(); }
                });
              });
            })(i);
          }
          if (Types) {
            if (appState.carwash.mudLevel > 0) {
              dispatchAction({ type: Types.ACTIONS.SCRUB_CAR_MUD, amount: 100 }, { silent: true });
            }
            if (Types.ACTIONS.RINSE_CAR_FOAM) {
              dispatchAction({ type: Types.ACTIONS.RINSE_CAR_FOAM });
            }
          }
          scene.syncCarWashOverlays();
          scene.spawnStarburst(carX, carY - 20, 8);
          scene.playSquashStretch(scene.vroomy, 232, 232);
        };

        var splashPaintBalloon = function (colorKey, fromX, fromY) {
          if (Audio) Audio.playPaintSplash();
          var pSpec = PAINT_SPECS[colorKey] || PAINT_SPECS.red;
          for (var i = 0; i < 12; i++) {
            var ang = (Math.PI * 2 * i) / 12;
            var drop = scene.add.circle(carX, carY, Phaser.Math.Between(10, 20), pSpec.hex, 0.88).setDepth(55);
            scene.tweens.add({
              targets: drop,
              x: carX + Math.cos(ang) * Phaser.Math.Between(45, 115),
              y: carY + Math.sin(ang) * Phaser.Math.Between(35, 85),
              scale: 0.2,
              alpha: 0,
              duration: 340,
              ease: 'Quad.easeOut',
              onComplete: function () { drop.destroy(); }
            });
          }
          if (Types) {
            dispatchAction({ type: Types.ACTIONS.APPLY_CAR_PAINT, color: colorKey });
            if (Types.ACTIONS.RINSE_CAR_FOAM && appState.carwash.foamLevel > 0) {
              dispatchAction({ type: Types.ACTIONS.RINSE_CAR_FOAM }, { silent: true });
            }
          }
          scene.syncVroomyVariantSprite(232);
          scene.syncCarWashOverlays();
          var mixed = appState.carwash.paintColor;
          var mixedSpec = PAINT_SPECS[mixed] || pSpec;
          scene.spawnShockwaveRing(carX, carY, mixedSpec.hex);
          if (mixed === 'rainbow') {
            scene.spawnConfettiShower();
          }
          scene.playGroundedCharacterBounce(scene.lupa);
          scene.playGroundedCharacterBounce(scene.mossi);
        };

        // Tool 1: Giant Soapy Sponge (Rub over Vroomy OR tap!)
        var spongeHome = { x: 175, y: 466 };
        var spongePod = scene.add.circle(spongeHome.x, spongeHome.y, 40, 0xfce7f3, 1).setStrokeStyle(3, 0xf472b6, 1);
        var spongeTool = scene.add.sprite(spongeHome.x, spongeHome.y, 'cars_sheet', 5).setDisplaySize(86, 86).setDepth(58);
        scene.modeContainer.add(spongePod);
        scene.foregroundFxContainer.add(spongeTool);
        scene.hintTarget = spongeTool;

        spongeTool.setInteractive({ draggable: true, useHandCursor: true });
        scene.input.setDraggable(spongeTool);
        var lastScrubTick = 0;

        spongeTool.on('drag', function (pointer, dragX, dragY) {
          spongeTool.setPosition(dragX, dragY);
          if (Phaser.Math.Distance.Between(dragX, dragY, carX, carY) < 135) {
            if (scene.time.now - lastScrubTick > 150) {
              lastScrubTick = scene.time.now;
              scrubStepAt(dragX, dragY);
            }
          }
        });
        spongeTool.on('dragend', function () {
          scene.tweens.add({ targets: spongeTool, x: spongeHome.x, y: spongeHome.y, duration: 240, ease: 'Back.easeOut' });
        });
        spongeTool.on('pointerup', function () {
          if (Phaser.Math.Distance.Between(spongeTool.x, spongeTool.y, spongeHome.x, spongeHome.y) < 18) {
            // Tap-assist: Sponge hops onto Vroomy and scrubs back and forth!
            scene.tweens.add({
              targets: spongeTool,
              x: carX - 45,
              y: carY,
              duration: 160,
              onComplete: function () {
                scrubStepAt(carX - 30, carY);
                scene.tweens.add({
                  targets: spongeTool,
                  x: carX + 45,
                  duration: 180,
                  yoyo: true,
                  onComplete: function () {
                    scrubStepAt(carX + 25, carY);
                    scene.tweens.add({ targets: spongeTool, x: spongeHome.x, y: spongeHome.y, duration: 220, ease: 'Back.easeOut' });
                  }
                });
              }
            });
          }
        });

        // Tool 2: Water Spray Hose Nozzle (Drag or Tap to Rinse Foam & Mud!)
        var hoseHome = { x: 295, y: 466 };
        var hosePod = scene.add.circle(hoseHome.x, hoseHome.y, 40, 0xe0f2fe, 1).setStrokeStyle(3, 0x0ea5e9, 1);
        var hoseTool = scene.textures.exists('toys_sheet')
          ? scene.add.sprite(hoseHome.x, hoseHome.y, 'toys_sheet', 1).setDisplaySize(84, 84).setDepth(58)
          : scene.add.circle(hoseHome.x, hoseHome.y, 34, 0x0ea5e9, 1).setDepth(58);
        scene.modeContainer.add(hosePod);
        scene.foregroundFxContainer.add(hoseTool);

        hoseTool.setInteractive({ draggable: true, useHandCursor: true });
        scene.input.setDraggable(hoseTool);
        var lastSprayTick = 0;

        hoseTool.on('drag', function (pointer, dragX, dragY) {
          hoseTool.setPosition(dragX, dragY);
          if (Phaser.Math.Distance.Between(dragX, dragY, carX, carY) < 165 && scene.time.now - lastSprayTick > 220) {
            lastSprayTick = scene.time.now;
            rinseCarClean();
          }
        });
        hoseTool.on('dragend', function () {
          scene.tweens.add({ targets: hoseTool, x: hoseHome.x, y: hoseHome.y, duration: 240, ease: 'Back.easeOut' });
        });
        hoseTool.on('pointerup', function () {
          if (Phaser.Math.Distance.Between(hoseTool.x, hoseTool.y, hoseHome.x, hoseHome.y) < 18) {
            scene.playSquashStretch(hoseTool, 84, 84);
            rinseCarClean();
          }
        });

        // Tools 3, 4, 5: Glossy Paint Water-Balloons (Red, Yellow, Blue)
        var balloonDefs = [
          { color: 'red', toyFrame: 2, x: 425, bg: 0xffe4e6, border: 0xf43f5e },
          { color: 'yellow', toyFrame: 3, x: 540, bg: 0xfef9c3, border: 0xeab308 },
          { color: 'blue', toyFrame: 4, x: 655, bg: 0xdbeafe, border: 0x3b82f6 }
        ];
        balloonDefs.forEach(function (bd) {
          var pod = scene.add.circle(bd.x, 466, 39, bd.bg, 1).setStrokeStyle(3, bd.border, 1);
          var balloon = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(bd.x, 466, 'toys_sheet', bd.toyFrame).setDisplaySize(82, 82).setDepth(58)
            : scene.add.circle(bd.x, 466, 32, bd.border, 1).setDepth(58);
          scene.modeContainer.add(pod);
          scene.foregroundFxContainer.add(balloon);

          balloon.setInteractive({ draggable: true, useHandCursor: true });
          scene.input.setDraggable(balloon);

          balloon.on('drag', function (pointer, dragX, dragY) {
            balloon.setPosition(dragX, dragY);
          });
          balloon.on('dragend', function () {
            if (Phaser.Math.Distance.Between(balloon.x, balloon.y, carX, carY) <= 155) {
              splashPaintBalloon(bd.color, balloon.x, balloon.y);
              balloon.setPosition(bd.x, 466).setScale(0.2);
              scene.tweens.add({ targets: balloon, scale: 1, displayWidth: 82, displayHeight: 82, duration: 280, ease: 'Back.easeOut' });
            } else {
              scene.tweens.add({ targets: balloon, x: bd.x, y: 466, duration: 220, ease: 'Back.easeOut' });
            }
          });
          balloon.on('pointerup', function () {
            if (Phaser.Math.Distance.Between(balloon.x, balloon.y, bd.x, 466) < 18) {
              // Tap-assist: Balloon arcs onto Vroomy and pops!
              scene.tweens.add({
                targets: balloon,
                x: carX,
                y: carY - 10,
                duration: 210,
                ease: 'Quad.easeIn',
                onComplete: function () {
                  splashPaintBalloon(bd.color, carX, carY);
                  balloon.setPosition(bd.x, 466).setDisplaySize(82, 82);
                }
              });
            }
          });
        });

        // Tool 6: Star Decal Stamp / Muddy Play Reset (`x = 775`)
        var starHome = { x: 775, y: 466 };
        var starPod = scene.add.circle(starHome.x, starHome.y, 39, 0xfef3c7, 1).setStrokeStyle(3, 0xf59e0b, 1);
        var starTool = scene.add.sprite(starHome.x, starHome.y, 'cars_sheet', 15).setDisplaySize(78, 78).setDepth(58);
        scene.modeContainer.add(starPod);
        scene.foregroundFxContainer.add(starTool);

        starTool.setInteractive({ useHandCursor: true });
        starTool.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          scene.playSquashStretch(starTool, 78, 78);
          if (Audio) Audio.playFanfare();
          if (Types && Types.ACTIONS.ADD_CAR_DECAL) {
            dispatchAction({ type: Types.ACTIONS.ADD_CAR_DECAL, decalId: 'star_booster' });
          }
          scene.vroomyDecalBadge.setVisible(true);
          scene.playSquashStretch(scene.vroomyDecalBadge, 48, 48);
          scene.spawnStarburst(carX + 10, carY + 12, 7);
        });
      },

      // =========================================================================
      // MODE 3: 1-2-3-4-5 FRUIT GAS STATION (`bg_fuel`)
      // Smooth Bezier Fuel Hose + Dynamic Compact Counter + Stacked Fruit Cargo!
      // =========================================================================
      buildFuelStationMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(112, 390, 862, 390);

        var carX = 605;
        var carY = 362;
        scene.vroomyContainer.setPosition(carX, carY);
        scene.vroomyShadow.setPosition(0, 50).setSize(164, 30);

        // Smooth Curved Rubber Fuel Hose (`CubicBezier`)
        var hoseGfx = scene.add.graphics();
        var drawCurvedHose = function (attachX, attachY) {
          hoseGfx.clear();
          var curve = new Phaser.Curves.CubicBezier(
            new Phaser.Math.Vector2(358, 344),
            new Phaser.Math.Vector2(415, 422),
            new Phaser.Math.Vector2(485, 418),
            new Phaser.Math.Vector2(attachX, attachY)
          );
          hoseGfx.lineStyle(11, 0x1e293b, 0.95);
          curve.draw(hoseGfx, 28);
          hoseGfx.lineStyle(6, 0xef4444, 1);
          curve.draw(hoseGfx, 28);
        };
        drawCurvedHose(carX - 66, carY + 6);

        var pumpShadow = scene.add.ellipse(312, 396, 108, 24, 0x0f172a, 0.25);
        var pump = scene.add.sprite(312, 332, 'cars_sheet', 8).setDisplaySize(150, 150);
        scene.modeContainer.add([pumpShadow, hoseGfx, pump]);

        // Dynamic Compact Number & Fruit Slot Signboard (Zero awkward empty right space!)
        scene.fuelHudGroup = scene.add.container(0, 0);
        scene.cargoStackGroup = scene.add.container(carX, carY - 62).setDepth(44);
        scene.modeContainer.add(scene.fuelHudGroup);
        scene.carOverlayContainer.add(scene.cargoStackGroup);

        var fruitFrameMap = { apple: 9, banana: 10, strawberry: 11 };

        scene.refreshFuelVisualSlots = function () {
          scene.fuelHudGroup.removeAll(true);
          scene.cargoStackGroup.removeAll(true);

          var t = appState ? appState.fuelStation.targetNumber : 3;
          var c = appState ? appState.fuelStation.currentCount : 0;
          var added = (appState && appState.fuelStation.addedFruits) ? appState.fuelStation.addedFruits : [];

          var cardW = 110 + t * 56;
          var centerX = 560;
          var centerY = 132;
          var bgPill = drawRoundedCard(scene, centerX, centerY, cardW, 74, 37, 0xffffff, 0.96, 0xfbbf24, 4);
          scene.fuelHudGroup.add(bgPill);

          var leftEdge = centerX - cardW / 2;
          var numCircle = scene.add.circle(leftEdge + 44, centerY, 26, 0xffedd5, 1).setStrokeStyle(3, 0xf97316, 1);
          var numTxt = scene.add.text(leftEdge + 44, centerY, String(t), {
            fontFamily: FONT_STACK,
            fontSize: '34px',
            fontStyle: '900',
            color: '#EA580C'
          }).setOrigin(0.5);
          scene.fuelHudGroup.add([numCircle, numTxt]);

          for (var i = 0; i < t; i++) {
            var sx = leftEdge + 104 + i * 54;
            var filled = i < c;
            var slotBg = scene.add.circle(sx, centerY, 22, filled ? 0xdcfce7 : 0xf1f5f9, 1)
              .setStrokeStyle(2.5, filled ? 0x22c55e : 0xcbd5e1, 1);
            scene.fuelHudGroup.add(slotBg);

            if (filled) {
              var fKey = added[i] || 'apple';
              var miniFruit = scene.add.sprite(sx, centerY, 'cars_sheet', fruitFrameMap[fKey] || 9).setDisplaySize(36, 36);
              scene.fuelHudGroup.add(miniFruit);
            } else {
              var idxLbl = scene.add.text(sx, centerY, String(i + 1), {
                fontFamily: FONT_STACK,
                fontSize: '17px',
                fontStyle: 'bold',
                color: '#94A3B8'
              }).setOrigin(0.5);
              scene.fuelHudGroup.add(idxLbl);
            }
          }

          // Render stacked fruit cargo badges right above Vroomy!
          var shownCount = Math.min(c, 5);
          var cargoStart = -((shownCount - 1) * 34) / 2;
          for (var k = 0; k < shownCount; k++) {
            var fk = added[k] || 'apple';
            var cargoSpr = scene.add.sprite(cargoStart + k * 34, 0, 'cars_sheet', fruitFrameMap[fk] || 9).setDisplaySize(42, 42);
            scene.cargoStackGroup.add(cargoSpr);
          }
        };
        scene.refreshFuelVisualSlots();

        // Foreground Fruit Tray
        var fruitTray = drawRoundedCard(scene, 480, 468, 410, 84, 42, 0xffffff, 0.95, 0xfdba74, 3.5);
        scene.modeContainer.add(fruitTray);

        var fruits = [
          { id: 'apple', frame: 9, x: 360, y: 468 },
          { id: 'banana', frame: 10, x: 480, y: 468 },
          { id: 'strawberry', frame: 11, x: 600, y: 468 }
        ];

        fruits.forEach(function (f, idx) {
          var fSprite = scene.add.sprite(f.x, f.y, 'cars_sheet', f.frame).setDisplaySize(82, 82).setDepth(55);
          scene.foregroundFxContainer.add(fSprite);
          if (idx === 0) scene.hintTarget = fSprite;

          fSprite.setInteractive({ draggable: true, useHandCursor: true });
          scene.input.setDraggable(fSprite);

          var feedFruitToVroomy = function () {
            if (Audio) Audio.playFuelGlug((appState ? appState.fuelStation.currentCount : 0) + 1);
            if (Types) {
              dispatchAction({ type: Types.ACTIONS.ADD_FUEL_ITEM, fruit: f.id });
            }
            scene.refreshFuelVisualSlots();
            scene.playSquashStretch(scene.vroomy, 176, 176);
            scene.playSquashStretch(pump, 150, 150);
            scene.spawnStarburst(carX, carY - 40, 6);

            if (appState.fuelStation.fuelMissionCleared) {
              if (Audio) {
                Audio.playBoosterZoom();
                Audio.cheerPlayerWithReason('과일 연료 충전 완료! 부릉부릉 터보 출발!');
              }
              scene.spawnConfettiShower();
              scene.nitroFlameOuter.setVisible(true).setPosition(-74, 18);
              scene.nitroFlameInner.setVisible(true).setPosition(-62, 18);
              hoseGfx.clear();

              scene.tweens.add({
                targets: [scene.vroomyContainer, scene.cargoStackGroup],
                x: 920,
                duration: 380,
                ease: 'Quad.easeIn',
                onComplete: function () {
                  if (!scene.vroomyContainer) return;
                  scene.vroomyContainer.x = 120;
                  scene.cargoStackGroup.x = 120;
                  scene.tweens.add({
                    targets: [scene.vroomyContainer, scene.cargoStackGroup],
                    x: carX,
                    duration: 420,
                    ease: 'Cubic.easeOut',
                    onComplete: function () {
                      scene.nitroFlameOuter.setVisible(false);
                      scene.nitroFlameInner.setVisible(false);
                      if (Types && appState.mode === 'math_fuel') {
                        dispatchAction({ type: Types.ACTIONS.NEXT_FUEL_MISSION });
                        drawCurvedHose(carX - 66, carY + 6);
                        scene.refreshFuelVisualSlots();
                      }
                    }
                  });
                }
              });
            }
          };

          fSprite.on('pointerdown', function () {
            scene.playSquashStretch(fSprite, 82, 82);
          });

          fSprite.on('pointerup', function () {
            if (Phaser.Math.Distance.Between(fSprite.x, fSprite.y, f.x, f.y) < 20) {
              scene.tweens.add({
                targets: fSprite,
                x: carX,
                y: carY - 12,
                displayWidth: 46,
                displayHeight: 46,
                duration: 230,
                ease: 'Cubic.easeIn',
                onComplete: function () {
                  fSprite.setPosition(f.x, f.y).setDisplaySize(82, 82);
                  feedFruitToVroomy();
                }
              });
            }
          });

          fSprite.on('drag', function (pointer, dragX, dragY) {
            fSprite.setPosition(dragX, dragY);
          });

          fSprite.on('dragend', function () {
            if (Phaser.Math.Distance.Between(fSprite.x, fSprite.y, carX, carY) <= 145) {
              fSprite.setPosition(f.x, f.y).setDisplaySize(82, 82);
              feedFruitToVroomy();
            } else {
              scene.tweens.add({ targets: fSprite, x: f.x, y: f.y, duration: 220, ease: 'Back.easeOut' });
            }
          });
        });
      },

      // =========================================================================
      // MODE 4: SHAPE BRIDGE & MONSTER TOY BLOCK TOWER SMASH (`bg_bridge`)
      // Real 3D Wooden/Asphalt Bridge Girders (`toys_sheet` 10) + Smiling Monster Toy Cubes (`toys_sheet` 6..9)!
      // =========================================================================
      buildShapeBridgeMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(66, 174, 902, 174);

        scene.vroomyContainer.setPosition(168, 172);
        scene.vroomyShadow.setPosition(0, 36).setSize(118, 22);

        var shapeFrameMap = { circle: 12, triangle: 13, square: 14, star: 15 };
        var spanXs = [342, 480, 618];
        var spanY = 196;

        var slots = appState ? appState.shapeBridge.slots : [];
        scene.bridgeSlotVisuals = [];

        slots.forEach(function (slot, idx) {
          var sx = spanXs[idx] || slot.x;
          slot.x = sx;
          slot.y = spanY;

          var slotHolder = scene.add.container(sx, spanY);

          // Unfilled: Warm wooden dashed socket outline; Filled: Real 3D Bridge Girder Deck (`toys_sheet` frame 10)!
          var socketRim = drawRoundedCard(
            scene, 0, 0, 134, 64, 16,
            0xfffbeb, slot.filled ? 0 : 0.72,
            0xf59e0b, slot.filled ? 0 : 3.5
          );

          var girderDeck = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(0, 2, 'toys_sheet', 10).setDisplaySize(148, 92).setVisible(Boolean(slot.filled))
            : scene.add.rectangle(0, 0, 136, 56, 0x475569, 1).setVisible(Boolean(slot.filled));

          var shapeBadge = scene.add.sprite(0, -2, 'cars_sheet', shapeFrameMap[slot.expectedShape] || 12)
            .setDisplaySize(slot.filled ? 46 : 56, slot.filled ? 46 : 56)
            .setAlpha(slot.filled ? 0.96 : 0.65);

          slotHolder.add([socketRim, girderDeck, shapeBadge]);
          scene.modeContainer.add(slotHolder);

          scene.bridgeSlotVisuals.push({
            slotData: slot,
            socketRim: socketRim,
            girderDeck: girderDeck,
            shapeBadge: shapeBadge,
            x: sx,
            y: spanY
          });
        });

        // Right Cliff Target: 6 Chunky 3D Smiling Monster Toy Blocks (`toys_sheet` frames 6, 7, 8, 9)!
        scene.towerBlocks = [];
        var monsterFrames = [6, 7, 8, 9, 6, 8];
        var towerPositions = [
          { x: 752, y: 178 }, { x: 806, y: 178 },
          { x: 754, y: 130 }, { x: 804, y: 130 },
          { x: 779, y: 82 },  { x: 779, y: 36 }
        ];
        towerPositions.forEach(function (tp, bIdx) {
          var blk = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(tp.x, tp.y, 'toys_sheet', monsterFrames[bIdx % monsterFrames.length]).setDisplaySize(64, 64)
            : scene.add.rectangle(tp.x, tp.y, 44, 44, 0xf43f5e, 1);
          scene.modeContainer.add(blk);
          scene.towerBlocks.push(blk);

          scene.tweens.add({
            targets: blk,
            angle: { from: -2.5, to: 2.5 },
            duration: 600 + bIdx * 75,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });

          blk.setInteractive({ useHandCursor: true });
          blk.on('pointerdown', function () {
            if (appState && appState.shapeBridge.bridgeComplete) {
              scene.executeTowerSmash();
            } else {
              if (Audio) Audio.playPop();
              scene.playSquashStretch(blk, 64, 64);
            }
          });
        });

        // Launch Booster Button when bridge is completed
        scene.bridgeLaunchBtn = scene.add.container(480, 314).setVisible(Boolean(appState && appState.shapeBridge.bridgeComplete)).setDepth(60);
        var launchBg = drawRoundedCard(scene, 0, 0, 248, 64, 32, 0xe11d48, 1, 0xfef08a, 4);
        var launchStar = scene.add.sprite(-88, 0, 'cars_sheet', 15).setDisplaySize(44, 44);
        var launchTxt = scene.add.text(16, 0, '출발! 타워 와장창!', {
          fontFamily: FONT_STACK,
          fontSize: '20px',
          fontStyle: '900',
          color: '#FFFFFF'
        }).setOrigin(0.5);
        var launchHit = scene.add.rectangle(0, 0, 248, 64, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
        scene.bridgeLaunchBtn.add([launchBg, launchStar, launchTxt, launchHit]);
        scene.foregroundFxContainer.add(scene.bridgeLaunchBtn);

        launchHit.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          scene.bridgeLaunchBtn.setVisible(false);
          scene.executeTowerSmash();
        });

        // Bottom Floating Tray with All 4 Real 3D Bridge Pieces + Shape Icons
        var trayCard = drawRoundedCard(scene, 480, 462, 650, 96, 44, 0xffffff, 0.95, 0xbae6fd, 3.5);
        scene.modeContainer.add(trayCard);

        var allFourShapes = ['circle', 'triangle', 'square', 'star'];
        var roundSeed = (appState ? appState.shapeBridge.towerSmashedCount : 0) + 1;
        var shuffledShapes = allFourShapes.slice();
        for (var sIdx = 0; sIdx < shuffledShapes.length; sIdx++) {
          var swapIdx = (sIdx + roundSeed) % shuffledShapes.length;
          var tmp = shuffledShapes[sIdx];
          shuffledShapes[sIdx] = shuffledShapes[swapIdx];
          shuffledShapes[swapIdx] = tmp;
        }

        shuffledShapes.forEach(function (shapeKey, idx) {
          var startX = 255 + idx * 150;
          var startY = 462;

          var pieceContainer = scene.add.container(startX, startY).setDepth(56);
          var miniDeck = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(0, 6, 'toys_sheet', 10).setDisplaySize(124, 76)
            : scene.add.rectangle(0, 0, 112, 54, 0x64748b, 1);
          var pieceIcon = scene.add.sprite(0, -4, 'cars_sheet', shapeFrameMap[shapeKey] || 12).setDisplaySize(58, 58);

          pieceContainer.add([miniDeck, pieceIcon]);
          scene.foregroundFxContainer.add(pieceContainer);

          var isExpectedFirst = slots[0] && !slots[0].filled && slots[0].expectedShape === shapeKey;
          if (isExpectedFirst) scene.hintTarget = pieceContainer;

          var alreadyFilled = slots.some(function (sl) {
            return sl.expectedShape === shapeKey && sl.filled;
          });
          if (alreadyFilled) pieceContainer.setVisible(false);

          pieceContainer.setSize(126, 84);
          pieceContainer.setInteractive({ draggable: true, useHandCursor: true });
          scene.input.setDraggable(pieceContainer);

          var tryLockIntoBridge = function (dropX, dropY, isTapClick) {
            var matchingVisIdx = -1;
            for (var vIdx = 0; vIdx < scene.bridgeSlotVisuals.length; vIdx++) {
              var vis = scene.bridgeSlotVisuals[vIdx];
              if (vis.slotData.filled) continue;
              var dist = Phaser.Math.Distance.Between(dropX, dropY, vis.x, vis.y);
              if (isTapClick) {
                if (vis.slotData.expectedShape === shapeKey) {
                  matchingVisIdx = vIdx;
                  break;
                }
              } else if (dist <= 95 && vis.slotData.expectedShape === shapeKey) {
                matchingVisIdx = vIdx;
                break;
              }
            }

            if (matchingVisIdx !== -1) {
              var targetVis = scene.bridgeSlotVisuals[matchingVisIdx];
              if (Audio) Audio.playMagneticSnap();
              if (Types) {
                dispatchAction({
                  type: Types.ACTIONS.TRY_SNAP_SHAPE,
                  shape: shapeKey,
                  x: targetVis.x,
                  y: targetVis.y,
                  tapAssist: true
                });
              }
              pieceContainer.setVisible(false);
              targetVis.socketRim.setVisible(false);
              targetVis.girderDeck.setVisible(true);
              targetVis.shapeBadge.setAlpha(1).setDisplaySize(46, 46);
              scene.playSquashStretch(targetVis.girderDeck, 148, 92);
              scene.spawnShockwaveRing(targetVis.x, targetVis.y, 0x22c55e);
              scene.spawnStarburst(targetVis.x, targetVis.y, 6);
              scene.playGroundedCharacterBounce(scene.lupa);
              scene.playGroundedCharacterBounce(scene.mossi);

              if (appState && appState.shapeBridge.bridgeComplete) {
                if (Audio) Audio.cheerPlayerWithReason('우와! 튼튼한 다리 완성! 이제 타워를 무너뜨려 볼까!');
                scene.bridgeLaunchBtn.setVisible(true);
                scene.hintTarget = scene.bridgeLaunchBtn;
                scene.tweens.add({
                  targets: scene.bridgeLaunchBtn,
                  scale: { from: 0.88, to: 1.07 },
                  duration: 420,
                  yoyo: true,
                  repeat: -1
                });
              }
            } else {
              // Gentle No-Fail jelly bounce back to tray!
              if (Audio) Audio.playPop();
              scene.tweens.add({
                targets: pieceContainer,
                x: startX,
                y: startY,
                duration: 260,
                ease: 'Back.easeOut'
              });
            }
          };

          pieceContainer.on('pointerup', function () {
            if (Phaser.Math.Distance.Between(pieceContainer.x, pieceContainer.y, startX, startY) < 20) {
              tryLockIntoBridge(pieceContainer.x, pieceContainer.y, true);
            }
          });
          pieceContainer.on('drag', function (pointer, dragX, dragY) {
            pieceContainer.setPosition(dragX, dragY);
          });
          pieceContainer.on('dragend', function () {
            if (Phaser.Math.Distance.Between(pieceContainer.x, pieceContainer.y, startX, startY) >= 20) {
              tryLockIntoBridge(pieceContainer.x, pieceContainer.y, false);
            }
          });
        });
      },

      executeTowerSmash: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();
        if (scene.isSmashingTower) return;
        scene.isSmashingTower = true;

        if (Types) dispatchAction({ type: Types.ACTIONS.SMASH_BLOCK_TOWER });
        if (Audio) Audio.playVroom();

        scene.nitroFlameOuter.setVisible(true).setPosition(-68, 16);
        scene.nitroFlameInner.setVisible(true).setPosition(-56, 16);

        scene.tweens.add({
          targets: scene.vroomyContainer,
          x: 735,
          y: 172,
          duration: 440,
          ease: 'Quad.easeIn',
          onComplete: function () {
            if (Audio) Audio.playTowerCrash();
            scene.cameras.main.shake(220, 0.012);
            scene.spawnConfettiShower();
            scene.playGroundedCharacterBounce(scene.mossi);

            scene.towerBlocks.forEach(function (blk) {
              scene.tweens.killTweensOf(blk);
              scene.tweens.add({
                targets: blk,
                x: blk.x + Phaser.Math.Between(-160, 160),
                y: blk.y - Phaser.Math.Between(95, 200),
                angle: Phaser.Math.Between(-220, 220),
                alpha: 0,
                duration: 580,
                ease: 'Cubic.easeOut'
              });
            });

            scene.time.delayedCall(1150, function () {
              scene.isSmashingTower = false;
              if (Types && appState.mode === 'math_bridge') {
                dispatchAction({ type: Types.ACTIONS.RESET_BRIDGE_ROUND }, { silent: true });
                scene.renderActiveMode('math_bridge');
              }
            });
          }
        });
      },

      // =========================================================================
      // MODE 5: HONK-XYLOPHONE & BILINGUAL PARADE CONCERT STAGE (`bg_phonics`)
      // Vroomy drives & hops across 8 Rainbow Musical Road Keys + 3 Toy Sound Modes
      // + 100% HD Sprite Bilingual/Alphabet Chant Stage!
      // =========================================================================
      buildXylophoneMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        // Lupa & Mossi dance beside the speakers on the wooden concert stage!
        scene.setCharacterAnchors(88, 350, 872, 350);

        if (typeof scene.activeParadeCardIdx !== 'number') scene.activeParadeCardIdx = 0;

        var soundMode = (appState && appState.xylophone && appState.xylophone.soundMode) ? appState.xylophone.soundMode : 'xylophone';

        // 1. Upper-Center Festive Bilingual Chant Stage Card (100% HD Illustrated Sprites!)
        var firstCard = PARADE_CHANT_CARDS[scene.activeParadeCardIdx % PARADE_CHANT_CARDS.length];
        scene.phonicsHeroCard = scene.add.container(480, 178);
        var stageCardBg = drawRoundedCard(scene, 0, 0, 520, 166, 34, 0xffffff, 0.96, 0x38bdf8, 4);

        scene.heroLetterTxt = scene.add.text(-188, -18, firstCard.pair, {
          fontFamily: FONT_STACK,
          fontSize: '68px',
          fontStyle: '900',
          color: firstCard.accent
        }).setOrigin(0.5);

        scene.heroIllustrationHolder = scene.add.container(-42, 0);

        scene.heroWordTxt = scene.add.text(128, -18, firstCard.wordEn, {
          fontFamily: FONT_STACK,
          fontSize: '32px',
          fontStyle: '900',
          color: '#0F172A'
        }).setOrigin(0.5);

        scene.heroWordKoTxt = scene.add.text(128, 26, firstCard.wordKo, {
          fontFamily: FONT_STACK,
          fontSize: '23px',
          fontStyle: 'bold',
          color: '#0284C7'
        }).setOrigin(0.5);

        var heroHit = scene.add.rectangle(0, 0, 520, 166, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
        heroHit.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          scene.activeParadeCardIdx = (scene.activeParadeCardIdx + 1) % PARADE_CHANT_CARDS.length;
          scene.triggerXylophoneKey(scene.activeParadeCardIdx % 8, true);
        });

        scene.phonicsHeroCard.add([
          stageCardBg,
          scene.heroLetterTxt,
          scene.heroIllustrationHolder,
          scene.heroWordTxt,
          scene.heroWordKoTxt,
          heroHit
        ]);
        scene.modeContainer.add(scene.phonicsHeroCard);

        scene.renderParadeCardArt = function (cardObj) {
          scene.heroIllustrationHolder.removeAll(true);
          var halo = scene.add.circle(0, 0, 56, 0xfef9c3, 1).setStrokeStyle(3, 0xfacc15, 1);
          var art = cardObj.imageKey
            ? scene.add.image(0, 2, cardObj.imageKey).setDisplaySize(96, 96)
            : scene.add.sprite(0, 0, cardObj.sheet || 'cars_sheet', cardObj.frame || 0).setDisplaySize(98, 98);
          scene.heroIllustrationHolder.add([halo, art]);
        };
        scene.renderParadeCardArt(firstCard);

        // 2. Three Toy Sound-Mode Selector Bubbles (Xylophone / Car Horn / Rubber Duck Animal!)
        var soundModes = [
          { id: 'xylophone', toyFrame: 12, x: 185, y: 145 },
          { id: 'horn', toyFrame: 11, x: 185, y: 222 },
          { id: 'animal', toyFrame: 13, x: 775, y: 178 }
        ];
        // Place all 3 sound buttons neatly in a horizontal pill row at y=292 above the keys!
        var instPill = drawRoundedCard(scene, 480, 294, 290, 56, 28, 0xffffff, 0.94, 0xe2e8f0, 2.5);
        scene.modeContainer.add(instPill);

        scene.soundModeCircles = [];
        var instBtns = [
          { id: 'xylophone', toyFrame: 12, x: 392, y: 294 },
          { id: 'horn', toyFrame: 11, x: 480, y: 294 },
          { id: 'animal', toyFrame: 13, x: 568, y: 294 }
        ];
        instBtns.forEach(function (ib) {
          var isSel = ib.id === soundMode;
          var ring = scene.add.circle(ib.x, ib.y, 24, isSel ? 0xfef08a : 0xf1f5f9, 1)
            .setStrokeStyle(3, isSel ? 0xf59e0b : 0xcbd5e1, 1);
          var icon = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(ib.x, ib.y, 'toys_sheet', ib.toyFrame).setDisplaySize(38, 38)
            : scene.add.sprite(ib.x, ib.y, 'cars_sheet', 7).setDisplaySize(36, 36);
          ring.setInteractive({ useHandCursor: true });
          ring.on('pointerdown', function (pointer, lx, ly, event) {
            if (event && event.stopPropagation) event.stopPropagation();
            if (Types && Types.ACTIONS.SET_XYLOPHONE_SOUND_MODE) {
              dispatchAction({ type: Types.ACTIONS.SET_XYLOPHONE_SOUND_MODE, soundMode: ib.id }, { silent: true });
            } else if (appState && appState.xylophone) {
              appState.xylophone.soundMode = ib.id;
            }
            if (Audio) Audio.playXylophoneNote(4, ib.id);
            scene.playSquashStretch(icon, 38, 38);
            scene.soundModeCircles.forEach(function (sc) {
              var active = sc.id === ib.id;
              sc.ring.setFillStyle(active ? 0xfef08a : 0xf1f5f9, 1);
              sc.ring.setStrokeStyle(3, active ? 0xf59e0b : 0xcbd5e1, 1);
            });
          });
          scene.modeContainer.add([ring, icon]);
          scene.soundModeCircles.push({ id: ib.id, ring: ring });
        });

        // 3. 8-Note Glossy 3D Rainbow Road Keys Across the Wooden Stage Deck (`y = 442`)
        var noteDefs = [
          { ko: '도', en: 'C', hex: 0xff4d5a, dark: 0xbe123c },
          { ko: '레', en: 'D', hex: 0xff8c2b, dark: 0xc2410c },
          { ko: '미', en: 'E', hex: 0xfbbf24, dark: 0xb45309 },
          { ko: '파', en: 'F', hex: 0x22c55e, dark: 0x15803d },
          { ko: '솔', en: 'G', hex: 0x0ea5e9, dark: 0x0369a1 },
          { ko: '라', en: 'A', hex: 0x6366f1, dark: 0x4338ca },
          { ko: '시', en: 'B', hex: 0xa855f7, dark: 0x7e22ce },
          { ko: '도', en: 'C5', hex: 0xec4899, dark: 0xbe185d }
        ];

        scene.xyloKeys = [];
        var startX = 165;
        var spacing = 90;
        var keyY = 446;

        noteDefs.forEach(function (nd, idx) {
          var kx = startX + idx * spacing;
          var shadowRect = drawRoundedCard(scene, kx, keyY + 5, 80, 108, 20, nd.dark, 1, 0xffffff, 0);
          var keyBody = drawRoundedCard(scene, kx, keyY, 80, 106, 20, nd.hex, 1, 0xffffff, 3.5);
          var boltTop = scene.add.circle(kx, keyY - 36, 5, 0xffffff, 0.85);
          var boltBot = scene.add.circle(kx, keyY + 36, 5, 0xffffff, 0.85);
          var noteLbl = scene.add.text(kx, keyY, nd.ko, {
            fontFamily: FONT_STACK,
            fontSize: '26px',
            fontStyle: '900',
            color: '#FFFFFF'
          }).setOrigin(0.5);

          var hit = scene.add.rectangle(kx, keyY, 86, 118, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          scene.modeContainer.add([shadowRect, keyBody, boltTop, boltBot, noteLbl, hit]);

          scene.xyloKeys.push({
            index: idx,
            x: kx,
            y: keyY,
            label: noteLbl,
            hit: hit,
            hex: nd.hex
          });

          hit.on('pointerdown', function (pointer, lx, ly, event) {
            if (event && event.stopPropagation) event.stopPropagation();
            scene.triggerXylophoneKey(idx, false);
          });
        });

        // Place Vroomy right on the Rainbow Xylophone Road ready to hop & play!
        scene.vroomyContainer.setVisible(true).setPosition(startX, 368);
        scene.vroomyShadow.setPosition(0, 34).setSize(102, 20);

        // Glowing Guided Melody Star above the next Twinkle-Twinkle key!
        var firstMelodyKey = scene.xyloKeys[TWINKLE_MELODY[scene.melodyCursor % TWINKLE_MELODY.length]];
        scene.melodyGuideStar = scene.add.sprite(firstMelodyKey.x, 376, 'cars_sheet', 15).setDisplaySize(40, 40).setDepth(48);
        scene.foregroundFxContainer.add(scene.melodyGuideStar);
        scene.tweens.add({
          targets: scene.melodyGuideStar,
          y: 366,
          duration: 480,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });

        scene.hintTarget = firstMelodyKey.hit;
      },

      checkXylophoneGlissando: function (px, py) {
        if (!this.xyloKeys || py < 350 || py > 520) return;
        for (var i = 0; i < this.xyloKeys.length; i++) {
          var k = this.xyloKeys[i];
          if (Math.abs(px - k.x) <= 42) {
            if (this.lastGlissandoIdx !== k.index) {
              this.lastGlissandoIdx = k.index;
              this.triggerXylophoneKey(k.index, false);
            }
            break;
          }
        }
      },

      triggerXylophoneKey: function (noteIdx, keepCardIdx) {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();
        if (!scene.xyloKeys || scene.xyloKeys.length === 0) return;

        var idx = ((noteIdx % 8) + 8) % 8;
        var keyObj = scene.xyloKeys[idx];
        var curSoundMode = (appState && appState.xylophone && appState.xylophone.soundMode) ? appState.xylophone.soundMode : 'xylophone';

        if (!keepCardIdx) {
          scene.activeParadeCardIdx = (scene.activeParadeCardIdx + 1) % PARADE_CHANT_CARDS.length;
        }
        var card = PARADE_CHANT_CARDS[scene.activeParadeCardIdx];

        if (Audio) {
          Audio.playXylophoneNote(idx, curSoundMode);
          Audio.speakByKey('phonics_' + card.letter);
        }

        if (Types) {
          dispatchAction({ type: Types.ACTIONS.PLAY_XYLOPHONE_NOTE, noteIndex: idx }, { silent: true });
        }
        showBilingualToast(card.pair + ' · ' + card.wordEn + '!', card.wordKo);

        // Drive & Hop Vroomy onto the tapped Rainbow Road Key!
        var movingRight = keyObj.x >= scene.vroomyContainer.x;
        scene.vroomy.setFlipX(movingRight);
        scene.tweens.killTweensOf(scene.vroomyContainer);
        scene.tweens.add({
          targets: scene.vroomyContainer,
          x: keyObj.x,
          y: 354,
          duration: 135,
          ease: 'Quad.easeOut',
          onComplete: function () {
            scene.tweens.add({
              targets: scene.vroomyContainer,
              y: 368,
              duration: 120,
              ease: 'Bounce.easeOut'
            });
          }
        });

        // Update Upper Parade Chant Card with HD Sprite!
        if (scene.heroLetterTxt && card) {
          scene.heroLetterTxt.setText(card.pair).setColor(card.accent);
          scene.heroWordTxt.setText(card.wordEn);
          scene.heroWordKoTxt.setText(card.wordKo);
          scene.renderParadeCardArt(card);
          scene.tweens.add({
            targets: scene.phonicsHeroCard,
            scale: { from: 1.06, to: 1 },
            duration: 210,
            ease: 'Back.easeOut'
          });
        }

        scene.spawnShockwaveRing(keyObj.x, keyObj.y - 20, keyObj.hex);
        scene.spawnStarburst(keyObj.x, keyObj.y - 36, 5);
        scene.playGroundedCharacterBounce(idx % 2 === 0 ? scene.lupa : scene.mossi);

        // Advance Guided Melody Star
        scene.melodyCursor += 1;
        var nextNoteIdx = TWINKLE_MELODY[scene.melodyCursor % TWINKLE_MELODY.length];
        if (scene.melodyGuideStar && scene.xyloKeys[nextNoteIdx]) {
          scene.tweens.add({
            targets: scene.melodyGuideStar,
            x: scene.xyloKeys[nextNoteIdx].x,
            duration: 180,
            ease: 'Quad.easeOut'
          });
        }
      }
    });

    return [BootScene, PlayWorldScene];
  }

  // =========================================================================
  // DOM HUD & 3-SECOND HOLD PARENTAL GATE BINDINGS
  // =========================================================================
  function bindDomEvents() {
    if (typeof document === 'undefined') return;
    var Types = getTypes();
    var Audio = getAudio();

    document.addEventListener('contextmenu', function (e) {
      e.preventDefault();
    });

    // 5 Mode Toy Tabs
    var modeBtns = document.querySelectorAll('.mode-giant-btn');
    for (var i = 0; i < modeBtns.length; i++) {
      (function (btn) {
        btn.addEventListener('pointerdown', function () {
          applyDomJellyBounce(btn);
          var mode = btn.getAttribute('data-mode');
          if (Audio) {
            Audio.startHappyBgm();
            Audio.playPop();
          }
          if (Types && mode) {
            dispatchAction({ type: Types.ACTIONS.SWITCH_MODE, mode: mode }, { silent: true });
            if (activeScene && activeScene.renderActiveMode) {
              activeScene.renderActiveMode(mode);
            }
          }
        });
      })(modeBtns[i]);
    }

    // 5 Vehicle Variant Chips
    var carBtns = document.querySelectorAll('.car-chip-btn');
    for (var j = 0; j < carBtns.length; j++) {
      (function (btn) {
        btn.addEventListener('pointerdown', function () {
          applyDomJellyBounce(btn);
          var variant = btn.getAttribute('data-variant');
          if (Types && variant) {
            dispatchAction({ type: Types.ACTIONS.SELECT_CAR_VARIANT, variant: variant });
            if (Audio) {
              if (variant === 'fire_truck' || variant === 'police_car') {
                Audio.playSiren(variant);
              } else if (variant === 'rainbow_racer') {
                Audio.playPaintSplash();
              } else {
                Audio.playHonk();
              }
            }
            if (activeScene && activeScene.syncVroomyVariantSprite) {
              activeScene.syncVroomyVariantSprite();
              activeScene.spawnShockwaveRing(activeScene.vroomyContainer.x, activeScene.vroomyContainer.y, 0xfbbf24);
            }
          }
        });
      })(carBtns[j]);
    }

    // Star Reward Pill
    var starPill = document.getElementById('star-pill-btn');
    if (starPill) {
      starPill.addEventListener('pointerdown', function () {
        applyDomJellyBounce(starPill);
        if (Audio) Audio.playFanfare();
        if (Types) dispatchAction({ type: Types.ACTIONS.OPEN_GIFT_STICKER });
        if (activeScene && activeScene.spawnConfettiShower) {
          activeScene.spawnConfettiShower();
        }
      });
    }

    // Sticker Sandbox Modal Controls
    var openStickerBtn = document.getElementById('open-sticker-btn');
    if (openStickerBtn) {
      openStickerBtn.addEventListener('pointerdown', function () {
        applyDomJellyBounce(openStickerBtn);
        if (Audio) Audio.playPop();
        if (Types) dispatchAction({ type: Types.ACTIONS.OPEN_STICKER_BOOK });
      });
    }

    var closeStickerBtn = document.getElementById('close-sticker-btn');
    if (closeStickerBtn) {
      closeStickerBtn.addEventListener('pointerdown', function () {
        applyDomJellyBounce(closeStickerBtn);
        if (Audio) Audio.playPop();
        if (Types) dispatchAction({ type: Types.ACTIONS.CLOSE_STICKER_BOOK }, { silent: true });
      });
    }

    var clearStickersBtn = document.getElementById('clear-placed-stickers-btn');
    if (clearStickersBtn) {
      clearStickersBtn.addEventListener('pointerdown', function () {
        applyDomJellyBounce(clearStickersBtn);
        if (Audio) Audio.playPop();
        clearAllPlacedStickers();
      });
    }

    // Sound Mute Toggle (Custom Vector SVG Swap)
    var soundBtn = document.getElementById('sound-toggle-btn');
    var soundOnSvg = document.getElementById('sound-on-svg');
    var soundOffSvg = document.getElementById('sound-off-svg');
    if (soundBtn) {
      soundBtn.addEventListener('pointerdown', function () {
        applyDomJellyBounce(soundBtn);
        if (Audio) {
          var isMuted = Audio.toggleMute();
          if (soundOnSvg && soundOffSvg) {
            soundOnSvg.classList.toggle('hidden-svg', isMuted);
            soundOffSvg.classList.toggle('hidden-svg', !isMuted);
          }
          if (!isMuted) {
            Audio.startHappyBgm();
            Audio.playHonk();
          }
        }
      });
    }

    // =========================================================================
    // [MQS-4] 3-Second Hold Parental Gate & Cognitive STEAM Report Modal
    // =========================================================================
    var gateBtn = document.getElementById('parental-gate-btn');
    var holdCircle = document.getElementById('parental-hold-circle');
    var gateLabel = document.getElementById('parental-gate-label');
    var closeParentBtn = document.getElementById('close-parent-report-btn');
    var RING_CIRCUMFERENCE = 56.55;
    var holdStartMs = 0;
    var holdRafId = null;
    var isHoldingGate = false;

    function resetGateRing() {
      isHoldingGate = false;
      if (holdRafId && typeof window !== 'undefined') {
        window.cancelAnimationFrame(holdRafId);
        holdRafId = null;
      }
      if (gateBtn) gateBtn.classList.remove('holding');
      if (holdCircle) holdCircle.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
      if (gateLabel) gateLabel.textContent = '학부모 발달 리포트 (3초 홀드)';
    }

    function tickGateHold() {
      if (!isHoldingGate) return;
      var elapsed = Date.now() - holdStartMs;
      var ratio = Math.min(1, elapsed / 3000);
      if (holdCircle) {
        holdCircle.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));
      }
      if (gateLabel) {
        var rem = Math.max(1, Math.ceil((3000 - elapsed) / 1000));
        gateLabel.textContent = '잠금 해제 중... ' + rem + '초';
      }
      if (elapsed >= 3000) {
        resetGateRing();
        if (Audio) Audio.playMagneticSnap();
        if (Types) {
          dispatchAction({ type: Types.ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: 3100 }, { silent: true });
        }
        return;
      }
      if (typeof window !== 'undefined') {
        holdRafId = window.requestAnimationFrame(tickGateHold);
      }
    }

    if (gateBtn) {
      gateBtn.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        isHoldingGate = true;
        holdStartMs = Date.now();
        gateBtn.classList.add('holding');
        try { gateBtn.setPointerCapture(e.pointerId); } catch (err) {}
        tickGateHold();
      });

      var cancelOrFinishHold = function () {
        if (!isHoldingGate) return;
        var elapsed = Date.now() - holdStartMs;
        resetGateRing();
        if (elapsed < 3000) {
          applyDomJellyBounce(gateBtn);
          if (Types) {
            dispatchAction({ type: Types.ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: elapsed }, { silent: true });
          }
        }
      };

      gateBtn.addEventListener('pointerup', cancelOrFinishHold);
      gateBtn.addEventListener('pointercancel', cancelOrFinishHold);
      gateBtn.addEventListener('lostpointercapture', cancelOrFinishHold);
    }

    if (closeParentBtn) {
      closeParentBtn.addEventListener('pointerdown', function () {
        applyDomJellyBounce(closeParentBtn);
        if (Types) {
          dispatchAction({ type: Types.ACTIONS.CLOSE_PARENTAL_REPORT }, { silent: true });
        }
      });
    }

    // Child Name Personalization inside Parental Report Modal (Zero-friction launch!)
    var nameInput = document.getElementById('player-name-input');
    var saveNameBtn = document.getElementById('save-player-name-btn');
    var savedName = '';
    try {
      savedName = window.localStorage ? (window.localStorage.getItem('GAME_TODDLER_NAME') || '') : '';
    } catch (e) {}

    if (savedName && Audio && Audio.setPlayerName) {
      Audio.setPlayerName(savedName);
      if (nameInput) nameInput.value = savedName;
    }

    function saveChildName() {
      var clean = (nameInput ? nameInput.value : '').trim();
      if (Audio && Audio.setPlayerName) {
        Audio.setPlayerName(clean);
      }
      try {
        if (window.localStorage) {
          window.localStorage.setItem('GAME_TODDLER_NAME', clean);
        }
      } catch (e) {}
      if (Audio) {
        Audio.startHappyBgm();
        Audio.greetPlayer(clean);
      }
      var voc = (Audio && Audio.getKoreanVocative) ? Audio.getKoreanVocative(clean) : clean;
      if (voc) {
        showBilingualToast('HELLO, ' + clean.toUpperCase() + '!', voc + ' 안녕! 부릉이랑 신나게 놀자!');
      }
    }

    if (saveNameBtn) {
      saveNameBtn.addEventListener('pointerdown', function () {
        applyDomJellyBounce(saveNameBtn);
        saveChildName();
      });
    }
    if (nameInput) {
      nameInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') saveChildName();
      });
    }
  }

  function initApp() {
    var Engine = getEngine();
    if (Engine && !appState) {
      appState = Engine.createInitialState();
    }
    bindDomEvents();
    syncHudFromState();

    if (typeof window !== 'undefined' && typeof Phaser !== 'undefined') {
      var scenes = createPhaserScenes();
      var config = {
        type: Phaser.AUTO,
        parent: 'phaser-stage',
        width: 960,
        height: 540,
        transparent: true,
        scale: {
          mode: Phaser.Scale.FIT,
          autoCenter: Phaser.Scale.CENTER_BOTH
        },
        scene: scenes
      };
      window.__GAME_PHASER_INSTANCE__ = new Phaser.Game(config);
    }
  }

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
  }

  return {
    initApp: initApp,
    dispatchAction: dispatchAction,
    getState: function () {
      return appState;
    }
  };
});
