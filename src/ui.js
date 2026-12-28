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
    art_xylophone: 'bg_phonics',
    peekaboo_safari: 'bg_peekaboo_safari',
    kitchen_treats: 'bg_kitchen_cafe',
    car_assembly: 'bg_carwash',
    picture_puzzle: 'bg_peekaboo_safari',
    color_sort: 'bg_kitchen_cafe',
    size_order: 'bg_bridge',
    memory_cards: 'bg_kitchen_cafe',
    hangul_play: 'bg_phonics',
    alphabet_play: 'bg_phonics',
    number_play: 'bg_phonics',
    good_habits: 'playworld_bg',
    spooky_flashlight: 'bg_dokkaebi_yard',
    dokkaebi_redlight: 'bg_dokkaebi_road',
    dokkaebi_magic: 'bg_dokkaebi_house'
  };

  var SPOOKY_WORLD_MODES = ['spooky_flashlight', 'dokkaebi_redlight', 'dokkaebi_magic'];

  function isSpookyWorldMode(modeId) {
    return SPOOKY_WORLD_MODES.indexOf(modeId) !== -1;
  }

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
    { id: 'sticker_star_booster', nameKo: '별빛 부스터', nameEn: 'Star Booster', frameIdx: 15, voiceKey: 'shape_star' },
    { id: 'sticker_dokkaebi_creep', nameKo: '장난 청도깨비', nameEn: 'Sneaky Dokkaebi', singleKey: 'dokkaebi_creep_clean', voiceKey: 'spooky_dokkaebi_boo' },
    { id: 'sticker_dokkaebi_shy', nameKo: '앗 들켰다 도깨비', nameEn: 'Shy Dokkaebi', singleKey: 'dokkaebi_shy_clean', voiceKey: 'spooky_caught' },
    { id: 'sticker_dokkaebi_king', nameKo: '대왕 적도깨비', nameEn: 'Dokkaebi King', singleKey: 'dokkaebi_king_clean', voiceKey: 'spooky_king' },
    { id: 'sticker_shadow_ender', nameKo: '보라눈 그림자', nameEn: 'Purple Shadow', singleKey: 'shadow_ender_clean', voiceKey: 'spooky_warp' },
    { id: 'sticker_boo_ghost', nameKo: '부끄 꼬마유령', nameEn: 'Shy Boo Ghost', singleKey: 'boo_ghost_creep_clean', voiceKey: 'spooky_boo' },
    { id: 'sticker_boo_ghost_shy', nameKo: '앗 들켰다 유령', nameEn: 'Blushing Boo', singleKey: 'boo_ghost_shy_clean', voiceKey: 'spooky_caught' },
    { id: 'sticker_dokkaebi_flame', nameKo: '푸른 도깨비불', nameEn: 'Spirit Flame', singleKey: 'dokkaebi_flame_clean', voiceKey: 'spooky_flame' },
    { id: 'sticker_dokkaebi_egg', nameKo: '미스터리 도깨비 알', nameEn: 'Mystery Egg', singleKey: 'dokkaebi_egg_clean', voiceKey: 'spooky_egg' }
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
    if (stickersEl) stickersEl.textContent = appState.unlockedStickers.length + ' / ' + STICKER_META.length;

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
      stickerCountEl.textContent = appState.unlockedStickers.length + '/' + STICKER_META.length;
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
    saveStickerBookPersistence();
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

    var bundle = typeof window !== 'undefined' ? window.SnowmanAssetBundle : null;
    var dockSlots = document.querySelectorAll('.mode-icon-slot, .world-tab-icon-mini, .portal-peek-icon');
    for (var k = 0; k < dockSlots.length; k++) {
      var slot = dockSlots[k];
      var singleKeyAttr = slot.getAttribute('data-single-key');
      var carFrameAttr = slot.getAttribute('data-frame');
      var toyFrameAttr = slot.getAttribute('data-toy-frame');
      if (singleKeyAttr && bundle && bundle.PNG_TEXTURES && bundle.PNG_TEXTURES[singleKeyAttr]) {
        slot.innerHTML = '<img src="' + bundle.PNG_TEXTURES[singleKeyAttr].dataUri + '" alt="" />';
      } else if (carFrameAttr !== null) {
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

  var STICKER_STORAGE_KEY = 'GAME_STICKER_SAVE_V1';

  function saveStickerBookPersistence() {
    if (typeof localStorage === 'undefined' || !appState) return;
    try {
      var stage = typeof document !== 'undefined' ? document.getElementById('sticker-sandbox-stage') : null;
      var placed = [];
      if (stage) {
        var nodes = stage.querySelectorAll('.placed-sandbox-sticker');
        for (var i = 0; i < nodes.length; i++) {
          placed.push({
            id: nodes[i].getAttribute('data-sticker-id'),
            left: nodes[i].style.left,
            top: nodes[i].style.top
          });
        }
      }
      var worldPlaced = [];
      if (activeScene && activeScene.placedWorldStickersContainer && activeScene.placedWorldStickersContainer.list) {
        var wList = activeScene.placedWorldStickersContainer.list;
        for (var w = 0; w < wList.length; w++) {
          var wNode = wList[w];
          if (wNode && wNode._stickerId) {
            worldPlaced.push({
              id: wNode._stickerId,
              x: Math.round(wNode.x),
              y: Math.round(wNode.y)
            });
          }
        }
      }
      localStorage.setItem(STICKER_STORAGE_KEY, JSON.stringify({
        unlockedStickers: appState.unlockedStickers || [],
        placedStickers: placed,
        worldStickers: worldPlaced
      }));
    } catch (err) {}
  }

  function restoreStickerBookPersistence() {
    if (typeof localStorage === 'undefined' || !appState) return;
    try {
      var raw = localStorage.getItem(STICKER_STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.unlockedStickers)) {
        parsed.unlockedStickers.forEach(function (sid) {
          if (appState.unlockedStickers.indexOf(sid) === -1) {
            appState.unlockedStickers.push(sid);
          }
        });
      }
      if (parsed && Array.isArray(parsed.placedStickers)) {
        parsed.placedStickers.forEach(function (ps) {
          var meta = null;
          for (var i = 0; i < STICKER_META.length; i++) {
            if (STICKER_META[i].id === ps.id) { meta = STICKER_META[i]; break; }
          }
          if (meta) {
            var stageCheck = typeof document !== 'undefined' ? document.getElementById('sticker-sandbox-stage') : null;
            var alreadyExists = stageCheck && stageCheck.querySelector('.placed-sandbox-sticker[data-sticker-id="' + ps.id + '"][data-pos-key="' + (ps.left + '_' + ps.top) + '"]');
            if (!alreadyExists) {
              spawnStickerInSandboxAndWorld(meta, ps.left, ps.top, true, true);
            }
          }
        });
      }
      if (parsed && Array.isArray(parsed.worldStickers) && activeScene && activeScene.spawnInteractiveWorldSticker) {
        if (activeScene.placedWorldStickersContainer && activeScene.placedWorldStickersContainer.list && activeScene.placedWorldStickersContainer.list.length === 0) {
          parsed.worldStickers.forEach(function (ws) {
            var wMeta = null;
            for (var j = 0; j < STICKER_META.length; j++) {
              if (STICKER_META[j].id === ws.id) { wMeta = STICKER_META[j]; break; }
            }
            if (wMeta) {
              activeScene.spawnInteractiveWorldSticker(wMeta, ws.x, ws.y, true);
            }
          });
        }
      }
    } catch (err) {}
  }

  function spawnStickerInSandboxAndWorld(item, presetLeft, presetTop, skipSave, sandboxOnly) {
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
      var stageW = rect.width > 60 ? rect.width : 640;
      var stageH = rect.height > 40 ? rect.height : 168;
      var sx = Math.round(70 + Math.random() * Math.max(120, stageW - 140));
      var sy = Math.round(52 + Math.random() * Math.max(40, stageH - 104));

      var stEl = document.createElement('img');
      stEl.className = 'placed-sandbox-sticker';
      stEl.setAttribute('data-sticker-id', item.id);
      stEl.setAttribute('data-pos-key', (presetLeft || (sx + 'px')) + '_' + (presetTop || (sy + 'px')));
      stEl.draggable = false;
      stEl.src = imgSrc;
      stEl.alt = item.nameEn;
      stEl.style.left = presetLeft || (sx + 'px');
      stEl.style.top = presetTop || (sy + 'px');

      var isDragging = false;
      var movedDist = 0;
      var startClientX = 0;
      var startClientY = 0;
      var lastTapAt = 0;

      var endDrag = function () {
        if (isDragging) {
          isDragging = false;
          stEl.setAttribute('data-pos-key', stEl.style.left + '_' + stEl.style.top);
          saveStickerBookPersistence();
        }
      };

      stEl.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        e.stopPropagation();
        isDragging = true;
        movedDist = 0;
        startClientX = e.clientX;
        startClientY = e.clientY;
        try { stEl.setPointerCapture(e.pointerId); } catch (err) {}
      });
      stEl.addEventListener('pointermove', function (e) {
        if (!isDragging) return;
        e.preventDefault();
        movedDist += Math.hypot(e.clientX - startClientX, e.clientY - startClientY);
        startClientX = e.clientX;
        startClientY = e.clientY;
        var r = stage.getBoundingClientRect();
        var rw = r.width > 60 ? r.width : 640;
        var rh = r.height > 40 ? r.height : 168;
        stEl.style.left = Math.max(28, Math.min(rw - 28, e.clientX - r.left)) + 'px';
        stEl.style.top = Math.max(28, Math.min(rh - 28, e.clientY - r.top)) + 'px';
      });
      stEl.addEventListener('pointerup', function () {
        var wasTap = movedDist < 8;
        endDrag();
        if (wasTap) {
          var now = Date.now();
          if (now - lastTapAt < 320) {
            stEl.remove();
            saveStickerBookPersistence();
            return;
          }
          lastTapAt = now;
          applyDomJellyBounce(stEl);
          if (Audio) {
            Audio.playPop();
            Audio.speakSimpleWord(item.nameEn, item.nameKo);
          }
          showBilingualToast(item.nameEn.toUpperCase(), item.nameKo);
        }
      });
      stEl.addEventListener('pointercancel', endDrag);
      stEl.addEventListener('lostpointercapture', endDrag);
      stage.appendChild(stEl);
    }

    // Also spawn draggable interactive toy sticker right onto the Phaser PlayWorld stage so kids can drag & play with it on the screen!
    if (!sandboxOnly && activeScene && activeScene.spawnInteractiveWorldSticker) {
      activeScene.spawnInteractiveWorldSticker(item, null, null, skipSave);
    }
    if (!skipSave) saveStickerBookPersistence();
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
    saveStickerBookPersistence();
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
      img.draggable = false;
      if (item.singleKey && bundle && bundle.PNG_TEXTURES[item.singleKey]) {
        img.src = bundle.PNG_TEXTURES[item.singleKey].dataUri;
      } else if (typeof item.frameIdx === 'number' && croppedFrameDataUris[item.frameIdx]) {
        img.src = croppedFrameDataUris[item.frameIdx];
      }
      img.alt = item.nameKo;

      var label = document.createElement('div');
      label.className = 'sticker-name';
      label.textContent = isUnlocked ? (item.nameKo) : '터치해서 꺼내기!';

      cell.appendChild(img);
      cell.appendChild(label);

      cell.addEventListener('pointerdown', function (e) {
        e.preventDefault();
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
          'bg_phonics',
          'dokkaebi_creep_clean',
          'dokkaebi_shy_clean',
          'dokkaebi_king_clean',
          'shadow_ender_clean',
          'boo_ghost_creep_clean',
          'boo_ghost_shy_clean',
          'dokkaebi_egg_clean',
          'dokkaebi_flame_clean',
          'dokkaebi_back_clean',
          'boo_ghost_back_clean',
          'dokkaebi_king_back_clean',
          'bg_dokkaebi_yard',
          'bg_dokkaebi_road',
          'bg_dokkaebi_house'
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
                    // Load New Modes HD Assets (Peek-a-Boo Safari & Color Kitchen)
                    var extraCount = 0;
                    var extraList = [];
                    if (bundle.bg_peekaboo_safari) extraList.push({ key: 'bg_peekaboo_safari', uri: bundle.bg_peekaboo_safari, sheet: false });
                    if (bundle.bg_kitchen_cafe) extraList.push({ key: 'bg_kitchen_cafe', uri: bundle.bg_kitchen_cafe, sheet: false });
                    if (bundle.new_modes_sheet_clean) extraList.push({ key: 'new_modes_sheet', uri: bundle.new_modes_sheet_clean, sheet: true });
                    if (bundle.good_habits_sheet_clean) extraList.push({ key: 'good_habits_sheet', uri: bundle.good_habits_sheet_clean, sheet: true });
                    if (bundle.spooky_props_sheet_clean) extraList.push({ key: 'spooky_props_sheet', uri: bundle.spooky_props_sheet_clean, sheet: true });
                    if (bundle.house_fire_clean) extraList.push({ key: 'house_fire_clean', uri: bundle.house_fire_clean, sheet: false });
                    if (bundle.paper_sheet_clean) extraList.push({ key: 'paper_sheet_clean', uri: bundle.paper_sheet_clean, sheet: false });
                    if (bundle.crosswalk_road_clean) extraList.push({ key: 'crosswalk_road_clean', uri: bundle.crosswalk_road_clean, sheet: false });
                    if (bundle.train_car_clean) extraList.push({ key: 'train_car_clean', uri: bundle.train_car_clean, sheet: false });
                    if (bundle.finish_arch_clean) extraList.push({ key: 'finish_arch_clean', uri: bundle.finish_arch_clean, sheet: false });

                    function finishBoot() {
                      restoreStickerBookPersistence();
                      syncHudFromState();
                      scene.scene.start('PlayWorldScene');
                    }

                    if (extraList.length === 0) {
                      finishBoot();
                    } else {
                      extraList.forEach(function (item) {
                        var exImg = new Image();
                        exImg.onload = function () {
                          if (!scene.textures.exists(item.key)) {
                            if (item.sheet) {
                              scene.textures.addSpriteSheet(item.key, exImg, { frameWidth: 256, frameHeight: 256 });
                              // Hydrate dock buttons with [data-new-frame] ONLY from new_modes_sheet!
                              if (item.key === 'new_modes_sheet') {
                                try {
                                  var newSlots = document.querySelectorAll('.mode-icon-slot[data-new-frame]');
                                  for (var n = 0; n < newSlots.length; n++) {
                                    var fIdx = parseInt(newSlots[n].getAttribute('data-new-frame'), 10);
                                    if (!isNaN(fIdx)) {
                                      var c = document.createElement('canvas');
                                      c.width = 96;
                                      c.height = 96;
                                      var g = c.getContext('2d');
                                      var sx = (fIdx % 4) * 256;
                                      var sy = Math.floor(fIdx / 4) * 256;
                                      g.drawImage(exImg, sx, sy, 256, 256, 0, 0, 96, 96);
                                      newSlots[n].innerHTML = '<img src="' + c.toDataURL('image/png') + '" alt="" />';
                                    }
                                  }
                                } catch (e) {}
                              }
                            } else {
                              scene.textures.addImage(item.key, exImg);
                            }
                          }
                          extraCount += 1;
                          if (extraCount === extraList.length) finishBoot();
                        };
                        exImg.onerror = function () {
                          extraCount += 1;
                          if (extraCount === extraList.length) finishBoot();
                        };
                        exImg.src = item.uri;
                      });
                    }
                  };
                  toysImg.src = bundle.PNG_TEXTURES.toys_spritesheet_clean.dataUri;
                } else {
                  prepareHudThumbnails(carsImg, null);
                  restoreStickerBookPersistence();
                  syncHudFromState();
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
        restoreStickerBookPersistence();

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
        scene.vroomyDecalsGroup = scene.add.container(0, 0);

        scene.vroomyContainer.add([
          scene.vroomyShadow,
          scene.nitroFlameOuter,
          scene.nitroFlameInner,
          scene.passengerSprite,
          scene.vroomy,
          scene.vroomyDecalBadge,
          scene.vroomyDecalsGroup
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

        // Cute Cartoon White-Gloved Hand Pointer + Click Ripple Ring (Vector Graphics, zero OS emoji)
        scene.guideHand = scene.add.container(480, 380).setDepth(94).setAlpha(0);
        scene.guideHandRipple = scene.add.circle(-14, -26, 12, 0xfef08a, 0.35).setStrokeStyle(3, 0xfbbf24, 0.95);
        var handG = scene.add.graphics();
        // Black outline + crisp white cartoon glove (index finger pointing up-left at (-12, -26))
        handG.lineStyle(3.5, 0x0f172a, 1);
        handG.fillStyle(0xffffff, 1);
        // Palm
        handG.fillRoundedRect(-18, -6, 36, 32, 14);
        handG.strokeRoundedRect(-18, -6, 36, 32, 14);
        // Thumb (left)
        handG.fillRoundedRect(-28, 2, 16, 14, 7);
        handG.strokeRoundedRect(-28, 2, 16, 14, 7);
        // Index finger (pointing up)
        handG.fillRoundedRect(-18, -32, 13, 30, 6.5);
        handG.strokeRoundedRect(-18, -32, 13, 30, 6.5);
        // Curled middle, ring, pinky fingers
        handG.fillRoundedRect(-4, -12, 11, 14, 5);
        handG.strokeRoundedRect(-4, -12, 11, 14, 5);
        handG.fillRoundedRect(7, -9, 10, 13, 5);
        handG.strokeRoundedRect(7, -9, 10, 13, 5);
        // Glove cuff (bright sky-blue)
        handG.fillStyle(0x38bdf8, 1);
        handG.fillRoundedRect(-15, 22, 30, 10, 4);
        handG.strokeRoundedRect(-15, 22, 30, 10, 4);
        // Soft specular highlight on palm
        handG.fillStyle(0xe0f2fe, 0.7);
        handG.fillCircle(4, 10, 6);
        scene.guideHand.add([scene.guideHandRipple, handG]);
        scene.guideHandVisible = false;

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
        var initMenu = document.getElementById('main-menu-overlay');
        if (initMenu && !initMenu.classList.contains('hidden')) {
          scene.scene.pause();
        }
      },

      update: function (time, delta) {
        if (typeof this.activeSpookyTick === 'function') {
          this.activeSpookyTick(time, delta);
        }
        var isIdleBusy = Boolean(this.isFuelLaunching || this.isSmashingTower || this.isXyloAutoPlaying || this.isBoardingAnim || this.isEggModalOpen);
        var isModalOpen = Boolean(appState && (appState.stickerBookOpen || appState.parentalReportOpen));
        var isNewLogicMode = Boolean(appState && ['peekaboo_safari', 'kitchen_treats', 'car_assembly', 'picture_puzzle', 'color_sort', 'size_order', 'memory_cards', 'hangul_play', 'alphabet_play', 'number_play', 'good_habits', 'spooky_flashlight', 'dokkaebi_redlight', 'dokkaebi_magic'].indexOf(appState.mode) !== -1);
        if (isIdleBusy || isModalOpen || isNewLogicMode) {
          this.lastInputTime = time;
          if (this.guideHandVisible) {
            this.hideFingerHint();
          }
        } else if (time - this.lastInputTime > 4800 && !this.guideHandVisible) {
          this.showFingerHint();
        }
        if (appState && appState.mode === 'town_hub') {
          this.updateTownTrackDriving(time, delta);
        }
      },

      getModeHintSpec: function () {
        var mode = appState ? appState.mode : 'town_hub';
        if (mode === 'town_hub') {
          var target = (this.townRampPads && this.townRampPads[0]) || (this.townCollectibles && this.townCollectibles[0]);
          return {
            type: 'tap',
            x: target ? target.x : 480,
            y: target ? target.y : 395
          };
        }
        if (mode === 'art_carwash') {
          var cw = appState ? appState.carwash : null;
          if (cw && cw.mudLevel > 0) {
            return { type: 'drag', fromX: 180, fromY: 466, toX: 480, toY: 292 };
          }
          if (cw && cw.foamLevel > 0) {
            return { type: 'drag', fromX: 280, fromY: 466, toX: 480, toY: 292 };
          }
          return { type: 'drag', fromX: 380, fromY: 466, toX: 480, toY: 292 };
        }
        if (mode === 'math_fuel') {
          var fx = this.fuelHintFrom ? this.fuelHintFrom.x : 360;
          var fy = this.fuelHintFrom ? this.fuelHintFrom.y : 468;
          return { type: 'drag', fromX: fx, fromY: fy, toX: 285, toY: 342 };
        }
        if (mode === 'math_bridge') {
          if (this.bridgeHintFrom && this.bridgeHintTo) {
            return {
              type: 'drag',
              fromX: this.bridgeHintFrom.x,
              fromY: this.bridgeHintFrom.y,
              toX: this.bridgeHintTo.x,
              toY: this.bridgeHintTo.y
            };
          }
          return { type: 'drag', fromX: 255, fromY: 462, toX: 342, toY: 196 };
        }
        if (mode === 'art_xylophone') {
          var xPos = this.xyloHintPos || { x: 165, y: 446 };
          return { type: 'tap', x: xPos.x, y: xPos.y };
        }
        return { type: 'tap', x: 480, y: 340 };
      },

      showFingerHint: function () {
        if (!this.guideHand) return;
        this.guideHandVisible = true;
        this.tweens.killTweensOf(this.guideHand);
        this.tweens.killTweensOf(this.guideHandRipple);
        var spec = this.getModeHintSpec();
        var hand = this.guideHand;
        var ripple = this.guideHandRipple;

        if (spec.type === 'drag') {
          hand.setPosition(spec.fromX + 12, spec.fromY + 26).setScale(0.95).setAlpha(0.96);
          ripple.setScale(0.8).setAlpha(0.6);
          this.tweens.add({
            targets: hand,
            x: spec.toX + 12,
            y: spec.toY + 26,
            duration: 1050,
            hold: 260,
            repeatDelay: 220,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });
          this.tweens.add({
            targets: ripple,
            scale: 1.5,
            alpha: 0.15,
            duration: 700,
            yoyo: true,
            repeat: -1
          });
        } else {
          hand.setPosition(spec.x + 12, spec.y + 26).setScale(1).setAlpha(0.96);
          ripple.setScale(0.6).setAlpha(0.85);
          this.tweens.add({
            targets: hand,
            y: spec.y + 18,
            scale: 0.88,
            duration: 380,
            yoyo: true,
            repeat: -1,
            ease: 'Quad.easeInOut'
          });
          this.tweens.add({
            targets: ripple,
            scale: 1.9,
            alpha: 0,
            duration: 760,
            repeat: -1,
            ease: 'Quad.easeOut'
          });
        }
      },

      hideFingerHint: function () {
        if (!this.guideHand) return;
        this.guideHandVisible = false;
        if (this.initialHintTimer) {
          this.initialHintTimer.remove(false);
          this.initialHintTimer = null;
        }
        this.tweens.killTweensOf(this.guideHand);
        this.tweens.killTweensOf(this.guideHandRipple);
        this.guideHand.setAlpha(0);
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
        if (!charImg || !charImg.scene || charImg._isBouncing) return;
        charImg._isBouncing = true;
        charImg.y = 0;
        this.tweens.add({
          targets: charImg,
          y: -22,
          duration: 165,
          yoyo: true,
          ease: 'Quad.easeOut',
          onComplete: function () {
            charImg.y = 0;
            charImg._isBouncing = false;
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
        if (typeof target.setDisplaySize === 'function') {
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
        } else if (typeof target.setScale === 'function') {
          target.setScale(1.12, 0.88);
          this.tweens.add({
            targets: target,
            scaleX: 1,
            scaleY: 1,
            duration: 260,
            ease: 'Back.easeOut'
          });
        }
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
        // Record current mode as completed for 1-game-per-row progressive unlock!
        if (appState && appState.mode && typeof window !== 'undefined' && window.localStorage) {
          try {
            var rawC = window.localStorage.getItem('game_completed_modes_v1');
            var arrC = rawC ? JSON.parse(rawC) : [];
            if (!Array.isArray(arrC)) arrC = [];
            if (arrC.indexOf(appState.mode) === -1) {
              arrC.push(appState.mode);
              window.localStorage.setItem('game_completed_modes_v1', JSON.stringify(arrC));
            }
          } catch (e) {}
        }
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
        // Trigger Mystery Dokkaebi Egg Surprise ONLY inside Page-2 Spooky World modes!
        // (Zero spooky contamination & ZERO nagging next-mode recommendations in Page-1 Playground!)
        if (!this.isEggModalOpen && appState && isSpookyWorldMode(appState.mode)) {
          this.roundClearsSinceEgg = (this.roundClearsSinceEgg || 0) + 1;
          if (typeof this.updateEggProgressHud === 'function') {
            this.updateEggProgressHud();
          }
          if (this.roundClearsSinceEgg >= 2 && typeof this.showMysteryEggReward === 'function') {
            this.roundClearsSinceEgg = 0;
            if (typeof this.updateEggProgressHud === 'function') this.updateEggProgressHud();
            var eggScene = this;
            this.time.delayedCall(1250, function () {
              if (eggScene && !eggScene.isEggModalOpen && appState && isSpookyWorldMode(appState.mode)) {
                eggScene.showMysteryEggReward();
              }
            });
          }
        }
      },

      // Persistent Top-Right Mini Mystery Egg Gauge (STRICTLY scoped to Page-2 Spooky World modes!)
      updateEggProgressHud: function () {
        var scene = this;
        var Audio = getAudio();
        var inSpookyWorld = Boolean(appState && isSpookyWorldMode(appState.mode));
        if (!inSpookyWorld) {
          if (scene.eggHudWrap && scene.eggHudWrap.active) {
            scene.eggHudWrap.setVisible(false);
          }
          return;
        }
        if (!scene.textures || !scene.textures.exists('dokkaebi_egg_clean')) return;
        if (!scene.eggHudWrap || !scene.eggHudWrap.active) {
          var wrap = scene.add.container(896, 52).setDepth(118);
          var bg = drawRoundedCard(scene, 0, 0, 102, 48, 22, 0x1e1b4b, 0.86, 0xa855f7, 2.5);
          var icon = scene.add.image(-24, 0, 'dokkaebi_egg_clean').setDisplaySize(36, 36);
          var txt = scene.add.text(20, 0, '0/2', {
            fontFamily: FONT_STACK, fontSize: '16px', fontStyle: '900', color: '#FEF08A'
          }).setOrigin(0.5);
          var hit = scene.add.rectangle(0, 0, 102, 48, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          wrap.add([bg, icon, txt, hit]);
          hit.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            if (Audio) Audio.playEggCrack(1);
            scene.tweens.add({ targets: icon, angle: { from: -14, to: 14 }, duration: 85, yoyo: true, repeat: 2, onComplete: function () { icon.setAngle(0); } });
          });
          scene.eggHudWrap = wrap;
          scene.eggHudIcon = icon;
          scene.eggHudTxt = txt;
        }
        scene.eggHudWrap.setVisible(true);
        var count = Math.min(2, scene.roundClearsSinceEgg || 0);
        if (scene.eggHudTxt && scene.eggHudTxt.active) {
          scene.eggHudTxt.setText(count + '/2');
        }
        if (count === 1 && scene.eggHudIcon && scene.eggHudIcon.active) {
          scene.tweens.add({ targets: scene.eggHudIcon, scale: 1.24, duration: 180, yoyo: true, ease: 'Back.easeOut' });
        }
      },

      // =========================================================================
      // SPOOKY WORLD REWARD LOOP: MYSTERY DOKKAEBI EGG (Page-2 Spooky Modes Only!)
      // =========================================================================
      showMysteryEggReward: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();
        if (scene.isEggModalOpen) return;
        scene.isEggModalOpen = true;

        var overlay = scene.add.container(0, 0).setDepth(160);
        scene.eggOverlayContainer = overlay;

        var dim = scene.add.rectangle(480, 270, 960, 540, 0x090b22, 0.78).setInteractive();
        var titleBg = drawRoundedCard(scene, 480, 74, 440, 58, 26, 0x312e81, 0.96, 0xfbbf24, 4);
        var titleTxt = scene.add.text(480, 74, '미스터리 도깨비 알! 톡! 톡! 톡!', {
          fontFamily: FONT_STACK,
          fontSize: '23px',
          fontStyle: '900',
          color: '#FEF08A'
        }).setOrigin(0.5);

        // Giant Wobbling Mystery Dokkaebi Egg (HD AI Sprite!)
        var eggGlow = scene.add.circle(480, 286, 118, 0x38bdf8, 0.24);
        var eggSpr = scene.add.image(480, 286, 'dokkaebi_egg_clean').setDisplaySize(224, 224).setInteractive({ useHandCursor: true });
        var tapMeterTxt = scene.add.text(480, 440, '0 / 3', {
          fontFamily: FONT_STACK,
          fontSize: '30px',
          fontStyle: '900',
          color: '#7DD3FC',
          stroke: '#0F172A',
          strokeThickness: 6
        }).setOrigin(0.5);

        overlay.add([dim, titleBg, titleTxt, eggGlow, eggSpr, tapMeterTxt]);

        scene.tweens.add({
          targets: eggSpr,
          angle: { from: -7, to: 7 },
          duration: 360,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });
        scene.tweens.add({
          targets: eggGlow,
          scale: { from: 0.92, to: 1.15 },
          alpha: { from: 0.16, to: 0.36 },
          duration: 620,
          yoyo: true,
          repeat: -1
        });

        if (Audio) {
          Audio.playSpookyCreep();
          Audio.speakByKey('spooky_egg');
        }

        var taps = 0;
        var hatched = false;

        function handleEggTap() {
          if (hatched) return;
          taps += 1;
          tapMeterTxt.setText(taps + ' / 3');
          if (Audio) Audio.playEggCrack(taps);
          scene.spawnStarburst(480, 286, 10 + taps * 4);
          scene.cameras.main.shake(120, 0.006 + taps * 0.002);
          scene.tweens.add({
            targets: eggSpr,
            scaleX: 1.24,
            scaleY: 0.82,
            duration: 110,
            yoyo: true,
            ease: 'Back.easeOut'
          });

          if (taps >= 3) {
            hatched = true;
            eggSpr.disableInteractive();
            if (Audio) {
              Audio.playDokkaebiClub();
              Audio.playFanfare();
            }

            // Prefer unlocking Spooky World stickers first!
            var spookyStickers = STICKER_META.filter(function (sm) {
              return sm.id.indexOf('dokkaebi') !== -1 || sm.id.indexOf('boo') !== -1 || sm.id.indexOf('shadow') !== -1;
            });
            var pool = spookyStickers.length > 0 ? spookyStickers : STICKER_META;
            var chosenMeta = pool[Phaser.Math.Between(0, pool.length - 1)];
            if (appState && Array.isArray(appState.unlockedStickers)) {
              for (var si = 0; si < pool.length; si++) {
                if (appState.unlockedStickers.indexOf(pool[si].id) === -1) {
                  chosenMeta = pool[si];
                  break;
                }
              }
            }
            if (Types) {
              dispatchAction({ type: Types.ACTIONS.OPEN_GIFT_STICKER, stickerId: chosenMeta.id }, { silent: true });
            }

            eggSpr.setVisible(false);
            tapMeterTxt.setVisible(false);
            titleTxt.setText('짜잔! ' + chosenMeta.nameKo + ' 획득!');
            if (Audio) Audio.speakByKey(chosenMeta.voiceKey || 'spooky_treasure');

            var rewardSpr = chosenMeta.singleKey && scene.textures.exists(chosenMeta.singleKey)
              ? scene.add.image(480, 232, chosenMeta.singleKey).setDisplaySize(180, 180).setScale(0.1)
              : scene.add.sprite(480, 232, 'cars_sheet', chosenMeta.frameIdx || 0).setDisplaySize(172, 172).setScale(0.1);
            overlay.add(rewardSpr);
            scene.tweens.add({
              targets: rewardSpr,
              scale: 1,
              duration: 420,
              ease: 'Back.easeOut'
            });
            scene.spawnStarburst(480, 232, 24);

            // Clean Two-Button Choice: Keep Playing Current Spooky Mode OR Return to Page-2 Spooky Menu (NEVER pushes Town Drive!)
            var keepWrap = scene.add.container(312, 424);
            var keepBg = drawRoundedCard(scene, 0, 0, 272, 108, 28, 0x0ea5e9, 0.96, 0xffffff, 4);
            var keepIcon = scene.add.image(-78, 0, 'dokkaebi_creep_clean').setDisplaySize(72, 72);
            var keepLbl = scene.add.text(32, 0, '계속 놀기!', {
              fontFamily: FONT_STACK, fontSize: '23px', fontStyle: '900', color: '#FFFFFF'
            }).setOrigin(0.5);
            var keepHit = scene.add.rectangle(0, 0, 272, 108, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
            keepWrap.add([keepBg, keepIcon, keepLbl, keepHit]);

            var hubWrap = scene.add.container(648, 424);
            var hubBg = drawRoundedCard(scene, 0, 0, 272, 108, 28, 0x7c3aed, 0.96, 0xfbbf24, 4);
            var hubIcon = scene.add.image(-80, 0, 'dokkaebi_egg_clean').setDisplaySize(70, 70);
            var hubLbl = scene.add.text(34, 0, '으스스 메뉴', {
              fontFamily: FONT_STACK, fontSize: '22px', fontStyle: '900', color: '#FEF08A'
            }).setOrigin(0.5);
            var hubHit = scene.add.rectangle(0, 0, 272, 108, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
            hubWrap.add([hubBg, hubIcon, hubLbl, hubHit]);

            overlay.add([keepWrap, hubWrap]);

            function closeEggOverlay(returnToSpookyMenu) {
              if (overlay && overlay.active) overlay.destroy();
              scene.eggOverlayContainer = null;
              scene.isEggModalOpen = false;
              if (returnToSpookyMenu && typeof window !== 'undefined' && typeof window._openMainMenuPage === 'function') {
                window._openMainMenuPage(1);
              }
            }

            keepHit.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (Audio) Audio.playPop();
              closeEggOverlay(false);
            });
            hubHit.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (Audio) Audio.playPop();
              closeEggOverlay(true);
            });
          }
        }

        eggSpr.on('pointerdown', function (p, lx, ly, ev) {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          handleEggTap();
        });
        dim.on('pointerdown', function (p, lx, ly, ev) {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          if (!hatched) handleEggTap();
        });
      },

      spawnInteractiveWorldSticker: function () {
        // Stickers stay inside the Sticker Book modal or on Vroomy's car body — never cluttering the game screen!
        return;
      },

      _legacySpawnInteractiveWorldSticker: function (item, presetX, presetY, skipSave) {
        var scene = this;
        var Audio = getAudio();
        if (!scene.placedWorldStickersContainer) return;

        // Limit max world stickers to 24 so screen never freezes
        if (scene.placedWorldStickersContainer.list && scene.placedWorldStickersContainer.list.length >= 24) {
          var oldest = scene.placedWorldStickersContainer.list[0];
          if (oldest) oldest.destroy();
        }

        var sx = typeof presetX === 'number' ? presetX : Phaser.Math.Between(180, 780);
        var sy = typeof presetY === 'number' ? presetY : Phaser.Math.Between(145, 340);

        var holder = scene.add.container(sx, sy);
        holder._stickerId = item.id;
        var shadow = scene.add.ellipse(0, 34, 64, 16, 0x0f172a, 0.22);
        var spr = item.singleKey
          ? scene.add.image(0, 0, item.singleKey).setDisplaySize(84, 84)
          : scene.add.sprite(0, 0, 'cars_sheet', item.frameIdx || 0).setDisplaySize(84, 84);

        holder.add([shadow, spr]);
        holder.setSize(96, 96);
        holder.setInteractive({ draggable: true, useHandCursor: true });
        scene.input.setDraggable(holder);

        var lastWorldTap = 0;
        var dragMoved = 0;

        holder.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          dragMoved = 0;
          scene.playSquashStretch(spr, 84, 84);
          if (Audio) {
            Audio.playPop();
            Audio.speakSimpleWord(item.nameEn, item.nameKo);
          }
          showBilingualToast(item.nameEn.toUpperCase(), item.nameKo);
        });

        holder.on('drag', function (pointer, dragX, dragY) {
          dragMoved += Math.hypot(dragX - holder.x, dragY - holder.y);
          holder.setPosition(
            Phaser.Math.Clamp(dragX, 46, 914),
            Phaser.Math.Clamp(dragY, 46, 494)
          );
        });

        holder.on('dragend', function () {
          saveStickerBookPersistence();
        });

        holder.on('pointerup', function () {
          if (dragMoved < 10) {
            var now = Date.now();
            if (now - lastWorldTap < 320) {
              scene.spawnStarburst(holder.x, holder.y, 5);
              holder.destroy();
              saveStickerBookPersistence();
              return;
            }
            lastWorldTap = now;
          }
        });

        scene.placedWorldStickersContainer.add(holder);
        if (!skipSave) saveStickerBookPersistence();
      },

      syncVroomyDecals: function (carDisplaySize) {
        if (!this.vroomyDecalsGroup) return;
        this.vroomyDecalsGroup.removeAll(true);
        if (this.vroomyDecalBadge) this.vroomyDecalBadge.setVisible(false);
        if (!appState || !appState.carwash || !Array.isArray(appState.carwash.decals) || appState.carwash.decals.length === 0) {
          return;
        }
        var sz = carDisplaySize || (this.vroomy ? this.vroomy.displayWidth : 138) || 138;
        var ratio = sz / 232;
        var decalFrameMap = {
          star_booster: 15,
          trophy: 7,
          circle_wheel: 12,
          apple: 9,
          strawberry: 11,
          banana: 10
        };
        var decalSlots = [
          { x: -38, y: 18 },
          { x: 6, y: 20 },
          { x: 46, y: 16 },
          { x: -16, y: -4 },
          { x: 26, y: -2 },
          { x: -54, y: 4 }
        ];
        var decals = appState.carwash.decals;
        for (var i = 0; i < decals.length && i < decalSlots.length; i++) {
          var dId = decals[i];
          var frameIdx = typeof decalFrameMap[dId] === 'number' ? decalFrameMap[dId] : 15;
          var pos = decalSlots[i];
          var badgeSz = Math.round(38 * ratio);
          var spr = this.add.sprite(Math.round(pos.x * ratio), Math.round(pos.y * ratio), 'cars_sheet', frameIdx)
            .setDisplaySize(badgeSz, badgeSz);
          this.vroomyDecalsGroup.add(spr);
        }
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

        // Apply Eye-Preserving HSV Body Paint across ALL modes (including green, purple, orange, red, yellow, blue!)
        var paintCol = appState.carwash ? appState.carwash.paintColor : 'red';
        var hasCustomPaint = Boolean(
          appState.carwash && (
            appState.carwash.hasCustomPaint === true ||
            (appState.carwash.appliedPrimaries && appState.carwash.appliedPrimaries.length > 0) ||
            (paintCol && paintCol !== 'red')
          )
        );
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
        this.syncVroomyDecals(sz);
        this.playSquashStretch(this.vroomy, sz, sz);
      },

      triggerVehicleSpecialVfx: function (x, y) {
        var scene = this;
        var variant = appState ? appState.selectedCarVariant : 'red_sport';
        if (variant === 'fire_truck') {
          for (var wi = 0; wi < 12; wi++) {
            var angle = -Math.PI * 0.8 + (wi / 11) * Math.PI * 0.6;
            var drop = scene.add.circle(x, y - 16, 6, 0x38bdf8, 0.92).setDepth(75);
            scene.tweens.add({
              targets: drop,
              x: x + Math.cos(angle) * 78,
              y: y - 16 + Math.sin(angle) * 72 + 24,
              scale: 0.3,
              alpha: 0,
              duration: 520,
              ease: 'Quad.easeOut',
              onComplete: function () { drop.destroy(); }
            });
          }
        } else if (variant === 'police_car') {
          var redFlash = scene.add.circle(x - 14, y - 34, 16, 0xef4444, 0.9).setDepth(76);
          var blueFlash = scene.add.circle(x + 14, y - 34, 16, 0x3b82f6, 0.9).setDepth(76);
          scene.tweens.add({
            targets: [redFlash, blueFlash],
            scale: 2.1,
            alpha: 0,
            duration: 380,
            repeat: 2,
            onComplete: function () { redFlash.destroy(); blueFlash.destroy(); }
          });
        } else if (variant === 'dump_truck') {
          scene.spawnShockwaveRing(x, y + 24, 0xf59e0b);
          if (scene.cameras && scene.cameras.main) {
            scene.cameras.main.shake(160, 0.006);
          }
        } else if (variant === 'rainbow_racer') {
          scene.spawnStarburst(x, y - 10, 10);
          var rColors = [0xff4d5a, 0xffd53d, 0x4cd964, 0x38bdf8, 0xa855f7];
          for (var ri = 0; ri < 8; ri++) {
            var rDot = scene.add.circle(x + (ri - 3.5) * 14, y, 7, rColors[ri % rColors.length], 0.92).setDepth(75);
            scene.tweens.add({
              targets: rDot,
              y: y - 48,
              alpha: 0,
              scale: 1.5,
              duration: 460,
              onComplete: function () { rDot.destroy(); }
            });
          }
        } else {
          scene.spawnStarburst(x, y - 10, 7);
        }
      },

      triggerRampStunt: function (padX, padY) {
        var scene = this;
        var Audio = getAudio();
        if (!scene.vroomy || scene.isJumpingRamp) return;
        scene.isJumpingRamp = true;
        scene.trackBoostTimer = 2200;
        if (Audio) Audio.playBoosterZoom();
        scene.spawnStarburst(padX || scene.vroomyContainer.x, padY || scene.vroomyContainer.y, 12);
        scene.triggerVehicleSpecialVfx(scene.vroomyContainer.x, scene.vroomyContainer.y);
        scene.tweens.add({
          targets: scene,
          jumpOffsetY: -115,
          duration: 420,
          yoyo: true,
          ease: 'Quad.easeOut',
          onComplete: function () {
            scene.jumpOffsetY = 0;
            scene.isJumpingRamp = false;
          }
        });
        scene.tweens.add({
          targets: scene.vroomy,
          angle: scene.vroomy.flipX ? 360 : -360,
          duration: 580,
          ease: 'Cubic.easeInOut',
          onComplete: function () {
            if (scene.vroomy) scene.vroomy.setAngle(0);
          }
        });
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
        scene.triggerVehicleSpecialVfx(scene.vroomyContainer.x, scene.vroomyContainer.y);

        if (!scene.isJumpingRamp) {
          scene.isJumpingRamp = true;
          scene.tweens.add({
            targets: scene,
            jumpOffsetY: -92,
            duration: 340,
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
        // Subtle banking tilt along oval curves (skip during 360 ramp flip stunt)
        if (!this.isJumpingRamp) {
          var bankDeg = Phaser.Math.Clamp((tangentY / TRACK_RADIUS_Y) * (movingRight ? 5.5 : -5.5), -6, 6);
          this.vroomy.setAngle(bankDeg);
        }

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
        if (scene.townRampPads && scene.time) {
          var now = scene.time.now;
          for (var rpi = 0; rpi < scene.townRampPads.length; rpi++) {
            var pad = scene.townRampPads[rpi];
            if (now > pad.cooldownUntil && Phaser.Math.Distance.Between(carX, carY, pad.x, pad.y) < 42) {
              pad.cooldownUntil = now + 2400;
              scene.triggerRampStunt(pad.x, pad.y);
              break;
            }
          }
        }
        if (!scene.townCollectibles) return;

        for (var i = 0; i < scene.townCollectibles.length; i++) {
          var item = scene.townCollectibles[i];
          if (!item.active) continue;
          if (item.needsJump && (scene.jumpOffsetY || 0) > -28) continue;
          var checkY = item.needsJump ? (carY + (scene.jumpOffsetY || 0)) : carY;
          if (Phaser.Math.Distance.Between(carX, checkY, item.x, item.y) < (item.needsJump ? 78 : 58)) {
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
        var Audio = getAudio();
        if (Audio && Audio.setBgmMode) Audio.setBgmMode(modeId);
        scene.stageBackdropContainer.removeAll(true);
        scene.roadFxContainer.removeAll(true);
        scene.modeContainer.removeAll(true);
        scene.carOverlayContainer.removeAll(true);
        scene.foregroundFxContainer.removeAll(true);
        if (scene.stopXyloAutoPlay) scene.stopXyloAutoPlay();
        if (typeof scene.spookyCleanup === 'function') {
          try { scene.spookyCleanup(); } catch (e) {}
          scene.spookyCleanup = null;
        }
        scene.activeSpookyTick = null;
        if (scene.eggOverlayContainer && scene.eggOverlayContainer.active) {
          scene.eggOverlayContainer.destroy();
          scene.eggOverlayContainer = null;
          scene.isEggModalOpen = false;
        }
        if (typeof scene.updateEggProgressHud === 'function') {
          scene.updateEggProgressHud();
        }
        scene.tweens.killTweensOf(scene.vroomyContainer);

        var bgKey = MODE_BG_KEYS[modeId] || 'playworld_bg';
        if (scene.bgImage && scene.textures.exists(bgKey)) {
          scene.bgImage.setTexture(bgKey).setDisplaySize(960, 540);
        }

        scene.vroomy.clearTint();
        scene.vroomy.setAlpha(1).setAngle(0).setFlipX(true);
        scene.vroomyContainer.setVisible(true).setScale(1);
        scene.syncVroomyDecals(modeId === 'art_carwash' ? 232 : (modeId === 'math_fuel' ? 176 : 138));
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
          } else if (modeId === 'peekaboo_safari') {
            scene.vroomyContainer.setVisible(false);
            scene.buildPeekabooSafariMode();
          } else if (modeId === 'kitchen_treats') {
            scene.vroomyContainer.setVisible(false);
            scene.buildKitchenTreatsMode();
          } else if (modeId === 'car_assembly') {
            scene.vroomyContainer.setVisible(false);
            scene.buildCarAssemblyMode();
          } else if (modeId === 'picture_puzzle') {
            scene.vroomyContainer.setVisible(false);
            scene.buildPicturePuzzleMode();
          } else if (modeId === 'color_sort') {
            scene.vroomyContainer.setVisible(false);
            scene.buildColorSortMode();
          } else if (modeId === 'size_order') {
            scene.vroomyContainer.setVisible(false);
            scene.buildSizeOrderMode();
          } else if (modeId === 'memory_cards') {
            scene.vroomyContainer.setVisible(false);
            scene.buildMemoryCardsMode();
          } else if (modeId === 'hangul_play') {
            scene.vroomyContainer.setVisible(false);
            scene.buildHangulPlayMode();
          } else if (modeId === 'alphabet_play') {
            scene.vroomyContainer.setVisible(false);
            scene.buildAlphabetPlayMode();
          } else if (modeId === 'number_play') {
            scene.vroomyContainer.setVisible(false);
            scene.buildNumberPlayMode();
          } else if (modeId === 'good_habits') {
            scene.vroomyContainer.setVisible(false);
            scene.buildGoodHabitsMode();
          } else if (modeId === 'spooky_flashlight') {
            scene.buildSpookyFlashlightMode();
          } else if (modeId === 'dokkaebi_redlight') {
            scene.buildDokkaebiRedLightMode();
          } else if (modeId === 'dokkaebi_magic') {
            scene.vroomyContainer.setVisible(false);
            scene.buildDokkaebiMagicMode();
          }
        }

        // Show hand tutorial guide ONLY when truly needed (after 4.8s of idle hesitation, NOT immediately on mode switch)
        scene.lastInputTime = scene.time.now;
        scene.hideFingerHint();
      },

      // =========================================================================
      // MODE 6: PEEK-A-BOO SAFARI (타겟 추리 & 기억력 숨바꼭질 — Logic & Memory)
      // =========================================================================
      buildPeekabooSafariMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(108, 488, 852, 488);

        var ANIMALS = [
          { frame: 0, voice: 'peek_lion', label: '아기 사자' },
          { frame: 1, voice: 'peek_elephant', label: '아기 코끼리' },
          { frame: 2, voice: 'peek_bunny', label: '핑크 토끼' },
          { frame: 3, voice: 'peek_dino', label: '아기 공룡' },
          { frame: 4, voice: 'peek_duck', label: '노란 오리' },
          { frame: 5, voice: 'peek_panda', label: '아기 판다' }
        ];

        var SPOTS = [
          { x: 210, y: 292, coverFrame: 6 },
          { x: 480, y: 266, coverFrame: 7 },
          { x: 750, y: 292, coverFrame: 6 },
          { x: 335, y: 426, coverFrame: 7 },
          { x: 625, y: 426, coverFrame: 6 }
        ];

        if (typeof scene.safariLevel !== 'number') scene.safariLevel = 1;

        function startSafariRound() {
          scene.modeContainer.removeAll(true);
          var lv = scene.safariLevel;
          // Progressive hiding spots: Lv.1 => 3 spots, Lv.2 => 4 spots, Lv.3+ => 5 spots!
          var spotCount = Math.min(2 + lv, SPOTS.length);
          var activeSpots = SPOTS.slice(0, spotCount);
          var shuffled = ANIMALS.slice().sort(function () { return Math.random() - 0.5; });
          var spotAnimals = activeSpots.map(function (_, idx) { return shuffled[idx]; });
          var targetOrder = spotAnimals.slice().sort(function () { return Math.random() - 0.5; });
          var currentTargetIdx = 0;
          var isChecking = false;

          // Top Clue Card: Shows WHICH animal the child must find (Memory & Deduction!)
          var clueWrap = scene.add.container(480, 96);
          var clueBg = scene.add.rectangle(0, 0, 310, 92, 0xffffff, 0.94).setStrokeStyle(5, 0xf59e0b, 1);
          var clueIcon = scene.add.sprite(-82, 0, 'new_modes_sheet', targetOrder[0].frame).setDisplaySize(76, 76);
          var clueText = scene.add.text(32, -12, 'Lv.' + lv + ' ' + targetOrder[0].label, {
            fontFamily: FONT_STACK,
            fontSize: '22px',
            fontStyle: 'bold',
            color: '#0f172a'
          }).setOrigin(0.5);
          var clueSub = scene.add.text(32, 18, '어디 숨었을까? (1/' + spotCount + ')', {
            fontFamily: FONT_STACK,
            fontSize: '15px',
            fontStyle: 'bold',
            color: '#d97706'
          }).setOrigin(0.5);
          clueWrap.add([clueBg, clueIcon, clueText, clueSub]);
          scene.modeContainer.add(clueWrap);

          function updateClueCard() {
            if (currentTargetIdx >= targetOrder.length) return;
            var t = targetOrder[currentTargetIdx];
            clueIcon.setFrame(t.frame);
            clueText.setText('Lv.' + lv + ' ' + t.label);
            clueSub.setText('어디 숨었을까? (' + (currentTargetIdx + 1) + '/' + targetOrder.length + ')');
            scene.tweens.add({
              targets: clueWrap,
              scaleX: 1.08,
              scaleY: 1.08,
              duration: 180,
              yoyo: true,
              ease: 'Back.easeOut'
            });
            if (Audio) Audio.speakByKey(t.voice);
          }

          activeSpots.forEach(function (spot, idx) {
            var animal = spotAnimals[idx];
            var wrap = scene.add.container(spot.x, spot.y);
            var shadow = scene.add.ellipse(0, 56, 128, 28, 0x0f172a, 0.22);
            var animalSpr = scene.add.sprite(0, 8, 'new_modes_sheet', animal.frame)
              .setDisplaySize(134, 134)
              .setScale(0.2)
              .setAlpha(0);
            var coverSpr = scene.add.sprite(0, 0, 'new_modes_sheet', spot.coverFrame)
              .setDisplaySize(160, 160);

            wrap.add([shadow, animalSpr, coverSpr]);
            scene.modeContainer.add(wrap);

            var solved = false;
            coverSpr.setInteractive({ useHandCursor: true });
            coverSpr.on('pointerdown', function (pointer, lx, ly, event) {
              if (event && event.stopPropagation) event.stopPropagation();
              if (solved || isChecking || currentTargetIdx >= targetOrder.length) return;
              isChecking = true;
              scene.lastInputTime = scene.time.now;

              var target = targetOrder[currentTargetIdx];
              var isMatch = (animal.frame === target.frame);

              // Peek open!
              scene.tweens.add({
                targets: coverSpr,
                y: -36,
                alpha: 0.18,
                duration: 220,
                ease: 'Back.easeOut'
              });
              scene.tweens.add({
                targets: animalSpr,
                alpha: 1,
                scale: 0.56,
                y: -12,
                duration: 280,
                ease: 'Back.easeOut'
              });

              if (isMatch) {
                // CORRECT DEDUCTION / MEMORY MATCH!
                solved = true;
                currentTargetIdx += 1;
                if (Audio) {
                  Audio.playFanfare();
                  Audio.speakByKey(animal.voice);
                }
                if (Types) {
                  dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: idx % 2 === 0 ? 'lupa' : 'mossi' }, { silent: true });
                }
                if (scene.spawnStarburst) scene.spawnStarburst(spot.x, spot.y - 20, 12);
                coverSpr.setVisible(false);

                scene.tweens.add({
                  targets: animalSpr,
                  y: -26,
                  angle: { from: -6, to: 6 },
                  duration: 420,
                  yoyo: true,
                  repeat: -1,
                  ease: 'Sine.easeInOut'
                });

                scene.time.delayedCall(520, function () {
                  isChecking = false;
                  if (currentTargetIdx >= targetOrder.length) {
                    if (appState && appState.mode !== 'peekaboo_safari') return;
                    clueText.setText('모두 찾았어요!');
                    clueSub.setText('기억력 천재! 최고!');
                    if (Audio) Audio.cheerPlayerWithReason('우와! 기억해서 동물 친구들을 모두 찾았어요!');
                    scene.spawnConfettiShower();
                    scene.safariLevel = Math.min((scene.safariLevel || 1) + 1, 3);
                    scene.time.delayedCall(2600, function () {
                      if (appState && appState.mode === 'peekaboo_safari') startSafariRound();
                    });
                  } else {
                    updateClueCard();
                  }
                });
              } else {
                // DIFFERENT ANIMAL: Let child memorize its spot, then hide back!
                if (Audio) {
                  Audio.playPop();
                  Audio.speakByKey(animal.voice);
                }
                scene.time.delayedCall(1050, function () {
                  scene.tweens.add({
                    targets: animalSpr,
                    alpha: 0,
                    scale: 0.2,
                    y: 8,
                    duration: 240
                  });
                  scene.tweens.add({
                    targets: coverSpr,
                    y: 0,
                    alpha: 1,
                    duration: 260,
                    ease: 'Bounce.easeOut',
                    onComplete: function () {
                      isChecking = false;
                    }
                  });
                });
              }
            });
          });
        }

        startSafariRound();
      },

      // =========================================================================
      // MODE 7: VROOMY'S COLOR KITCHEN (주문서 보고 순서대로 조립하는 카페 — Logic Assembly)
      // =========================================================================
      buildKitchenTreatsMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(220, 274, 740, 274);
        scene.vroomyContainer.setVisible(false);

        var SCOOPS = [
          { frame: 9, voice: 'treat_strawberry', name: '딸기' },
          { frame: 10, voice: 'treat_banana', name: '바나나' },
          { frame: 11, voice: 'treat_mint', name: '민트' },
          { frame: 12, voice: 'treat_blueberry', name: '블루베리' },
          { frame: 13, voice: 'treat_donut', name: '도넛' }
        ];
        var TOPPINGS = [
          { frame: 14, voice: 'treat_cherry', name: '체리' },
          { frame: 15, voice: 'treat_cookie', name: '별 쿠키' }
        ];
        var ALL_TREATS = SCOOPS.concat(TOPPINGS);

        var stackContainer = scene.add.container(480, 360);
        var coneSpr = scene.add.sprite(0, 32, 'new_modes_sheet', 8).setDisplaySize(126, 126);
        stackContainer.add(coneSpr);
        scene.modeContainer.add(stackContainer);

        // Order Recipe Card with Speech Bubble Tail pointing to the ordering friend (Lupa or Mossi!)
        var orderWrap = scene.add.container(480, 92);
        var tailGfx = scene.add.graphics();
        var orderBg = scene.add.rectangle(0, 0, 350, 84, 0xffffff, 0.96).setStrokeStyle(5, 0xf472b6, 1);
        var orderTitle = scene.add.text(-156, 0, '주문서', {
          fontFamily: FONT_STACK,
          fontSize: '18px',
          fontStyle: 'bold',
          color: '#db2777'
        }).setOrigin(0, 0.5);
        orderWrap.add([tailGfx, orderBg, orderTitle]);
        scene.modeContainer.add(orderWrap);

        var orderSlotNodes = [];
        var currentOrder = [];
        var currentStep = 0;
        var stackedItems = [];
        var isFeeding = false;
        var completedOrders = 0;
        var activeCustomer = { x: 220, y: 230, id: 'lupa' };

        function drawSpeechTail(customerId) {
          tailGfx.clear();
          tailGfx.fillStyle(0xffffff, 0.96);
          tailGfx.lineStyle(4, 0xf472b6, 1);
          if (customerId === 'lupa') {
            tailGfx.fillTriangle(-140, 36, -185, 92, -100, 36);
            tailGfx.strokeTriangle(-140, 36, -185, 92, -100, 36);
          } else {
            tailGfx.fillTriangle(140, 36, 185, 92, 100, 36);
            tailGfx.strokeTriangle(140, 36, 185, 92, 100, 36);
          }
        }

        function generateNewOrder() {
          for (var i = 0; i < orderSlotNodes.length; i++) {
            if (orderSlotNodes[i] && orderSlotNodes[i].active) orderSlotNodes[i].destroy();
          }
          orderSlotNodes = [];
          for (var j = 0; j < stackedItems.length; j++) {
            if (stackedItems[j] && stackedItems[j].active) stackedItems[j].destroy();
          }
          stackedItems = [];
          currentStep = 0;
          isFeeding = false;
          stackContainer.setPosition(480, 360).setScale(1).setAlpha(1);

          // Pick either Lupa (left) or Mossi (right) to place the order!
          activeCustomer = (completedOrders % 2 === 0)
            ? { x: 220, y: 230, id: 'lupa' }
            : { x: 740, y: 230, id: 'mossi' };
          drawSpeechTail(activeCustomer.id);
          orderTitle.setText(activeCustomer.id === 'lupa' ? '루파 주문' : '모시 주문');

          // Progressive difficulty: 2 items -> 3 items (2 scoops + 1 topping)
          var scoopCount = completedOrders === 0 ? 1 : 2;
          currentOrder = [];
          for (var s = 0; s < scoopCount; s++) {
            currentOrder.push(SCOOPS[Phaser.Math.Between(0, SCOOPS.length - 1)]);
          }
          currentOrder.push(TOPPINGS[Phaser.Math.Between(0, TOPPINGS.length - 1)]);

          var startX = -46;
          var gap = 82;
          currentOrder.forEach(function (item, idx) {
            var ring = scene.add.circle(startX + idx * gap, 0, 32, 0xfdf2f8, 1)
              .setStrokeStyle(4, idx === 0 ? 0xf59e0b : 0xfbcfe8, 1);
            var icon = scene.add.sprite(startX + idx * gap, 0, 'new_modes_sheet', item.frame)
              .setDisplaySize(54, 54)
              .setAlpha(idx === 0 ? 1 : 0.45);
            orderWrap.add([ring, icon]);
            orderSlotNodes.push(ring, icon);
          });
        }

        function highlightOrderStep() {
          for (var i = 0; i < currentOrder.length; i++) {
            var ring = orderSlotNodes[i * 2];
            var icon = orderSlotNodes[i * 2 + 1];
            if (!ring || !icon) continue;
            if (i < currentStep) {
              ring.setStrokeStyle(4, 0x22c55e, 1).setFillStyle(0xdcfce7, 1);
              icon.setAlpha(1);
            } else if (i === currentStep) {
              ring.setStrokeStyle(5, 0xf59e0b, 1).setFillStyle(0xfef9c3, 1);
              icon.setAlpha(1);
            } else {
              ring.setStrokeStyle(3, 0xfbcfe8, 1).setFillStyle(0xfdf2f8, 1);
              icon.setAlpha(0.45);
            }
          }
        }

        function feedCompletedOrder() {
          isFeeding = true;
          completedOrders += 1;
          var pick = activeCustomer;
          var friendSprite = pick.id === 'lupa' ? scene.lupaContainer : scene.mossiContainer;
          if (Audio) {
            Audio.playGiggle();
            Audio.speakByKey('treat_yummy');
          }
          scene.tweens.add({
            targets: stackContainer,
            x: pick.x,
            y: pick.y,
            scale: 0.45,
            duration: 440,
            ease: 'Back.easeIn',
            onComplete: function () {
              if (Audio) Audio.playFanfare();
              if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: pick.id }, { silent: true });
              if (scene.spawnStarburst) scene.spawnStarburst(pick.x, pick.y - 10, 14);
              scene.spawnConfettiShower();
              // Happy Chomp-Chomp Eating Motion!
              if (friendSprite) {
                scene.tweens.add({
                  targets: friendSprite,
                  scaleX: 1.24,
                  scaleY: 0.82,
                  duration: 130,
                  yoyo: true,
                  repeat: 2,
                  ease: 'Sine.easeInOut',
                  onComplete: function () { friendSprite.setScale(1); }
                });
              }
              scene.tweens.add({
                targets: stackContainer,
                alpha: 0,
                duration: 240,
                onComplete: function () {
                  scene.time.delayedCall(620, function () {
                    if (appState && appState.mode === 'kitchen_treats') generateNewOrder();
                  });
                }
              });
            }
          });
        }

        // Bottom Tray of 7 HD Ingredients
        var trayStartX = 156;
        var trayGapX = 108;
        ALL_TREATS.forEach(function (treat, idx) {
          var tx = trayStartX + idx * trayGapX;
          var ty = 468;
          var btn = scene.add.sprite(tx, ty, 'new_modes_sheet', treat.frame)
            .setDisplaySize(98, 98)
            .setInteractive({ useHandCursor: true });
          scene.modeContainer.add(btn);

          btn.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            if (isFeeding || currentStep >= currentOrder.length) return;
            scene.lastInputTime = scene.time.now;

            var expected = currentOrder[currentStep];
            if (treat.frame !== expected.frame) {
              // Gentle No-Fail Logical Hint: Wobble button & pulse the target order slot!
              if (Audio) Audio.playPop();
              scene.tweens.add({
                targets: btn,
                angle: { from: -12, to: 12 },
                duration: 90,
                yoyo: true,
                repeat: 1,
                onComplete: function () { btn.setAngle(0); }
              });
              var expectedIcon = orderSlotNodes[currentStep * 2 + 1];
              if (expectedIcon) {
                scene.tweens.add({
                  targets: expectedIcon,
                  scaleX: 0.32,
                  scaleY: 0.32,
                  duration: 160,
                  yoyo: true,
                  ease: 'Back.easeOut'
                });
              }
              return;
            }

            // EXACT MATCH FOR CURRENT ORDER STEP!
            if (Audio) {
              Audio.playPop();
              Audio.speakByKey(treat.voice);
            }
            var targetOffsetY = -12 - currentStep * 38;
            var isTop = (currentStep === currentOrder.length - 1);
            var scoop = scene.add.sprite(0, targetOffsetY - 60, 'new_modes_sheet', treat.frame)
              .setDisplaySize(isTop ? 78 : 102, isTop ? 78 : 102);
            stackContainer.add(scoop);
            stackedItems.push(scoop);

            scene.tweens.add({
              targets: scoop,
              y: targetOffsetY,
              duration: 280,
              ease: 'Bounce.easeOut'
            });
            if (scene.spawnStarburst) scene.spawnStarburst(480, 360 + targetOffsetY, 8);

            currentStep += 1;
            highlightOrderStep();

            if (currentStep >= currentOrder.length) {
              scene.time.delayedCall(480, function () {
                if (appState && appState.mode === 'kitchen_treats' && !isFeeding) {
                  feedCompletedOrder();
                }
              });
            }
          });
        });

        generateNewOrder();
      },

      // =========================================================================
      // MODE 8: CAR ASSEMBLY WORKSHOP (자동차 부품 드래그 조립 — Spatial Assembly)
      // =========================================================================
      buildCarAssemblyMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(96, 488, 864, 488);

        var VEHICLES = [
          { name: '소방차', bodyFrame: 1, topFrame: 15, voice: 'fire_truck' },
          { name: '경찰차', bodyFrame: 2, topFrame: 15, voice: 'police_car' },
          { name: '덤프트럭', bodyFrame: 3, topFrame: 14, voice: 'dump_truck' },
          { name: '빨간 부릉이', bodyFrame: 0, topFrame: 15, voice: 'red_car' }
        ];
        var roundIdx = 0;

        function startAssemblyRound() {
          scene.modeContainer.removeAll(true);
          var veh = VEHICLES[roundIdx % VEHICLES.length];
          roundIdx += 1;

          var headerBg = scene.add.rectangle(480, 66, 400, 48, 0x0f172a, 0.85).setStrokeStyle(3, 0x38bdf8, 1);
          var isFourWheels = (roundIdx > 2);
          var headerTxt = scene.add.text(480, 66, 'Lv.' + roundIdx + ' ' + veh.name + ' (' + (isFourWheels ? '바퀴 4개 풀조립!' : '부품 조립!') + ')', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#e0f2fe'
          }).setOrigin(0.5);
          scene.modeContainer.add([headerBg, headerTxt]);

          // Blueprint ghost silhouette in center
          var blueprint = scene.add.sprite(480, 232, 'cars_sheet', veh.bodyFrame)
            .setDisplaySize(230, 230)
            .setTint(0x1e293b)
            .setAlpha(0.26);
          scene.modeContainer.add(blueprint);

          var PARTS = isFourWheels
            ? [
                { id: 'body', sheet: 'cars_sheet', frame: veh.bodyFrame, size: 196, targetX: 480, targetY: 224, trayX: 160, trayY: 448 },
                { id: 'wheelFL', sheet: 'cars_sheet', frame: 12, size: 74, targetX: 404, targetY: 288, trayX: 288, trayY: 448 },
                { id: 'wheelFR', sheet: 'cars_sheet', frame: 12, size: 74, targetX: 448, targetY: 304, trayX: 416, trayY: 448 },
                { id: 'wheelRL', sheet: 'cars_sheet', frame: 12, size: 74, targetX: 516, targetY: 288, trayX: 544, trayY: 448 },
                { id: 'wheelRR', sheet: 'cars_sheet', frame: 12, size: 74, targetX: 560, targetY: 304, trayX: 672, trayY: 448 },
                { id: 'top', sheet: 'cars_sheet', frame: veh.topFrame, size: 76, targetX: 480, targetY: 142, trayX: 800, trayY: 448 }
              ]
            : [
                { id: 'body', sheet: 'cars_sheet', frame: veh.bodyFrame, size: 196, targetX: 480, targetY: 224, trayX: 220, trayY: 446 },
                { id: 'wheelL', sheet: 'cars_sheet', frame: 12, size: 84, targetX: 416, targetY: 294, trayX: 392, trayY: 446 },
                { id: 'wheelR', sheet: 'cars_sheet', frame: 12, size: 84, targetX: 544, targetY: 294, trayX: 564, trayY: 446 },
                { id: 'top', sheet: 'cars_sheet', frame: veh.topFrame, size: 78, targetX: 480, targetY: 142, trayX: 736, trayY: 446 }
              ];

          var placedCount = 0;
          var assembledGroup = [];

          PARTS.forEach(function (part) {
            // Target dashed slot ring
            var slotRing = scene.add.circle(part.targetX, part.targetY, part.id === 'body' ? 58 : 34, 0x38bdf8, 0.16)
              .setStrokeStyle(4, 0x38bdf8, 0.9);
            scene.modeContainer.add(slotRing);

            var spr = scene.add.sprite(part.trayX, part.trayY, part.sheet, part.frame)
              .setDisplaySize(part.id === 'body' ? 120 : part.size, part.id === 'body' ? 120 : part.size)
              .setInteractive({ draggable: true, useHandCursor: true });
            scene.input.setDraggable(spr);
            scene.modeContainer.add(spr);

            var snapped = false;
            spr.on('drag', function (pointer, dragX, dragY) {
              if (snapped) return;
              spr.setPosition(dragX, dragY).setDepth(60);
            });
            spr.on('dragend', function () {
              if (snapped) return;
              var dist = Phaser.Math.Distance.Between(spr.x, spr.y, part.targetX, part.targetY);
              if (dist <= 95) {
                snapped = true;
                placedCount += 1;
                spr.disableInteractive();
                spr.setDisplaySize(part.size, part.size);
                scene.tweens.add({
                  targets: spr,
                  x: part.targetX,
                  y: part.targetY,
                  duration: 180,
                  ease: 'Back.easeOut'
                });
                slotRing.setStrokeStyle(4, 0x22c55e, 1).setFillStyle(0x22c55e, 0.12);
                assembledGroup.push(spr);
                if (Audio) {
                  Audio.playMagneticSnap();
                  Audio.speakByKey('logic_snap');
                }
                if (scene.spawnStarburst) scene.spawnStarburst(part.targetX, part.targetY, 10);

                if (placedCount >= PARTS.length) {
                  blueprint.setVisible(false);
                  if (Audio) {
                    Audio.playVroom();
                    Audio.playFanfare();
                    Audio.speakByKey(veh.voice);
                  }
                  if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' }, { silent: true });
                  scene.spawnConfettiShower();
                  // Drive assembled car off to the right!
                  scene.time.delayedCall(650, function () {
                    scene.tweens.add({
                      targets: assembledGroup,
                      x: '+=520',
                      duration: 850,
                      ease: 'Cubic.easeIn',
                      onComplete: function () {
                        if (appState && appState.mode === 'car_assembly') startAssemblyRound();
                      }
                    });
                  });
                }
              } else {
                // Return gently to tray
                scene.tweens.add({
                  targets: spr,
                  x: part.trayX,
                  y: part.trayY,
                  duration: 240,
                  ease: 'Back.easeOut'
                });
              }
            });
          });
        }

        startAssemblyRound();
      },

      // =========================================================================
      // MODE 9: PROGRESSIVE PICTURE PUZZLE (4 -> 9 -> 16조각 자동 레벨업 & 10종 그림)
      // =========================================================================
      buildPicturePuzzleMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(92, 488, 868, 488);

        var PUZZLES = [
          { type: 'image', key: 'lupa_clean', label: '핑크 루파' },
          { type: 'image', key: 'mossi_clean', label: '강아지 모시' },
          { type: 'sheet', key: 'cars_sheet', frame: 0, frameSize: 256, label: '빨간 부릉이' },
          { type: 'sheet', key: 'cars_sheet', frame: 1, frameSize: 256, label: '용감한 소방차' },
          { type: 'sheet', key: 'cars_sheet', frame: 2, frameSize: 256, label: '출동 경찰차' },
          { type: 'sheet', key: 'cars_sheet', frame: 3, frameSize: 256, label: '힘센 덤프트럭' },
          { type: 'sheet', key: 'new_modes_sheet', frame: 0, frameSize: 256, label: '아기 사자' },
          { type: 'sheet', key: 'new_modes_sheet', frame: 1, frameSize: 256, label: '아기 코끼리' },
          { type: 'sheet', key: 'new_modes_sheet', frame: 3, frameSize: 256, label: '아기 공룡' },
          { type: 'sheet', key: 'new_modes_sheet', frame: 5, frameSize: 256, label: '아기 판다' }
        ];
        if (typeof scene.puzzleRoundNum !== 'number') scene.puzzleRoundNum = 0;

        function startPuzzleRound() {
          scene.modeContainer.removeAll(true);
          var rNum = scene.puzzleRoundNum;
          var puz = PUZZLES[rNum % PUZZLES.length];
          // Natural automatic progression: rounds 0-1 => 4 pieces (2x2), rounds 2-4 => 9 pieces (3x3), rounds 5+ => 16 pieces (4x4)!
          var gridN = rNum < 2 ? 2 : (rNum < 5 ? 3 : 4);
          var totalPieces = gridN * gridN;

          var headerBg = scene.add.rectangle(480, 52, 380, 42, 0x0f172a, 0.85).setStrokeStyle(3, 0xa855f7, 1);
          var headerTxt = scene.add.text(480, 52, 'Lv.' + (rNum + 1) + ' ' + puz.label + ' 퍼즐 (' + totalPieces + '조각)', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#f3e8ff'
          }).setOrigin(0.5);
          scene.modeContainer.add([headerBg, headerTxt]);

          var boardX = 480;
          var boardY = 290;
          var boardSize = 288;
          var cell = Math.floor(boardSize / gridN);

          var boardBg = scene.add.rectangle(boardX, boardY, cell * gridN + 12, cell * gridN + 12, 0xffffff, 0.94).setStrokeStyle(5, 0xa855f7, 1);
          var guideImg = puz.type === 'sheet'
            ? scene.add.sprite(boardX, boardY, puz.key, puz.frame).setDisplaySize(cell * gridN, cell * gridN).setAlpha(0.18)
            : scene.add.image(boardX, boardY, puz.key).setDisplaySize(cell * gridN, cell * gridN).setAlpha(0.18);
          scene.modeContainer.add([boardBg, guideImg]);

          var tex = scene.textures.get(puz.key).getSourceImage();
          var baseX = 0;
          var baseY = 0;
          var srcW = tex.width;
          var srcH = tex.height;
          if (puz.type === 'sheet') {
            var cols = Math.max(1, Math.round(tex.width / puz.frameSize));
            baseX = (puz.frame % cols) * puz.frameSize;
            baseY = Math.floor(puz.frame / cols) * puz.frameSize;
            srcW = puz.frameSize;
            srcH = puz.frameSize;
          }
          var sliceW = Math.floor(srcW / gridN);
          var sliceH = Math.floor(srcH / gridN);

          // Neat non-overlapping left & right side trays for 4, 9, or 16 pieces
          var trayPositions = [];
          if (gridN === 2) {
            trayPositions = [
              { x: 170, y: 215 }, { x: 170, y: 365 },
              { x: 790, y: 215 }, { x: 790, y: 365 }
            ];
          } else if (gridN === 3) {
            trayPositions = [
              { x: 118, y: 162 }, { x: 226, y: 162 },
              { x: 118, y: 274 }, { x: 226, y: 274 },
              { x: 172, y: 386 },
              { x: 734, y: 162 }, { x: 842, y: 162 },
              { x: 734, y: 274 }, { x: 842, y: 274 }
            ];
          } else {
            for (var li = 0; li < 8; li++) {
              trayPositions.push({ x: 112 + (li % 2) * 86, y: 146 + Math.floor(li / 2) * 86 });
            }
            for (var ri = 0; ri < 8; ri++) {
              trayPositions.push({ x: 762 + (ri % 2) * 86, y: 146 + Math.floor(ri / 2) * 86 });
            }
          }
          trayPositions.sort(function () { return Math.random() - 0.5; });

          var totalPieces = gridN * gridN;
          var slotBorders = [];
          var slotOccupants = new Array(totalPieces).fill(null);
          var hoverHighlight = scene.add.rectangle(boardX, boardY, cell, cell, 0xfef08a, 0.22)
            .setStrokeStyle(6, 0xf59e0b, 1)
            .setDepth(55)
            .setVisible(false);
          scene.modeContainer.add(hoverHighlight);

          function refreshPuzzleBordersAndCheckWin() {
            var allFilled = true;
            var allCorrect = true;
            for (var s = 0; s < totalPieces; s++) {
              var occ = slotOccupants[s];
              if (!occ) {
                allFilled = false;
                allCorrect = false;
                slotBorders[s].border.setStrokeStyle(2, 0xc084fc, 0.78);
              } else if (occ._trueSlot === s) {
                slotBorders[s].border.setStrokeStyle(4, 0x22c55e, 1);
              } else {
                allCorrect = false;
                // Show clear red/orange mismatch border so child knows which pieces to swap!
                slotBorders[s].border.setStrokeStyle(5, 0xef4444, 1);
              }
            }
            if (allFilled && allCorrect) {
              for (var k = 0; k < totalPieces; k++) {
                if (slotOccupants[k]) slotOccupants[k].disableInteractive();
              }
              if (Audio) {
                Audio.playFanfare();
                Audio.cheerPlayerWithReason('우와! ' + totalPieces + '조각 ' + puz.label + ' 퍼즐 완성! 다음 단계로!');
              }
              if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: rNum % 2 === 0 ? 'lupa' : 'mossi' }, { silent: true });
              scene.spawnConfettiShower();
              scene.puzzleRoundNum += 1;
              scene.time.delayedCall(2200, function () {
                if (appState && appState.mode === 'picture_puzzle') startPuzzleRound();
              });
            }
          }

          for (var q = 0; q < totalPieces; q++) {
            (function (quadIdx) {
              var col = quadIdx % gridN;
              var row = Math.floor(quadIdx / gridN);
              var targetX = boardX - (cell * gridN) / 2 + cell / 2 + col * cell;
              var targetY = boardY - (cell * gridN) / 2 + cell / 2 + row * cell;

              var slotBorder = scene.add.rectangle(targetX, targetY, cell, cell, 0xf3e8ff, 0.14).setStrokeStyle(2, 0xc084fc, 0.78).setDepth(45);
              scene.modeContainer.add(slotBorder);
              slotBorders.push({ idx: quadIdx, x: targetX, y: targetY, border: slotBorder });

              var pieceKey = 'puz_bg_' + puz.key + '_' + (puz.frame || 0) + '_' + gridN + '_' + quadIdx;
              if (!scene.textures.exists(pieceKey)) {
                var cTex = scene.textures.createCanvas(pieceKey, sliceW, sliceH);
                var pCtx = cTex.getContext();
                var bgGrad = pCtx.createLinearGradient(0, -row * sliceH, 0, (gridN - row) * sliceH);
                bgGrad.addColorStop(0, '#bae6fd');
                bgGrad.addColorStop(0.58, '#fef9c3');
                bgGrad.addColorStop(0.62, '#86efac');
                bgGrad.addColorStop(1, '#4ade80');
                pCtx.fillStyle = bgGrad;
                pCtx.fillRect(0, 0, sliceW, sliceH);
                pCtx.drawImage(tex, baseX + col * sliceW, baseY + row * sliceH, sliceW, sliceH, 0, 0, sliceW, sliceH);
                pCtx.strokeStyle = '#7c3aed';
                pCtx.lineWidth = Math.max(4, Math.round(sliceW * 0.04));
                pCtx.strokeRect(2, 2, sliceW - 4, sliceH - 4);
                cTex.refresh();
              }

              var home = trayPositions[quadIdx];
              var piece = scene.add.image(home.x, home.y, pieceKey)
                .setDisplaySize(cell - 4, cell - 4)
                .setInteractive({ draggable: true, useHandCursor: true })
                .setDepth(40);
              piece._trueSlot = quadIdx;
              piece._curSlot = -1;
              piece._homeX = home.x;
              piece._homeY = home.y;
              scene.input.setDraggable(piece);
              scene.modeContainer.add(piece);

              piece.on('drag', function (p, dx, dy) {
                piece.setPosition(dx, dy).setDepth(60);
                var nearest = null;
                var minD = 9999;
                for (var s = 0; s < slotBorders.length; s++) {
                  var d = Phaser.Math.Distance.Between(dx, dy, slotBorders[s].x, slotBorders[s].y);
                  if (d < minD) { minD = d; nearest = slotBorders[s]; }
                }
                if (nearest && minD <= cell * 0.85) {
                  hoverHighlight.setPosition(nearest.x, nearest.y).setVisible(true);
                } else {
                  hoverHighlight.setVisible(false);
                }
              });

              piece.on('dragend', function () {
                hoverHighlight.setVisible(false);
                var nearest = null;
                var minD = 9999;
                for (var s = 0; s < slotBorders.length; s++) {
                  var d = Phaser.Math.Distance.Between(piece.x, piece.y, slotBorders[s].x, slotBorders[s].y);
                  if (d < minD) { minD = d; nearest = slotBorders[s]; }
                }

                if (nearest && minD <= cell * 0.85) {
                  var prevSlot = piece._curSlot;
                  var existing = slotOccupants[nearest.idx];

                  // Clear our previous slot
                  if (prevSlot !== -1) slotOccupants[prevSlot] = null;

                  // If another piece was in target slot, swap it cleanly into our previous slot (or its home)!
                  if (existing && existing !== piece) {
                    if (prevSlot !== -1) {
                      slotOccupants[prevSlot] = existing;
                      existing._curSlot = prevSlot;
                      scene.tweens.add({ targets: existing, x: slotBorders[prevSlot].x, y: slotBorders[prevSlot].y, duration: 160, ease: 'Back.easeOut' });
                    } else {
                      existing._curSlot = -1;
                      existing.setDisplaySize(cell - 4, cell - 4);
                      scene.tweens.add({ targets: existing, x: existing._homeX, y: existing._homeY, duration: 180, ease: 'Back.easeOut' });
                    }
                  }

                  // Snap this piece into the chosen slot!
                  slotOccupants[nearest.idx] = piece;
                  piece._curSlot = nearest.idx;
                  piece.setDisplaySize(cell, cell).setDepth(40);
                  scene.tweens.add({ targets: piece, x: nearest.x, y: nearest.y, duration: 150, ease: 'Back.easeOut' });
                  if (Audio) Audio.playMagneticSnap();
                  if (nearest.idx === piece._trueSlot && scene.spawnStarburst) {
                    scene.spawnStarburst(nearest.x, nearest.y, 7);
                  }
                  refreshPuzzleBordersAndCheckWin();
                } else {
                  // Dropped outside board: free previous slot if any, keep where dropped!
                  if (piece._curSlot !== -1) {
                    slotOccupants[piece._curSlot] = null;
                    piece._curSlot = -1;
                    piece.setDisplaySize(cell - 4, cell - 4);
                    refreshPuzzleBordersAndCheckWin();
                  }
                  piece.setPosition(Phaser.Math.Clamp(piece.x, 70, 890), Phaser.Math.Clamp(piece.y, 110, 480)).setDepth(42);
                }
              });
            })(q);
          }
        }

        startPuzzleRound();
      },

      // =========================================================================
      // MODE 10: COLOR SORTING BASKETS (색깔 분류 바구니 — Montessori Classification)
      // =========================================================================
      buildColorSortMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(88, 488, 872, 488);

        var ALL_BASKETS = [
          { color: 'red', label: '빨강 바구니', hex: 0xef4444 },
          { color: 'yellow', label: '노랑 바구니', hex: 0xfacc15 },
          { color: 'green', label: '초록 바구니', hex: 0x22c55e },
          { color: 'pink', label: '핑크 바구니', hex: 0xec4899 }
        ];

        var ITEMS = [
          { color: 'red', sheet: 'cars_sheet', frame: 0, voice: 'color_red' },
          { color: 'red', sheet: 'cars_sheet', frame: 1, voice: 'color_red' },
          { color: 'red', sheet: 'cars_sheet', frame: 9, voice: 'color_red' },
          { color: 'red', sheet: 'new_modes_sheet', frame: 14, voice: 'color_red' },
          { color: 'yellow', sheet: 'cars_sheet', frame: 10, voice: 'color_yellow' },
          { color: 'yellow', sheet: 'new_modes_sheet', frame: 4, voice: 'color_yellow' },
          { color: 'yellow', sheet: 'new_modes_sheet', frame: 15, voice: 'color_yellow' },
          { color: 'green', sheet: 'new_modes_sheet', frame: 3, voice: 'color_green' },
          { color: 'green', sheet: 'new_modes_sheet', frame: 6, voice: 'color_green' },
          { color: 'green', sheet: 'new_modes_sheet', frame: 11, voice: 'color_green' },
          { color: 'pink', sheet: 'new_modes_sheet', frame: 2, voice: 'color_red' },
          { color: 'pink', sheet: 'new_modes_sheet', frame: 9, voice: 'color_red' },
          { color: 'pink', sheet: 'new_modes_sheet', frame: 13, voice: 'color_red' }
        ];
        if (typeof scene.colorSortRound !== 'number') scene.colorSortRound = 0;

        function startSortRound() {
          scene.modeContainer.removeAll(true);
          var rNum = scene.colorSortRound;
          // 2 rounds of 2 colors -> 2 rounds of 3 colors -> 4 colors!
          var basketCount = rNum < 2 ? 2 : (rNum < 4 ? 3 : 4);
          var lv = rNum + 1;
          var activeColors = [];
          var BASKETS = [];
          var bGap = basketCount === 4 ? 196 : (basketCount === 3 ? 240 : 280);
          var bStartX = 480 - ((basketCount - 1) * bGap) / 2;
          var bW = basketCount === 4 ? 164 : 176;
          for (var bi = 0; bi < basketCount; bi++) {
            var base = ALL_BASKETS[bi];
            activeColors.push(base.color);
            BASKETS.push({ color: base.color, label: base.label, hex: base.hex, x: bStartX + bi * bGap, y: 428 });
          }

          var headerBg = scene.add.rectangle(480, 62, 380, 46, 0x0f172a, 0.84).setStrokeStyle(3, 0xfbbf24, 1);
          var headerTxt = scene.add.text(480, 62, 'Lv.' + lv + ' 같은 색깔 바구니(' + basketCount + '색)에 쏙!', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#fef08a'
          }).setOrigin(0.5);
          scene.modeContainer.add([headerBg, headerTxt]);

          BASKETS.forEach(function (b) {
            var box = scene.add.rectangle(b.x, b.y, bW, 112, b.hex, 0.92).setStrokeStyle(5, 0xffffff, 1);
            var lbl = scene.add.text(b.x, b.y + 32, b.label, {
              fontFamily: FONT_STACK, fontSize: '17px', fontStyle: 'bold', color: '#ffffff', stroke: '#0f172a', strokeThickness: 4
            }).setOrigin(0.5);
            scene.modeContainer.add([box, lbl]);
          });

          var eligible = ITEMS.filter(function (it) { return activeColors.indexOf(it.color) !== -1; });
          var itemCount = Math.min(3 + lv, 6);
          var roundItems = eligible.slice().sort(function () { return Math.random() - 0.5; }).slice(0, itemCount);
          var sortedCount = 0;
          var iGap = itemCount >= 6 ? 128 : 140;
          var iStartX = 480 - ((roundItems.length - 1) * iGap) / 2;

          roundItems.forEach(function (it, idx) {
            var homeX = iStartX + idx * iGap;
            var homeY = 216;
            var itemWrap = scene.add.container(homeX, homeY);
            var itemHalo = scene.add.circle(0, 0, 56, 0xffffff, 0.94).setStrokeStyle(4, 0x0f172a, 0.22);
            var itemSpr = scene.add.sprite(0, 0, it.sheet, it.frame).setDisplaySize(96, 96);
            itemWrap.add([itemHalo, itemSpr]);
            itemWrap.setSize(112, 112);
            itemWrap.setInteractive({ draggable: true, useHandCursor: true });
            var spr = itemWrap;
            scene.input.setDraggable(spr);
            scene.modeContainer.add(spr);

            var done = false;
            spr.on('drag', function (p, dx, dy) {
              if (done) return;
              spr.setPosition(dx, dy).setDepth(60);
            });
            spr.on('dragend', function () {
              if (done) return;
              var matchedBasket = null;
              for (var k = 0; k < BASKETS.length; k++) {
                if (Phaser.Math.Distance.Between(spr.x, spr.y, BASKETS[k].x, BASKETS[k].y) <= 105) {
                  matchedBasket = BASKETS[k];
                  break;
                }
              }
              if (matchedBasket && matchedBasket.color === it.color) {
                done = true;
                sortedCount += 1;
                spr.disableInteractive();
                if (Audio) {
                  Audio.playMagneticSnap();
                  Audio.speakByKey('logic_sort');
                }
                if (scene.spawnStarburst) scene.spawnStarburst(matchedBasket.x, matchedBasket.y - 20, 10);
                scene.tweens.add({
                  targets: spr,
                  x: matchedBasket.x,
                  y: matchedBasket.y - 16,
                  scale: 0.35,
                  alpha: 0,
                  duration: 260,
                  onComplete: function () { spr.destroy(); }
                });
                if (sortedCount >= roundItems.length) {
                  if (Audio) {
                    Audio.playFanfare();
                    Audio.cheerPlayerWithReason('우와! 색깔 분류를 완벽하게 해냈어요!');
                  }
                  if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'lupa' }, { silent: true });
                  scene.spawnConfettiShower();
                  scene.colorSortRound = (scene.colorSortRound || 0) + 1;
                  scene.time.delayedCall(2000, function () {
                    if (appState && appState.mode === 'color_sort') startSortRound();
                  });
                }
              } else {
                if (Audio) Audio.playPop();
                scene.tweens.add({ targets: spr, x: homeX, y: homeY, duration: 240, ease: 'Back.easeOut' });
              }
            });
          });
        }

        startSortRound();
      },

      // =========================================================================
      // MODE 11: SIZE SERIATION (작은것 → 중간 → 큰것 줄세우기 — Math Seriation)
      // =========================================================================
      buildSizeOrderMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(88, 488, 872, 488);

        var SUBJECTS = [
          { sheet: 'new_modes_sheet', frame: 1, name: '코끼리' },
          { sheet: 'new_modes_sheet', frame: 3, name: '공룡' },
          { sheet: 'cars_sheet', frame: 0, name: '부릉이' },
          { sheet: 'new_modes_sheet', frame: 5, name: '판다' }
        ];
        var sIdx = 0;

        function startSizeRound() {
          scene.modeContainer.removeAll(true);
          var subj = SUBJECTS[sIdx % SUBJECTS.length];
          sIdx += 1;

          var headerBg = scene.add.rectangle(480, 62, 390, 46, 0x0f172a, 0.84).setStrokeStyle(3, 0x22c55e, 1);
          var headerTxt = scene.add.text(480, 62, subj.name + '를 작은 순서대로 줄세워봐!', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#dcfce7'
          }).setOrigin(0.5);
          scene.modeContainer.add([headerBg, headerTxt]);

          var SLOTS = [
            { rank: 0, label: '1. 작아요', x: 260, y: 274, size: 74, pedH: 40 },
            { rank: 1, label: '2. 중간이에요', x: 480, y: 254, size: 112, pedH: 60 },
            { rank: 2, label: '3. 커요!', x: 700, y: 230, size: 152, pedH: 84 }
          ];

          SLOTS.forEach(function (sl) {
            var ped = scene.add.rectangle(sl.x, 344 - sl.pedH / 2, 152, sl.pedH, 0xf59e0b, 0.96).setStrokeStyle(5, 0xffffff, 1);
            // Visual Size-Matched Silhouette Guide (Zero-Reading Intuitive UI for 3-Year-Olds!)
            var guideRing = scene.add.circle(sl.x, sl.y, sl.size * 0.54, 0xffffff, 0.25)
              .setStrokeStyle(4, 0xfef08a, 0.95);
            var silhouette = scene.add.sprite(sl.x, sl.y, subj.sheet, subj.frame)
              .setDisplaySize(sl.size, sl.size)
              .setTint(0x0f172a)
              .setAlpha(0.28);
            scene.modeContainer.add([ped, guideRing, silhouette]);
          });
          if (Audio) Audio.speakBilingual('Small, Medium, Big!', '작은 것부터 큰 순서대로 맞춰볼까?');

          var shuffledOrder = [0, 1, 2].sort(function () { return Math.random() - 0.5; });
          var placed = 0;

          shuffledOrder.forEach(function (rank, posIdx) {
            var slot = SLOTS[rank];
            var homeX = 260 + posIdx * 220;
            var homeY = 446;
            var spr = scene.add.sprite(homeX, homeY, subj.sheet, subj.frame)
              .setDisplaySize(slot.size, slot.size)
              .setInteractive({ draggable: true, useHandCursor: true });
            scene.input.setDraggable(spr);
            scene.modeContainer.add(spr);

            var done = false;
            spr.on('drag', function (p, dx, dy) {
              if (done) return;
              spr.setPosition(dx, dy).setDepth(60);
            });
            spr.on('dragend', function () {
              if (done) return;
              var dist = Phaser.Math.Distance.Between(spr.x, spr.y, slot.x, slot.y);
              if (dist <= 95) {
                done = true;
                placed += 1;
                spr.disableInteractive();
                scene.tweens.add({ targets: spr, x: slot.x, y: slot.y, duration: 180, ease: 'Back.easeOut' });
                if (Audio) {
                  Audio.playMagneticSnap();
                  Audio.speakByKey('logic_size');
                }
                if (scene.spawnStarburst) scene.spawnStarburst(slot.x, slot.y, 10);
                if (placed >= 3) {
                  if (Audio) {
                    Audio.playFanfare();
                    Audio.cheerPlayerWithReason('우와! 작은 것부터 큰 순서대로 딱 맞췄어요!');
                  }
                  if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'mossi' }, { silent: true });
                  scene.spawnConfettiShower();
                  scene.time.delayedCall(2200, function () {
                    if (appState && appState.mode === 'size_order') {
                      scene.sizePatternToggle = !scene.sizePatternToggle;
                      if (scene.sizePatternToggle && scene.buildPatternTrainMode) {
                        scene.buildPatternTrainMode(true);
                      } else {
                        startSizeRound();
                      }
                    }
                  });
                }
              } else {
                if (Audio) Audio.playPop();
                scene.tweens.add({ targets: spr, x: homeX, y: homeY, duration: 220, ease: 'Back.easeOut' });
              }
            });
          });
        }

        startSizeRound();
      },

      // =========================================================================
      // MODE 12: MEMORY PAIR FLIP CARDS (짝꿍 카드 뒤집기 — Working Memory)
      // =========================================================================
      buildMemoryCardsMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(88, 488, 872, 488);

        var POOL = [
          { frame: 0, voice: 'peek_lion' },
          { frame: 1, voice: 'peek_elephant' },
          { frame: 2, voice: 'peek_bunny' },
          { frame: 3, voice: 'peek_dino' },
          { frame: 4, voice: 'peek_duck' },
          { frame: 5, voice: 'peek_panda' }
        ];

        if (typeof scene.memoryLevel !== 'number') scene.memoryLevel = 1;

        function startMemoryRound() {
          scene.modeContainer.removeAll(true);
          var lv = scene.memoryLevel;
          // Progressive pairs: Lv.1 => 3 pairs (6 cards), Lv.2 => 4 pairs (8 cards), Lv.3 => 5 pairs (10 cards), Lv.4+ => 6 pairs (12 cards)!
          var pairCount = Math.min(2 + lv, 6);
          var totalCards = pairCount * 2;

          var headerBg = scene.add.rectangle(480, 56, 380, 44, 0x0f172a, 0.85).setStrokeStyle(3, 0xf472b6, 1);
          var headerTxt = scene.add.text(480, 56, 'Lv.' + lv + ' 짝꿍 기억력 (' + totalCards + '장 · ' + pairCount + '쌍)', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#fce7f3'
          }).setOrigin(0.5);
          scene.modeContainer.add([headerBg, headerTxt]);

          var chosen = POOL.slice().sort(function () { return Math.random() - 0.5; }).slice(0, pairCount);
          var deck = chosen.concat(chosen).sort(function () { return Math.random() - 0.5; });

          var cols = totalCards === 6 ? 3 : (totalCards === 10 ? 5 : 4);
          var rows = Math.ceil(totalCards / cols);
          var cardSize = rows === 3 ? 114 : (cols === 5 ? 116 : 138);
          var gapX = cols === 5 ? 138 : (cols === 4 ? 156 : 186);
          var gapY = rows === 3 ? 132 : 168;
          var startX = 480 - ((cols - 1) * gapX) / 2;
          var startY = rows === 3 ? 168 : 206;

          var openCards = [];
          var lockBoard = false;
          var matchedPairs = 0;

          deck.forEach(function (cardData, idx) {
            var col = idx % cols;
            var row = Math.floor(idx / cols);
            var cx = startX + col * gapX;
            var cy = startY + row * gapY;

            var cardWrap = scene.add.container(cx, cy);
            var backBg = scene.add.rectangle(0, 0, cardSize, cardSize, 0xec4899, 1).setStrokeStyle(5, 0xffffff, 1);
            var backMark = scene.add.text(0, 0, '?', {
              fontFamily: FONT_STACK, fontSize: Math.round(cardSize * 0.42) + 'px', fontStyle: 'bold', color: '#ffffff'
            }).setOrigin(0.5);
            var frontBg = scene.add.rectangle(0, 0, cardSize, cardSize, 0xffffff, 1).setStrokeStyle(5, 0xfbbf24, 1).setVisible(false);
            var frontSpr = scene.add.sprite(0, 0, 'new_modes_sheet', cardData.frame)
              .setDisplaySize(Math.round(cardSize * 0.78), Math.round(cardSize * 0.78))
              .setVisible(false);

            cardWrap.add([backBg, backMark, frontBg, frontSpr]);
            scene.modeContainer.add(cardWrap);

            var cardObj = {
              data: cardData,
              wrap: cardWrap,
              backBg: backBg,
              backMark: backMark,
              frontBg: frontBg,
              frontSpr: frontSpr,
              isOpen: false,
              isMatched: false
            };

            backBg.setInteractive({ useHandCursor: true });
            backBg.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (lockBoard || cardObj.isOpen || cardObj.isMatched) return;

              cardObj.isOpen = true;
              backBg.setVisible(false);
              backMark.setVisible(false);
              frontBg.setVisible(true);
              frontSpr.setVisible(true);
              if (Audio) Audio.playPop();

              openCards.push(cardObj);
              if (openCards.length === 2) {
                lockBoard = true;
                var c1 = openCards[0];
                var c2 = openCards[1];
                if (c1.data.frame === c2.data.frame) {
                  c1.isMatched = true;
                  c2.isMatched = true;
                  matchedPairs += 1;
                  c1.frontBg.setStrokeStyle(5, 0x22c55e, 1);
                  c2.frontBg.setStrokeStyle(5, 0x22c55e, 1);
                  if (Audio) {
                    Audio.playMagneticSnap();
                    Audio.speakByKey('logic_pair');
                  }
                  if (scene.spawnStarburst) {
                    scene.spawnStarburst(c1.wrap.x, c1.wrap.y, 10);
                    scene.spawnStarburst(c2.wrap.x, c2.wrap.y, 10);
                  }
                  openCards = [];
                  lockBoard = false;

                  if (matchedPairs >= pairCount) {
                    if (Audio) {
                      Audio.playFanfare();
                      Audio.cheerPlayerWithReason('우와! ' + totalCards + '장 짝꿍 카드를 모두 찾았어요!');
                    }
                    if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'lupa' }, { silent: true });
                    scene.spawnConfettiShower();
                    scene.memoryLevel = Math.min((scene.memoryLevel || 1) + 1, 4);
                    scene.time.delayedCall(2200, function () {
                      if (appState && appState.mode === 'memory_cards') startMemoryRound();
                    });
                  }
                } else {
                  scene.time.delayedCall(900, function () {
                    [c1, c2].forEach(function (c) {
                      c.isOpen = false;
                      c.frontBg.setVisible(false);
                      c.frontSpr.setVisible(false);
                      c.backBg.setVisible(true);
                      c.backMark.setVisible(true);
                    });
                    openCards = [];
                    lockBoard = false;
                  });
                }
              }
            });
          });
        }

        startMemoryRound();
      },

      // =========================================================================
      // REUSABLE RAINBOW-INK FINGER TRACING BOARD WITH REAL PIXEL-MASK ACCURACY %
      // =========================================================================
      openTraceBoard: function (charText, accentHex, onClose) {
        var scene = this;
        var Audio = getAudio();
        var overlay = scene.add.container(0, 0).setDepth(95);
        var dim = scene.add.rectangle(480, 270, 960, 540, 0x0f172a, 0.55).setInteractive();
        var padBg = scene.add.rectangle(480, 276, 480, 392, 0xffffff, 0.98).setStrokeStyle(6, accentHex || 0x38bdf8, 1);
        var titleTxt = scene.add.text(480, 108, '손가락으로 "' + charText + '" 따라 그려봐!', {
          fontFamily: FONT_STACK, fontSize: '20px', fontStyle: 'bold', color: '#0f172a'
        }).setOrigin(0.5);
        var accBadge = scene.add.text(480, 138, '글자 적합도: 0% (60% 이상 달성!)', {
          fontFamily: FONT_STACK, fontSize: '15px', fontStyle: 'bold', color: '#64748b'
        }).setOrigin(0.5);
        var ghostChar = scene.add.text(480, 276, charText, {
          fontFamily: FONT_STACK, fontSize: '220px', fontStyle: 'bold', color: '#cbd5e1'
        }).setOrigin(0.5).setAlpha(0.58);

        var inkGfx = scene.add.graphics();
        var zoneX = 480;
        var zoneY = 276;
        var zoneW = 430;
        var zoneH = 260;
        var drawZone = scene.add.rectangle(zoneX, zoneY, zoneW, zoneH, 0xffffff, 0.001).setInteractive({ useHandCursor: true });

        // Build Offscreen Pixel-Mask (160x96) of the target character for REAL coordinate/overlap scoring!
        var mW = 160;
        var mH = 96;
        var maskCanvas = document.createElement('canvas');
        maskCanvas.width = mW;
        maskCanvas.height = mH;
        var maskCtx = maskCanvas.getContext('2d');
        maskCtx.clearRect(0, 0, mW, mH);
        maskCtx.fillStyle = '#000000';
        maskCtx.textAlign = 'center';
        maskCtx.textBaseline = 'middle';
        maskCtx.font = 'bold 80px Pretendard, "Malgun Gothic", sans-serif';
        maskCtx.fillText(charText, mW / 2, mH / 2 + 4);
        var targetData = maskCtx.getImageData(0, 0, mW, mH).data;
        var targetPixelCount = 0;
        for (var ti = 3; ti < targetData.length; ti += 4) {
          if (targetData[ti] > 60) targetPixelCount += 1;
        }

        var userCanvas = document.createElement('canvas');
        userCanvas.width = mW;
        userCanvas.height = mH;
        var userCtx = userCanvas.getContext('2d');
        userCtx.lineCap = 'round';
        userCtx.lineJoin = 'round';
        userCtx.strokeStyle = '#000000';
        userCtx.fillStyle = '#000000';
        userCtx.lineWidth = 14; // Generous toddler-friendly tolerance around the character strokes

        var isDrawing = false;
        var lastX = 0;
        var lastY = 0;
        var strokeCount = 0;
        var currentScorePct = 0;
        var rainbow = [0xef4444, 0xf97316, 0xfacc15, 0x22c55e, 0x3b82f6, 0xa855f7, 0xec4899];

        function toMaskX(px) { return ((px - (zoneX - zoneW / 2)) / zoneW) * mW; }
        function toMaskY(py) { return ((py - (zoneY - zoneH / 2)) / zoneH) * mH; }

        function computeTraceAccuracy() {
          if (targetPixelCount === 0) return 0;
          var uData = userCtx.getImageData(0, 0, mW, mH).data;
          var hitTarget = 0;
          var userPixels = 0;
          var onTargetUserPixels = 0;
          for (var i = 3; i < targetData.length; i += 4) {
            var isT = targetData[i] > 60;
            var isU = uData[i] > 60;
            if (isU) {
              userPixels += 1;
              if (isT) {
                hitTarget += 1;
                onTargetUserPixels += 1;
              }
            }
          }
          if (userPixels === 0) return 0;
          var coverage = hitTarget / targetPixelCount; // 0..1
          var precision = onTargetUserPixels / userPixels; // 0..1 (prevents scribbling over the whole screen)
          var raw = (coverage * 0.72 + Math.min(1, precision * 1.65) * 0.28) * 100;
          return Math.max(0, Math.min(100, Math.round(raw)));
        }

        function updateScoreUi() {
          currentScorePct = computeTraceAccuracy();
          var passed = currentScorePct >= 60;
          if (accBadge && accBadge.active) {
            accBadge.setText('글자 적합도: ' + currentScorePct + '% ' + (passed ? '✓ 통과!' : '(60% 이상 달성!)'));
            accBadge.setColor(passed ? '#16a34a' : '#d97706');
          }
          if (doneBg && doneBg.active) {
            doneBg.setFillStyle(passed ? 0x22c55e : 0x94a3b8, passed ? 1 : 0.75);
          }
        }

        drawZone.on('pointerdown', function (pointer) {
          isDrawing = true;
          lastX = pointer.x;
          lastY = pointer.y;
          inkGfx.fillStyle(rainbow[strokeCount % rainbow.length], 1);
          inkGfx.fillCircle(lastX, lastY, 13);
          userCtx.beginPath();
          userCtx.arc(toMaskX(lastX), toMaskY(lastY), 7, 0, Math.PI * 2);
          userCtx.fill();
          updateScoreUi();
        });
        drawZone.on('pointermove', function (pointer) {
          if (!isDrawing || !pointer.isDown) return;
          var dist = Phaser.Math.Distance.Between(lastX, lastY, pointer.x, pointer.y);
          if (dist < 4) return;
          var col = rainbow[Math.floor(strokeCount / 6) % rainbow.length];
          inkGfx.lineStyle(26, col, 1);
          inkGfx.beginPath();
          inkGfx.moveTo(lastX, lastY);
          inkGfx.lineTo(pointer.x, pointer.y);
          inkGfx.strokePath();
          inkGfx.fillStyle(col, 1);
          inkGfx.fillCircle(pointer.x, pointer.y, 13);

          userCtx.beginPath();
          userCtx.moveTo(toMaskX(lastX), toMaskY(lastY));
          userCtx.lineTo(toMaskX(pointer.x), toMaskY(pointer.y));
          userCtx.stroke();

          lastX = pointer.x;
          lastY = pointer.y;
          strokeCount += 1;
          if (strokeCount % 3 === 0) updateScoreUi();
        });
        var stopDraw = function () {
          if (isDrawing) {
            isDrawing = false;
            updateScoreUi();
          }
        };
        scene.input.on('pointerup', stopDraw);

        // Clear Button
        var clearBg = scene.add.rectangle(365, 438, 136, 46, 0x64748b, 1).setStrokeStyle(3, 0xffffff, 1).setInteractive({ useHandCursor: true });
        var clearTxt = scene.add.text(365, 438, '다시 쓰기', {
          fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#ffffff'
        }).setOrigin(0.5);
        clearBg.on('pointerdown', function (p, lx, ly, ev) {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          inkGfx.clear();
          userCtx.clearRect(0, 0, mW, mH);
          strokeCount = 0;
          updateScoreUi();
          if (Audio) Audio.playPop();
        });

        // Done Button (Strictly requires >= 60% real pixel-mask accuracy!)
        var doneBg = scene.add.rectangle(575, 438, 176, 46, 0x94a3b8, 0.75).setStrokeStyle(3, 0xffffff, 1).setInteractive({ useHandCursor: true });
        var doneTxt = scene.add.text(575, 438, '다 그렸어요 ✓', {
          fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#ffffff'
        }).setOrigin(0.5);
        doneBg.on('pointerdown', function (p, lx, ly, ev) {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          updateScoreUi();
          if (currentScorePct < 60) {
            if (Audio) {
              Audio.playPop();
              Audio.speakBilingual('', '적합도가 ' + currentScorePct + '퍼센트예요! 회색 글자 선을 따라 조금 더 채워볼까?');
            }
            scene.tweens.add({
              targets: [doneBg, doneTxt],
              x: '+=8',
              duration: 70,
              yoyo: true,
              repeat: 2,
              onComplete: function () {
                doneBg.setX(575);
                doneTxt.setX(575);
              }
            });
            return;
          }
          scene.input.off('pointerup', stopDraw);
          if (Audio) {
            Audio.playFanfare();
            Audio.speakBilingual('', charText + '! 적합도 ' + currentScorePct + '퍼센트! 정말 멋지게 썼어요!', { priority: true });
          }
          if (scene.spawnStarburst) scene.spawnStarburst(480, 270, 14);
          scene.spawnConfettiShower();
          overlay.destroy();
          if (onClose) onClose();
        });

        overlay.add([dim, padBg, titleTxt, accBadge, ghostChar, inkGfx, drawZone, clearBg, clearTxt, doneBg, doneTxt]);
        scene.modeContainer.add(overlay);
      },

      // =========================================================================
      // MODE 13: HANGUL WORD & SYLLABLE MATCH (한글 첫 글자 맞추기 + 따라 쓰기)
      // =========================================================================
      buildHangulPlayMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(92, 488, 868, 488);

        var WORDS = [
          { word: '사과', first: '사', rest: '과', sheet: 'cars_sheet', frame: 9, distractors: ['바', '코'] },
          { word: '바나나', first: '바', rest: '나나', sheet: 'cars_sheet', frame: 10, distractors: ['사', '오'] },
          { word: '사자', first: '사', rest: '자', sheet: 'new_modes_sheet', frame: 0, distractors: ['판', '토'] },
          { word: '코끼리', first: '코', rest: '끼리', sheet: 'new_modes_sheet', frame: 1, distractors: ['공', '사'] },
          { word: '토끼', first: '토', rest: '끼', sheet: 'new_modes_sheet', frame: 2, distractors: ['오', '판'] },
          { word: '공룡', first: '공', rest: '룡', sheet: 'new_modes_sheet', frame: 3, distractors: ['코', '사'] },
          { word: '오리', first: '오', rest: '리', sheet: 'new_modes_sheet', frame: 4, distractors: ['바', '토'] },
          { word: '판다', first: '판', rest: '다', sheet: 'new_modes_sheet', frame: 5, distractors: ['공', '체'] },
          { word: '소방차', first: '소', rest: '방차', sheet: 'cars_sheet', frame: 1, distractors: ['경', '자'] },
          { word: '경찰차', first: '경', rest: '찰차', sheet: 'cars_sheet', frame: 2, distractors: ['소', '덤'] },
          { word: '도넛', first: '도', rest: '넛', sheet: 'new_modes_sheet', frame: 13, distractors: ['체', '바'] },
          { word: '체리', first: '체', rest: '리', sheet: 'new_modes_sheet', frame: 14, distractors: ['도', '사'] }
        ];
        if (typeof scene.hangulIdx !== 'number') scene.hangulIdx = 0;

        function startHangulRound() {
          scene.modeContainer.removeAll(true);
          var item = WORDS[scene.hangulIdx % WORDS.length];
          var solved = false;

          // Center Picture & Word Card
          var cardBg = scene.add.rectangle(480, 206, 420, 230, 0xffffff, 0.96).setStrokeStyle(6, 0x38bdf8, 1);
          var pic = scene.add.sprite(480, 152, item.sheet, item.frame).setDisplaySize(136, 136);
          var blankBox = scene.add.rectangle(418, 266, 74, 74, 0xfef9c3, 1).setStrokeStyle(4, 0xf59e0b, 1);
          // Show faint ghost of the target Hangul character so pre-readers can visually match shape + sound!
          var blankTxt = scene.add.text(418, 266, item.first, {
            fontFamily: FONT_STACK, fontSize: '46px', fontStyle: 'bold', color: '#f59e0b'
          }).setOrigin(0.5).setAlpha(0.38);
          var restTxt = scene.add.text(468, 266, item.rest, {
            fontFamily: FONT_STACK, fontSize: '48px', fontStyle: 'bold', color: '#0f172a'
          }).setOrigin(0, 0.5);
          scene.modeContainer.add([cardBg, pic, blankBox, blankTxt, restTxt]);

          // Every 3rd round (after 2 multiple-choice wins), automatically mix in finger tracing!
          if (scene.hangulIdx > 0 && scene.hangulIdx % 3 === 2) {
            scene.openTraceBoard(item.first, 0x0ea5e9, function () {
              scene.hangulIdx += 1;
              if (appState && appState.mode === 'hangul_play') startHangulRound();
            });
            return;
          }

          if (Audio) Audio.speakBilingual('', item.word + '! ' + item.first + ' 글자를 찾아볼까?');

          // 3 Big Glossy Hangul Choice Blocks
          var choices = [item.first].concat(item.distractors).sort(function () { return Math.random() - 0.5; });
          choices.forEach(function (ch, idx) {
            var cx = 290 + idx * 190;
            var cy = 414;
            var btnWrap = scene.add.container(cx, cy);
            var btnBg = scene.add.rectangle(0, 0, 134, 112, 0x0ea5e9, 1).setStrokeStyle(5, 0xffffff, 1);
            var btnTxt = scene.add.text(0, 0, ch, {
              fontFamily: FONT_STACK, fontSize: '54px', fontStyle: 'bold', color: '#ffffff'
            }).setOrigin(0.5);
            btnWrap.add([btnBg, btnTxt]);
            scene.modeContainer.add(btnWrap);

            btnBg.setInteractive({ useHandCursor: true });
            btnBg.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (solved) return;

              if (ch === item.first) {
                solved = true;
                blankBox.setFillStyle(0xdcfce7, 1).setStrokeStyle(4, 0x22c55e, 1);
                blankTxt.setText(item.first).setColor('#15803d').setAlpha(1);
                btnBg.setFillStyle(0x22c55e, 1);
                if (Audio) {
                  Audio.playFanfare();
                  Audio.speakBilingual('', item.word + '! ' + item.first + '! 참 잘했어요!', { priority: true });
                }
                if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'lupa' }, { silent: true });
                if (scene.spawnStarburst) scene.spawnStarburst(480, 206, 14);
                scene.spawnConfettiShower();
                scene.hangulIdx += 1;
                scene.time.delayedCall(2100, function () {
                  if (appState && appState.mode === 'hangul_play') startHangulRound();
                });
              } else {
                if (Audio) {
                  Audio.playPop();
                  Audio.speakBilingual('', ch + '! ' + item.first + '를 찾아볼까?');
                }
                scene.tweens.add({
                  targets: btnWrap,
                  angle: { from: -10, to: 10 },
                  duration: 90,
                  yoyo: true,
                  repeat: 1,
                  onComplete: function () { btnWrap.setAngle(0); }
                });
              }
            });
          });
        }

        startHangulRound();
      },

      // =========================================================================
      // MODE 14: ALPHABET PHONICS & LETTER MATCH (알파벳 ABC 대소문자·파닉스 놀이)
      // =========================================================================
      buildAlphabetPlayMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(92, 488, 868, 488);

        var LETTERS = [
          { upper: 'A', lower: 'a', word: 'Apple', sheet: 'cars_sheet', frame: 9, distractors: ['b', 'c'] },
          { upper: 'B', lower: 'b', word: 'Banana', sheet: 'cars_sheet', frame: 10, distractors: ['a', 'd'] },
          { upper: 'C', lower: 'c', word: 'Car', sheet: 'cars_sheet', frame: 0, distractors: ['e', 's'] },
          { upper: 'D', lower: 'd', word: 'Dinosaur', sheet: 'new_modes_sheet', frame: 3, distractors: ['b', 'p'] },
          { upper: 'E', lower: 'e', word: 'Elephant', sheet: 'new_modes_sheet', frame: 1, distractors: ['a', 'f'] },
          { upper: 'F', lower: 'f', word: 'Fire Truck', sheet: 'cars_sheet', frame: 1, distractors: ['p', 't'] },
          { upper: 'L', lower: 'l', word: 'Lion', sheet: 'new_modes_sheet', frame: 0, distractors: ['m', 'r'] },
          { upper: 'P', lower: 'p', word: 'Panda', sheet: 'new_modes_sheet', frame: 5, distractors: ['b', 'd'] },
          { upper: 'R', lower: 'r', word: 'Rabbit', sheet: 'new_modes_sheet', frame: 2, distractors: ['l', 'n'] },
          { upper: 'S', lower: 's', word: 'Star', sheet: 'cars_sheet', frame: 15, distractors: ['c', 'z'] }
        ];
        if (typeof scene.alphaIdx !== 'number') scene.alphaIdx = 0;

        function startAlphabetRound() {
          scene.modeContainer.removeAll(true);
          var item = LETTERS[scene.alphaIdx % LETTERS.length];
          var solved = false;
          // Mix both directions: even rounds show Uppercase -> find Lowercase; odd rounds show Lowercase -> find Uppercase!
          var askUpper = (scene.alphaIdx % 2 === 1);
          var shownLetter = askUpper ? item.lower : item.upper;
          var targetLetter = askUpper ? item.upper : item.lower;
          var choicePool = [targetLetter].concat(item.distractors.map(function (d) {
            return askUpper ? d.toUpperCase() : d.toLowerCase();
          })).sort(function () { return Math.random() - 0.5; });

          var cardBg = scene.add.rectangle(480, 206, 440, 230, 0xffffff, 0.96).setStrokeStyle(6, 0xf97316, 1);
          var pic = scene.add.sprite(366, 188, item.sheet, item.frame).setDisplaySize(142, 142);
          var shownTxt = scene.add.text(520, 154, shownLetter, {
            fontFamily: FONT_STACK, fontSize: '86px', fontStyle: 'bold', color: '#ea580c'
          }).setOrigin(0.5);
          var matchBox = scene.add.rectangle(610, 162, 74, 74, 0xfef9c3, 1).setStrokeStyle(4, 0xf59e0b, 1);
          var matchTxt = scene.add.text(610, 162, '?', {
            fontFamily: FONT_STACK, fontSize: '44px', fontStyle: 'bold', color: '#d97706'
          }).setOrigin(0.5);
          var wordTxt = scene.add.text(552, 260, item.word, {
            fontFamily: FONT_STACK, fontSize: '34px', fontStyle: 'bold', color: '#0f172a'
          }).setOrigin(0.5);
          scene.modeContainer.add([cardBg, pic, shownTxt, matchBox, matchTxt, wordTxt]);

          // Every 3rd round (after 2 multiple-choice wins), automatically mix in finger tracing!
          if (scene.alphaIdx > 0 && scene.alphaIdx % 3 === 2) {
            scene.openTraceBoard(targetLetter, 0xf97316, function () {
              scene.alphaIdx += 1;
              if (appState && appState.mode === 'alphabet_play') startAlphabetRound();
            });
            return;
          }

          if (Audio) Audio.speakBilingual(item.upper + '! ' + item.word + '!', (askUpper ? '대문자 ' : '소문자 ') + item.upper + ' 짝꿍을 찾아볼까?');

          choicePool.forEach(function (ch, idx) {
            var cx = 290 + idx * 190;
            var cy = 414;
            var btnWrap = scene.add.container(cx, cy);
            var btnBg = scene.add.rectangle(0, 0, 134, 112, 0xf97316, 1).setStrokeStyle(5, 0xffffff, 1);
            var btnTxt = scene.add.text(0, 0, ch, {
              fontFamily: FONT_STACK, fontSize: '58px', fontStyle: 'bold', color: '#ffffff'
            }).setOrigin(0.5);
            btnWrap.add([btnBg, btnTxt]);
            scene.modeContainer.add(btnWrap);

            btnBg.setInteractive({ useHandCursor: true });
            btnBg.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (solved) return;

              if (ch === targetLetter) {
                solved = true;
                matchBox.setFillStyle(0xdcfce7, 1).setStrokeStyle(4, 0x22c55e, 1);
                matchTxt.setText(targetLetter).setColor('#15803d');
                btnBg.setFillStyle(0x22c55e, 1);
                if (Audio) {
                  Audio.playFanfare();
                  Audio.speakBilingual(item.upper + '! ' + item.word + '! Awesome!', '정답! 최고야!', { priority: true });
                }
                if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'mossi' }, { silent: true });
                if (scene.spawnStarburst) scene.spawnStarburst(480, 206, 14);
                scene.spawnConfettiShower();
                scene.alphaIdx += 1;
                scene.time.delayedCall(2100, function () {
                  if (appState && appState.mode === 'alphabet_play') startAlphabetRound();
                });
              } else {
                if (Audio) {
                  Audio.playPop();
                  Audio.speakBilingual(ch.toUpperCase() + '!', item.upper + ' 짝꿍을 찾아볼까?');
                }
                scene.tweens.add({
                  targets: btnWrap,
                  angle: { from: -10, to: 10 },
                  duration: 90,
                  yoyo: true,
                  repeat: 1,
                  onComplete: function () { btnWrap.setAngle(0); }
                });
              }
            });
          });
        }

        startAlphabetRound();
      },

      // =========================================================================
      // MODE 15: 1~10 NUMBER COUNTING & TRACING (123 숫자 세기 + 따라 쓰기)
      // =========================================================================
      buildNumberPlayMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(92, 488, 868, 488);

        var ICONS = [
          { sheet: 'cars_sheet', frame: 9, name: '사과' },
          { sheet: 'cars_sheet', frame: 10, name: '바나나' },
          { sheet: 'new_modes_sheet', frame: 4, name: '오리' },
          { sheet: 'cars_sheet', frame: 15, name: '별' },
          { sheet: 'new_modes_sheet', frame: 13, name: '도넛' }
        ];
        if (typeof scene.numberRound !== 'number') scene.numberRound = 0;
        var numQueue = [];
        function getNextRandomNumber(roundNum) {
          if (numQueue.length === 0) {
            var batch = (Math.floor(roundNum / 5) % 2 === 0) ? [1, 2, 3, 4, 5] : [6, 7, 8, 9, 10];
            numQueue = batch.sort(function () { return Math.random() - 0.5; });
          }
          return numQueue.shift();
        }

        function startNumberRound() {
          scene.modeContainer.removeAll(true);
          var isAddition = (scene.numberRound >= 10);
          var addA = 0;
          var addB = 0;
          var targetNum = 1;
          if (isAddition) {
            addA = Phaser.Math.Between(1, 5);
            addB = Phaser.Math.Between(1, Math.min(5, 10 - addA));
            targetNum = addA + addB;
          } else {
            targetNum = getNextRandomNumber(scene.numberRound);
          }
          var icon = ICONS[scene.numberRound % ICONS.length];
          var solved = false;

          var cardBg = scene.add.rectangle(480, 206, 520, 232, 0xffffff, 0.96).setStrokeStyle(6, 0x10b981, 1);
          var promptStr = isAddition
            ? (addA + ' + ' + addB + ' = 모두 몇 개일까?')
            : (icon.name + '가 모두 몇 개일까?');
          var promptTxt = scene.add.text(480, 118, promptStr, {
            fontFamily: FONT_STACK, fontSize: '22px', fontStyle: 'bold', color: '#065f46'
          }).setOrigin(0.5);
          scene.modeContainer.add([cardBg, promptTxt]);

          // Every 3rd round (after 2 counting wins), automatically mix in number tracing!
          if (scene.numberRound > 0 && scene.numberRound % 3 === 2) {
            scene.openTraceBoard(String(targetNum), 0x10b981, function () {
              scene.numberRound += 1;
              if (appState && appState.mode === 'number_play') startNumberRound();
            });
            return;
          }

          if (isAddition) {
            // Visual Addition: Left group (addA) + "+" + Right group (addB)
            var renderGroup = function (count, centerX) {
              var cols = Math.min(count, 3);
              var gap = 54;
              for (var g = 0; g < count; g++) {
                var gr = Math.floor(g / cols);
                var gc = g % cols;
                var rowN = gr === 0 ? Math.min(cols, count) : (count - cols);
                var gx = centerX - ((rowN - 1) * gap) / 2 + gc * gap;
                var gy = count <= 3 ? 222 : (196 + gr * 58);
                scene.modeContainer.add(scene.add.sprite(gx, gy, icon.sheet, icon.frame).setDisplaySize(52, 52));
              }
            };
            renderGroup(addA, 344);
            var plusTxt = scene.add.text(480, 222, '+', {
              fontFamily: FONT_STACK, fontSize: '58px', fontStyle: 'bold', color: '#f59e0b'
            }).setOrigin(0.5);
            scene.modeContainer.add(plusTxt);
            renderGroup(addB, 616);
            if (Audio) Audio.speakBilingual('', addA + ' 더하기 ' + addB + '은 모두 몇 개일까?');
          } else {
            // Arrange targetNum HD icons neatly in 1 or 2 rows
            var perRow = targetNum <= 5 ? targetNum : Math.ceil(targetNum / 2);
            var iconSize = targetNum <= 5 ? 74 : 62;
            var gapX = targetNum <= 5 ? 84 : 76;
            for (var i = 0; i < targetNum; i++) {
              var r = Math.floor(i / perRow);
              var c = i % perRow;
              var rowCount = r === 0 ? Math.min(perRow, targetNum) : (targetNum - perRow);
              var ix = 480 - ((rowCount - 1) * gapX) / 2 + c * gapX;
              var iy = targetNum <= 5 ? 222 : (192 + r * 74);
              var spr = scene.add.sprite(ix, iy, icon.sheet, icon.frame).setDisplaySize(iconSize, iconSize);
              scene.modeContainer.add(spr);
            }
            if (Audio) Audio.speakBilingual('', icon.name + '가 모두 몇 개인지 세어볼까?');
          }

          // 3 Number Choices
          var d1 = targetNum > 1 ? targetNum - 1 : 2;
          var d2 = targetNum < 10 ? targetNum + 1 : 8;
          if (d1 === d2) d2 = 3;
          var choices = [targetNum, d1, d2].sort(function () { return Math.random() - 0.5; });

          choices.forEach(function (num, idx) {
            var cx = 290 + idx * 190;
            var cy = 414;
            var btnWrap = scene.add.container(cx, cy);
            var btnBg = scene.add.rectangle(0, 0, 134, 112, 0x10b981, 1).setStrokeStyle(5, 0xffffff, 1);
            var btnTxt = scene.add.text(0, 0, String(num), {
              fontFamily: FONT_STACK, fontSize: '58px', fontStyle: 'bold', color: '#ffffff'
            }).setOrigin(0.5);
            btnWrap.add([btnBg, btnTxt]);
            scene.modeContainer.add(btnWrap);

            btnBg.setInteractive({ useHandCursor: true });
            btnBg.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (solved) return;

              if (num === targetNum) {
                solved = true;
                btnBg.setFillStyle(0x22c55e, 1);
                if (Audio) {
                  Audio.playFanfare();
                  Audio.speakBilingual(String(targetNum) + '!', '정답! ' + targetNum + '개! 참 잘했어요!', { priority: true });
                }
                if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' }, { silent: true });
                if (scene.spawnStarburst) scene.spawnStarburst(480, 206, 14);
                scene.spawnConfettiShower();
                scene.numberRound += 1;
                scene.time.delayedCall(2100, function () {
                  if (appState && appState.mode === 'number_play') startNumberRound();
                });
              } else {
                if (Audio) {
                  Audio.playPop();
                  Audio.speakBilingual(String(num) + '!', '다시 한 번 천천히 세어볼까?');
                }
                scene.tweens.add({
                  targets: btnWrap,
                  angle: { from: -10, to: 10 },
                  duration: 90,
                  yoyo: true,
                  repeat: 1,
                  onComplete: function () { btnWrap.setAngle(0); }
                });
              }
            });
          });
        }

        startNumberRound();
      },

      // =========================================================================
      // PATTERN LOGIC TRAIN (Merged into Size & Pattern Mode!)
      // =========================================================================
      buildPatternTrainMode: function (returnToSize) {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(88, 488, 872, 488);

        var TOKENS = [
          { sheet: 'cars_sheet', frame: 9 },
          { sheet: 'cars_sheet', frame: 10 },
          { sheet: 'new_modes_sheet', frame: 0 },
          { sheet: 'new_modes_sheet', frame: 3 },
          { sheet: 'new_modes_sheet', frame: 13 },
          { sheet: 'cars_sheet', frame: 15 }
        ];
        if (typeof scene.patternRound !== 'number') scene.patternRound = 0;

        function startPatternRound() {
          scene.modeContainer.removeAll(true);
          var rNum = scene.patternRound;
          var pool = TOKENS.slice().sort(function () { return Math.random() - 0.5; });
          var A = pool[0];
          var B = pool[1];
          var C = pool[2];

          // Progressive logic: Lv.1-2 ABAB, Lv.3-4 AABB, Lv.5+ ABCABC!
          var seq = [];
          var answer = B;
          var title = '규칙을 보고 빈칸을 채워봐!';
          if (rNum < 2) {
            seq = [A, B, A, null];
            answer = B;
          } else if (rNum < 4) {
            seq = [A, A, B, null];
            answer = B;
          } else {
            seq = [A, B, C, A, B, null];
            answer = C;
          }

          var headerBg = scene.add.rectangle(480, 62, 380, 46, 0x0f172a, 0.85).setStrokeStyle(3, 0xf59e0b, 1);
          var headerTxt = scene.add.text(480, 62, 'Lv.' + (rNum + 1) + ' ' + title, {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#fef08a'
          }).setOrigin(0.5);
          scene.modeContainer.add([headerBg, headerTxt]);

          var gapX = seq.length > 4 ? 118 : 148;
          var carSize = seq.length > 4 ? 116 : 138;
          var itemSize = seq.length > 4 ? 54 : 66;
          var winSize = seq.length > 4 ? 50 : 60;
          var startX = 480 - ((seq.length - 1) * gapX) / 2;
          var blankX = 480;
          var blankBox = null;
          var blankQ = null;

          seq.forEach(function (tok, idx) {
            var cx = startX + idx * gapX;
            var cy = 224;
            var carImg = scene.add.image(cx, cy + 6, 'train_car_clean').setDisplaySize(carSize, carSize);
            scene.modeContainer.add(carImg);
            if (tok) {
              scene.modeContainer.add(scene.add.sprite(cx, cy - 2, tok.sheet, tok.frame).setDisplaySize(itemSize, itemSize));
            } else {
              blankX = cx;
              blankBox = scene.add.rectangle(cx, cy - 1, winSize, winSize, 0xfef08a, 0.52)
                .setStrokeStyle(4, 0xf59e0b, 1);
              scene.tweens.add({
                targets: blankBox,
                alpha: 0.22,
                duration: 560,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
              });
              blankQ = scene.add.text(cx, cy - 2, '?', {
                fontFamily: FONT_STACK, fontSize: seq.length > 4 ? '38px' : '46px', fontStyle: 'bold', color: '#d97706'
              }).setOrigin(0.5);
              scene.modeContainer.add([blankBox, blankQ]);
            }
          });

          if (Audio) Audio.speakBilingual('', '기차의 규칙을 보고 마지막 빈칸에 무엇이 올지 맞춰볼까?');

          var solved = false;
          var choices = [A, B, C].sort(function () { return Math.random() - 0.5; });
          choices.forEach(function (tok, idx) {
            var cx = 290 + idx * 190;
            var cy = 414;
            var btnWrap = scene.add.container(cx, cy);
            var btnBg = scene.add.rectangle(0, 0, 128, 114, 0xffffff, 0.96).setStrokeStyle(5, 0xf59e0b, 1);
            var btnSpr = scene.add.sprite(0, 0, tok.sheet, tok.frame).setDisplaySize(86, 86);
            btnWrap.add([btnBg, btnSpr]);
            scene.modeContainer.add(btnWrap);

            btnBg.setInteractive({ useHandCursor: true });
            btnBg.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (solved) return;
              if (tok === answer) {
                solved = true;
                if (blankBox) {
                  scene.tweens.killTweensOf(blankBox);
                  blankBox.setFillStyle(0xbbf7d0, 0.78).setStrokeStyle(4, 0x22c55e, 1).setAlpha(1);
                }
                if (blankQ) blankQ.setVisible(false);
                scene.modeContainer.add(scene.add.sprite(blankX, 222, tok.sheet, tok.frame).setDisplaySize(itemSize, itemSize));
                if (Audio) {
                  Audio.playFanfare();
                  Audio.speakBilingual('Great pattern!', '정답! 규칙을 완벽하게 찾았어요!', { priority: true });
                }
                if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' }, { silent: true });
                if (scene.spawnStarburst) scene.spawnStarburst(blankX, 224, 14);
                scene.spawnConfettiShower();
                scene.patternRound += 1;
                scene.time.delayedCall(2100, function () {
                  if (appState && appState.mode === 'size_order') {
                    if (returnToSize) {
                      scene.buildSizeOrderMode();
                    } else {
                      startPatternRound();
                    }
                  }
                });
              } else {
                if (Audio) Audio.playPop();
                scene.tweens.add({
                  targets: btnWrap,
                  angle: { from: -10, to: 10 },
                  duration: 90,
                  yoyo: true,
                  repeat: 1,
                  onComplete: function () { btnWrap.setAngle(0); }
                });
              }
            });
          });
        }

        startPatternRound();
      },

      // =========================================================================
      // MODE 16: GOOD HABITS PICTURE QUIZ (바른 생활 고르기 — 100% HD AI Sprites!)
      // =========================================================================
      buildGoodHabitsMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(88, 488, 872, 488);

        var QUIZZES = [
          {
            id: 'traffic_green',
            titleKo: '횡단보도! 어떤 불이 켜지면 건널까요?',
            voiceQ: '횡단보도! 어떤 불이 켜지면 길을 건너야 할까?',
            voiceOk: '정답! 초록불에 손을 들고 안전하게 건너요!',
            promptSheet: 'good_habits_sheet', promptFrame: 0,
            choices: [
              { ok: false, sheet: 'good_habits_sheet', frame: 1, label: '빨간불' },
              { ok: false, sheet: 'good_habits_sheet', frame: 2, label: '노란불' },
              { ok: true, sheet: 'good_habits_sheet', frame: 3, label: '초록불' }
            ]
          },
          {
            id: 'traffic_red',
            titleKo: '멈춰야 할 때는 어떤 불일까요?',
            voiceQ: '길을 건너지 않고 멈춰서 기다려야 하는 불은 무엇일까?',
            voiceOk: '정답! 빨간불에는 꼭 멈춰서 기다려요!',
            promptSheet: 'good_habits_sheet', promptFrame: 0,
            choices: [
              { ok: true, sheet: 'good_habits_sheet', frame: 1, label: '빨간불' },
              { ok: false, sheet: 'good_habits_sheet', frame: 2, label: '노란불' },
              { ok: false, sheet: 'good_habits_sheet', frame: 3, label: '초록불' }
            ]
          },
          {
            id: 'trash_bin',
            titleKo: '다 먹은 쓰레기는 어디에 버릴까요?',
            voiceQ: '다 먹은 쓰레기는 어디에 버려야 할까?',
            voiceOk: '정답! 쓰레기는 쓰레기통에 쏙 버려요!',
            promptSheet: 'good_habits_sheet', promptFrame: 4,
            choices: [
              { ok: true, sheet: 'good_habits_sheet', frame: 5, label: '쓰레기통' },
              { ok: false, sheet: 'good_habits_sheet', frame: 6, label: '꽃밭' },
              { ok: false, sheet: 'good_habits_sheet', frame: 7, label: '도로' }
            ]
          },
          {
            id: 'recycle_plastic',
            titleKo: '플라스틱 페트병은 어느 통에 넣을까요?',
            voiceQ: '플라스틱 페트병은 어느 분리수거함에 넣을까?',
            voiceOk: '정답! 파란 분리수거함에 쏙! 환경 지킴이 최고!',
            promptSheet: 'good_habits_sheet', promptFrame: 8,
            choices: [
              { ok: true, sheet: 'good_habits_sheet', frame: 9, label: '파란 통' },
              { ok: false, sheet: 'good_habits_sheet', frame: 10, label: '노란 통' },
              { ok: false, sheet: 'good_habits_sheet', frame: 11, label: '갈색 통' }
            ]
          },
          {
            id: 'recycle_paper',
            titleKo: '종이 쓰레기는 어느 통에 넣을까요?',
            voiceQ: '종이 쓰레기는 노란 종이 분리수거함에 넣어요! 찾아볼까?',
            voiceOk: '정답! 종이는 노란 분리수거함에 쏙!',
            promptSheet: 'good_habits_sheet', promptFrame: 4,
            choices: [
              { ok: false, sheet: 'good_habits_sheet', frame: 9, label: '파란 통' },
              { ok: true, sheet: 'good_habits_sheet', frame: 10, label: '노란 통' },
              { ok: false, sheet: 'good_habits_sheet', frame: 11, label: '갈색 통' }
            ]
          },
          {
            id: 'recycle_leaf',
            titleKo: '나뭇잎·자연 쓰레기는 어느 통일까요?',
            voiceQ: '나뭇잎 그림이 있는 갈색 통을 찾아볼까?',
            voiceOk: '정답! 갈색 통에 쏙 잘 찾았어요!',
            promptSheet: 'good_habits_sheet', promptFrame: 6,
            choices: [
              { ok: false, sheet: 'good_habits_sheet', frame: 9, label: '파란 통' },
              { ok: false, sheet: 'good_habits_sheet', frame: 10, label: '노란 통' },
              { ok: true, sheet: 'good_habits_sheet', frame: 11, label: '갈색 통' }
            ]
          },
          {
            id: 'wash_hands',
            titleKo: '손에 진흙이 묻었어요! 무엇으로 씻을까요?',
            voiceQ: '손에 진흙이 묻었어요! 무엇으로 깨끗이 씻을까?',
            voiceOk: '정답! 비누 거품으로 뽀득뽀득 손을 씻어요!',
            promptSheet: 'good_habits_sheet', promptFrame: 12,
            choices: [
              { ok: true, sheet: 'good_habits_sheet', frame: 13, label: '비누 거품' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙' },
              { ok: false, sheet: 'good_habits_sheet', frame: 7, label: '도로' }
            ]
          },
          {
            id: 'brush_teeth',
            titleKo: '달콤한 간식을 먹었어요! 무엇으로 이를 닦을까요?',
            voiceQ: '달콤한 간식을 먹었어요! 무엇으로 이를 닦을까?',
            voiceOk: '정답! 칫솔로 치카치카 깨끗하게 이를 닦아요!',
            promptSheet: 'new_modes_sheet', promptFrame: 13,
            choices: [
              { ok: true, sheet: 'good_habits_sheet', frame: 15, label: '칫솔' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙' },
              { ok: false, sheet: 'good_habits_sheet', frame: 4, label: '쓰레기' }
            ]
          },
          {
            id: 'crosswalk_safe',
            titleKo: '길을 건널 때는 어디로 건너야 할까요?',
            voiceQ: '자동차가 다니는 길은 어디로 안전하게 건너야 할까?',
            voiceOk: '정답! 꼭 횡단보도로 안전하게 건너요!',
            promptSheet: 'good_habits_sheet', promptFrame: 7,
            choices: [
              { ok: true, sheet: 'good_habits_sheet', frame: 0, label: '횡단보도' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙탕' },
              { ok: false, sheet: 'good_habits_sheet', frame: 5, label: '쓰레기통' }
            ]
          },
          {
            id: 'fire_emergency',
            titleKo: '불이 났을 때 도와주는 차는 무엇일까요?',
            voiceQ: '불이 났을 때 삐뽀삐뽀 출동하는 차는 무엇일까?',
            voiceOk: '정답! 용감한 소방차가 출동해요!',
            promptSheet: 'good_habits_sheet', promptFrame: 1,
            choices: [
              { ok: true, sheet: 'cars_sheet', frame: 1, label: '소방차' },
              { ok: false, sheet: 'new_modes_sheet', frame: 9, label: '아이스크림' },
              { ok: false, sheet: 'good_habits_sheet', frame: 5, label: '쓰레기통' }
            ]
          },
          {
            id: 'police_help',
            titleKo: '길을 잃었을 때 도와주는 차는 무엇일까요?',
            voiceQ: '길을 잃거나 도움이 필요할 때 도와주는 차는 무엇일까?',
            voiceOk: '정답! 멋진 경찰차가 도와줘요!',
            promptSheet: 'good_habits_sheet', promptFrame: 7,
            choices: [
              { ok: true, sheet: 'cars_sheet', frame: 2, label: '경찰차' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙탕' },
              { ok: false, sheet: 'good_habits_sheet', frame: 4, label: '쓰레기' }
            ]
          },
          {
            id: 'park_clean',
            titleKo: '예쁜 꽃밭을 깨끗하게 지키려면 쓰레기는 어디로?',
            voiceQ: '예쁜 꽃밭을 깨끗하게 지키려면 쓰레기를 어디에 버릴까?',
            voiceOk: '정답! 쓰레기통에 버려서 꽃밭을 지켜요!',
            promptSheet: 'good_habits_sheet', promptFrame: 6,
            choices: [
              { ok: true, sheet: 'good_habits_sheet', frame: 5, label: '쓰레기통' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙탕' },
              { ok: false, sheet: 'good_habits_sheet', frame: 7, label: '도로' }
            ]
          }
        ];
        if (typeof scene.habitIdx !== 'number') scene.habitIdx = 0;

        function showPoliteAward() {
          scene.modeContainer.removeAll(true);
          var awardBg = scene.add.rectangle(480, 270, 520, 340, 0xffffff, 0.98).setStrokeStyle(8, 0xfbbf24, 1);
          var trophy = scene.add.sprite(480, 198, 'cars_sheet', 7).setDisplaySize(136, 136);
          var title = scene.add.text(480, 304, '🏆 예의 바른 어린이 상!', {
            fontFamily: FONT_STACK, fontSize: '30px', fontStyle: 'bold', color: '#b45309'
          }).setOrigin(0.5);
          var sub = scene.add.text(480, 348, '12가지 바른 생활 규칙을 모두 맞췄어요!', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#334155'
          }).setOrigin(0.5);
          var againBg = scene.add.rectangle(480, 404, 190, 46, 0x22c55e, 1).setStrokeStyle(3, 0xffffff, 1).setInteractive({ useHandCursor: true });
          var againTxt = scene.add.text(480, 404, '다시 놀기 ▶', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#ffffff'
          }).setOrigin(0.5);
          scene.modeContainer.add([awardBg, trophy, title, sub, againBg, againTxt]);

          if (Audio) {
            Audio.playFanfare();
            Audio.speakBilingual('Congratulations!', '축하해요! 예의 바른 어린이 상을 받았어요! 정말 최고야!', { priority: true });
          }
          scene.spawnConfettiShower();

          againBg.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            scene.habitIdx = 0;
            startHabitRound();
          });
        }

        function startHabitRound() {
          scene.modeContainer.removeAll(true);
          if (scene.habitIdx >= QUIZZES.length) {
            showPoliteAward();
            return;
          }
          var q = QUIZZES[scene.habitIdx];
          var solved = false;

          // Readable Korean Question Banner for Parent & Child Co-Play!
          var qBg = scene.add.rectangle(480, 56, 520, 44, 0x0f172a, 0.86).setStrokeStyle(3, 0x22c55e, 1);
          var qTxt = scene.add.text(480, 56, '(' + (scene.habitIdx + 1) + '/' + QUIZZES.length + ') ' + q.titleKo, {
            fontFamily: FONT_STACK, fontSize: '17px', fontStyle: 'bold', color: '#dcfce7'
          }).setOrigin(0.5);

          var cardBg = scene.add.rectangle(480, 198, 340, 200, 0xffffff, 0.96).setStrokeStyle(6, 0x22c55e, 1);
          scene.modeContainer.add([qBg, qTxt, cardBg]);

          if (q.id === 'fire_emergency' && scene.textures.exists('house_fire_clean')) {
            var fireHouseSpr = scene.add.image(480, 198, 'house_fire_clean').setDisplaySize(184, 184);
            scene.modeContainer.add(fireHouseSpr);
            scene.tweens.add({
              targets: fireHouseSpr,
              scaleX: fireHouseSpr.scaleX * 1.04,
              scaleY: fireHouseSpr.scaleY * 1.04,
              duration: 420,
              yoyo: true,
              repeat: -1,
              ease: 'Sine.easeInOut'
            });
          } else if (q.id === 'recycle_paper') {
            // Pure HD illustrated paper & crumpled ball (unambiguous recycling icon!)
            var paperImg = scene.add.image(480, 198, 'paper_sheet_clean').setDisplaySize(172, 172);
            scene.modeContainer.add(paperImg);
          } else {
            var promptSpr = scene.add.sprite(480, 198, q.promptSheet, q.promptFrame).setDisplaySize(166, 166);
            scene.modeContainer.add(promptSpr);
          }

          // On "Stop at Red Light", render HD horizontal crosswalk street and drive upright car smoothly across asphalt!
          if (q.id === 'traffic_red') {
            if (typeof promptSpr !== 'undefined' && promptSpr) promptSpr.setVisible(false);
            var roadImg = scene.add.image(480, 198, 'crosswalk_road_clean').setDisplaySize(316, 178);
            scene.modeContainer.add(roadImg);

            var passCar = scene.add.sprite(364, 196, 'cars_sheet', 0).setDisplaySize(76, 76).setFlipX(true);
            scene.modeContainer.add(passCar);
            scene.tweens.add({
              targets: passCar,
              x: 596,
              duration: 1400,
              repeat: -1,
              ease: 'Linear'
            });
          }

          if (Audio) Audio.speakBilingual('', q.voiceQ);

          var shuffled = q.choices.slice().sort(function () { return Math.random() - 0.5; });
          shuffled.forEach(function (ch, idx) {
            var cx = 270 + idx * 210;
            var cy = 408;
            var wrap = scene.add.container(cx, cy);
            var bg = scene.add.rectangle(0, 0, 158, 148, 0xffffff, 0.96).setStrokeStyle(5, 0x38bdf8, 1);
            var spr = scene.add.sprite(0, -12, ch.sheet, ch.frame).setDisplaySize(104, 104);
            var lbl = scene.add.text(0, 54, ch.label || '', {
              fontFamily: FONT_STACK, fontSize: '15px', fontStyle: 'bold', color: '#1e293b'
            }).setOrigin(0.5);
            wrap.add([bg, spr, lbl]);
            scene.modeContainer.add(wrap);

            bg.setInteractive({ useHandCursor: true });
            bg.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (solved) return;
              if (ch.ok) {
                solved = true;
                bg.setFillStyle(0xdcfce7, 1).setStrokeStyle(6, 0x22c55e, 1);
                if (Audio) {
                  Audio.playFanfare();
                  Audio.speakBilingual('Good job!', q.voiceOk, { priority: true });
                }
                if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'lupa' }, { silent: true });
                if (scene.spawnStarburst) scene.spawnStarburst(cx, cy, 14);
                scene.spawnConfettiShower();
                scene.habitIdx += 1;
                scene.time.delayedCall(2200, function () {
                  if (appState && appState.mode === 'good_habits') startHabitRound();
                });
              } else {
                if (Audio) Audio.playPop();
                scene.tweens.add({
                  targets: wrap,
                  angle: { from: -10, to: 10 },
                  duration: 90,
                  yoyo: true,
                  repeat: 1,
                  onComplete: function () { wrap.setAngle(0); }
                });
              }
            });
          });
        }

        startHabitRound();
      },

      // =========================================================================
      // MODE 17: DOKKAEBI & BOO FLASHLIGHT HUNT (`spooky_flashlight`)
      // Original Moonlit Hanok Courtyard + Layered Props + HD Toy Flashlight + Zero Fake Shapes!
      // =========================================================================
      buildSpookyFlashlightMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(390, 456, 570, 456);
        scene.vroomyContainer.setPosition(480, 444).setVisible(true);
        scene.syncVroomyVariantSprite(122);
        scene.vroomy.setFlipX(true);

        var level = 1;
        var lightX = 480;
        var lightY = 230;
        var lightRadius = 138;
        var creatures = [];
        var caughtCount = 0;
        var totalToCatch = 0;
        var lastHeartbeatAt = 0;
        var roundTransitioning = false;

        // Authentic Moonlit Courtyard Cover Props (spooky_props_sheet: hollow tree, jangdok, treasure chest)
        var coverSpots = [
          { x: 154, y: 318, frame: 3, size: 126 },
          { x: 480, y: 186, frame: 0, size: 104 },
          { x: 806, y: 318, frame: 1, size: 122 }
        ];
        if (scene.textures.exists('spooky_props_sheet')) {
          coverSpots.forEach(function (cs) {
            var propSpr = scene.add.sprite(cs.x, cs.y, 'spooky_props_sheet', cs.frame)
              .setDisplaySize(cs.size, cs.size)
              .setDepth(38);
            scene.modeContainer.add(propSpr);
          });
        }

        // Reusable Phaser CanvasTexture for smooth 60fps moonlit flashlight cutout!
        var maskTexKey = 'spooky_dark_mask';
        var maskCanvasTex = scene.textures.exists(maskTexKey)
          ? scene.textures.get(maskTexKey)
          : scene.textures.createCanvas(maskTexKey, 960, 540);
        var maskCtx = maskCanvasTex.getContext();

        var darkOverlay = scene.add.image(480, 270, maskTexKey).setDepth(52);
        var beamHalo = scene.add.circle(lightX, lightY, lightRadius - 8, 0xfef08a, 0.08)
          .setStrokeStyle(3.5, 0xfef08a, 0.6)
          .setDepth(54);
        var flashlightSpr = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(lightX + 76, lightY + 76, 'spooky_props_sheet', 7).setDisplaySize(76, 76).setDepth(66).setAlpha(0.92)
          : null;
        scene.foregroundFxContainer.add(flashlightSpr ? [darkOverlay, beamHalo, flashlightSpr] : [darkOverlay, beamHalo]);

        // Zero-Text Visual Progress HUD (Level Pill + Glowing Flame/Coin Slots)
        var hudBg = drawRoundedCard(scene, 480, 50, 340, 50, 24, 0x1e1b4b, 0.92, 0xfacc15, 3).setDepth(75);
        var lvTxt = scene.add.text(352, 50, 'Lv.1', {
          fontFamily: FONT_STACK, fontSize: '20px', fontStyle: '900', color: '#FEF08A'
        }).setOrigin(0.5).setDepth(76);
        var hudSlotsContainer = scene.add.container(500, 50).setDepth(76);
        scene.foregroundFxContainer.add([hudBg, lvTxt, hudSlotsContainer]);

        var hudIcons = [];
        function rebuildHudSlots(total) {
          hudSlotsContainer.removeAll(true);
          hudIcons = [];
          var gap = 42;
          var startX = -((total - 1) * gap) / 2;
          for (var hi = 0; hi < total; hi++) {
            var ic = scene.add.image(startX + hi * gap, 0, 'dokkaebi_flame_clean')
              .setDisplaySize(34, 34)
              .setAlpha(0.32);
            hudSlotsContainer.add(ic);
            hudIcons.push(ic);
          }
        }

        function redrawDarkMask() {
          if (!maskCtx) return;
          maskCtx.globalCompositeOperation = 'source-over';
          maskCtx.clearRect(0, 0, 960, 540);
          maskCtx.fillStyle = 'rgba(7, 10, 30, 0.80)';
          maskCtx.fillRect(0, 0, 960, 540);

          // Soft warm cutout around player's flashlight finger
          maskCtx.globalCompositeOperation = 'destination-out';
          var grad = maskCtx.createRadialGradient(lightX, lightY, lightRadius * 0.28, lightX, lightY, lightRadius);
          grad.addColorStop(0, 'rgba(0,0,0,1)');
          grad.addColorStop(0.74, 'rgba(0,0,0,0.88)');
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          maskCtx.fillStyle = grad;
          maskCtx.beginPath();
          maskCtx.arc(lightX, lightY, lightRadius, 0, Math.PI * 2);
          maskCtx.fill();

          // Warm stone-lantern night-light aura around Lupa/Vroomy/Mossi in center bottom
          var heroGrad = maskCtx.createRadialGradient(480, 444, 30, 480, 444, 134);
          heroGrad.addColorStop(0, 'rgba(0,0,0,0.86)');
          heroGrad.addColorStop(1, 'rgba(0,0,0,0)');
          maskCtx.fillStyle = heroGrad;
          maskCtx.beginPath();
          maskCtx.arc(480, 444, 134, 0, Math.PI * 2);
          maskCtx.fill();

          maskCanvasTex.refresh();
          beamHalo.setPosition(lightX, lightY);
          if (flashlightSpr && flashlightSpr.active) {
            var fx = Phaser.Math.Clamp(lightX + 78, 56, 916);
            var fy = Phaser.Math.Clamp(lightY + 72, 72, 498);
            flashlightSpr.setPosition(fx, fy);
            var ang = Phaser.Math.Angle.Between(fx, fy, lightX, lightY);
            flashlightSpr.setRotation(ang + Math.PI * 0.25);
          }
        }

        function randomOuterSpot() {
          var side = Phaser.Math.Between(0, 2);
          if (side === 0) return { x: Phaser.Math.Between(110, 240), y: Phaser.Math.Between(140, 325) };
          if (side === 1) return { x: Phaser.Math.Between(720, 850), y: Phaser.Math.Between(140, 325) };
          return { x: Phaser.Math.Between(240, 720), y: Phaser.Math.Between(126, 204) };
        }

        function spawnSpookyCreature(kind) {
          var pos = randomOuterSpot();
          var creepKey = kind === 'boo'
            ? 'boo_ghost_creep_clean'
            : (kind === 'ender' ? 'shadow_ender_clean' : (kind === 'king' ? 'dokkaebi_king_clean' : 'dokkaebi_creep_clean'));
          var shyKey = kind === 'boo' ? 'boo_ghost_shy_clean' : 'dokkaebi_shy_clean';
          var sz = kind === 'king' ? 148 : (kind === 'ender' ? 126 : 118);

          var wrap = scene.add.container(pos.x, pos.y).setDepth(45);
          var spr = scene.add.image(0, 0, creepKey).setDisplaySize(sz, sz);
          var chargeGfx = scene.add.graphics();
          wrap.add([chargeGfx, spr]);
          scene.modeContainer.add(wrap);

          // Real HD Spirit Flame Wisp hovering over unlit creature in the dark (Zero add.ellipse fake eyes!)
          var wispTint = kind === 'ender' ? 0xe879f9 : (kind === 'king' ? 0xfbbf24 : 0x7dd3fc);
          var wispSpr = scene.add.image(pos.x, pos.y - 26, 'dokkaebi_flame_clean')
            .setDisplaySize(44, 44)
            .setTint(wispTint)
            .setAlpha(0.88)
            .setDepth(56);
          scene.foregroundFxContainer.add(wispSpr);

          var hitZone = scene.add.circle(0, 0, 72, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          wrap.add(hitZone);

          var obj = {
            kind: kind,
            creepKey: creepKey,
            shyKey: shyKey,
            size: sz,
            wrap: wrap,
            spr: spr,
            chargeGfx: chargeGfx,
            wispSpr: wispSpr,
            litMs: 0,
            isLit: false,
            caught: false,
            warpsLeft: kind === 'ender' ? (level >= 3 ? 2 : 1) : (kind === 'king' ? 2 : 0),
            warpCooldownUntil: 0,
            speed: kind === 'king' ? 28 : (kind === 'boo' ? 34 + level * 4 : 30 + level * 4),
            bobPhase: Math.random() * Math.PI * 2,
            lastShySoundAt: 0
          };

          hitZone.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            lightX = obj.wrap.x;
            lightY = obj.wrap.y;
            redrawDarkMask();
            if (!obj.caught) {
              if (obj.kind === 'ender' || obj.kind === 'king') {
                triggerEnderOrKingHit(obj);
              } else {
                obj.litMs += 420;
              }
            }
          });

          creatures.push(obj);
        }

        function catchCreature(c) {
          if (c.caught) return;
          c.caught = true;
          caughtCount += 1;
          c.wispSpr.setVisible(false);
          c.chargeGfx.clear();

          // Light up the visual HUD slot with a shiny golden coin pouch!
          var slotIcon = hudIcons[caughtCount - 1];
          if (slotIcon && slotIcon.active) {
            if (scene.textures.exists('spooky_props_sheet')) {
              slotIcon.setTexture('spooky_props_sheet', 15).setDisplaySize(38, 38).setAlpha(1);
            } else {
              slotIcon.setAlpha(1);
            }
            scene.tweens.add({ targets: slotIcon, scale: 1.32, duration: 180, yoyo: true, ease: 'Back.easeOut' });
          }

          if (Audio) {
            if (c.kind === 'king') {
              Audio.playDokkaebiClub();
              Audio.speakByKey('spooky_treasure');
            } else {
              Audio.playGiggle();
              Audio.speakByKey('spooky_tickle');
            }
          }
          if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' }, { silent: true });

          // Burst of golden Yeopjeon coin pouch + cyan Dokkaebi flames!
          scene.spawnStarburst(c.wrap.x, c.wrap.y, 16);
          var rewardPop = scene.textures.exists('spooky_props_sheet')
            ? scene.add.sprite(c.wrap.x, c.wrap.y, 'spooky_props_sheet', 15).setDisplaySize(64, 64).setDepth(64)
            : scene.add.image(c.wrap.x, c.wrap.y, 'dokkaebi_flame_clean').setDisplaySize(64, 64).setDepth(64);
          scene.foregroundFxContainer.add(rewardPop);
          scene.tweens.add({
            targets: rewardPop,
            y: c.wrap.y - 84,
            scale: 1.35,
            alpha: 0,
            duration: 680,
            ease: 'Cubic.easeOut',
            onComplete: function () { rewardPop.destroy(); }
          });

          scene.tweens.add({
            targets: c.wrap,
            scale: 0.05,
            angle: 360,
            alpha: 0,
            duration: 420,
            ease: 'Back.easeIn',
            onComplete: function () {
              if (c.wrap && c.wrap.active) c.wrap.destroy();
              if (c.wispSpr && c.wispSpr.active) c.wispSpr.destroy();
            }
          });

          if (caughtCount >= totalToCatch && !roundTransitioning) {
            roundTransitioning = true;
            if (Audio) Audio.playFanfare();
            scene.spawnConfettiShower();
            showBilingualToast('GREAT JOB!', '우와! 달빛 마당 도깨비를 모두 찾았어요!');
            level += 1;
            scene.time.delayedCall(2100, function () {
              if (appState && appState.mode === 'spooky_flashlight') {
                startFlashlightRound();
              }
            });
          }
        }

        function triggerEnderOrKingHit(c) {
          var now = scene.time.now;
          if (now < c.warpCooldownUntil || c.caught) return;
          c.warpCooldownUntil = now + 750;
          if (c.warpsLeft > 0) {
            c.warpsLeft -= 1;
            if (Audio) {
              if (c.kind === 'ender') {
                Audio.playEnderWarp();
                Audio.speakByKey('spooky_warp');
              } else {
                Audio.playDokkaebiClub();
                Audio.speakByKey('spooky_king');
              }
            }
            scene.cameras.main.shake(130, 0.006);
            scene.spawnStarburst(c.wrap.x, c.wrap.y, 12);
            var nextSpot = randomOuterSpot();
            scene.tweens.add({
              targets: c.wrap,
              alpha: 0,
              scale: 0.4,
              duration: 160,
              onComplete: function () {
                if (!c.wrap || !c.wrap.active) return;
                c.wrap.setPosition(nextSpot.x, nextSpot.y).setAlpha(1).setScale(1);
                c.wispSpr.setPosition(nextSpot.x, nextSpot.y - 26);
                scene.spawnStarburst(nextSpot.x, nextSpot.y, 10);
              }
            });
          } else {
            catchCreature(c);
          }
        }

        function triggerPlayfulJumpBoo(c) {
          if (c.caught) return;
          if (Audio) {
            Audio.playThunderBoo();
            Audio.speakByKey(c.kind === 'boo' ? 'spooky_boo' : 'spooky_dokkaebi_boo');
          }
          scene.cameras.main.shake(220, 0.012);
          showBilingualToast('BOO!!', '으아악! 까꿍! 잡았다~ 히히히!');

          scene.playGroundedCharacterBounce(scene.lupa);
          scene.playGroundedCharacterBounce(scene.mossi);

          var retreat = randomOuterSpot();
          c.warpCooldownUntil = scene.time.now + 1200;
          scene.tweens.add({
            targets: c.wrap,
            scale: 1.44,
            duration: 210,
            yoyo: true,
            ease: 'Back.easeOut',
            onComplete: function () {
              if (!c.wrap || !c.wrap.active) return;
              scene.tweens.add({
                targets: c.wrap,
                x: retreat.x,
                y: retreat.y,
                duration: 480,
                ease: 'Cubic.easeOut'
              });
            }
          });
        }

        function startFlashlightRound() {
          for (var i = 0; i < creatures.length; i++) {
            if (creatures[i].wrap && creatures[i].wrap.active) creatures[i].wrap.destroy();
            if (creatures[i].wispSpr && creatures[i].wispSpr.active) creatures[i].wispSpr.destroy();
          }
          creatures = [];
          caughtCount = 0;
          roundTransitioning = false;

          var roster = ['dokkaebi', 'boo', 'dokkaebi'];
          if (level === 2) roster = ['dokkaebi', 'boo', 'ender', 'dokkaebi'];
          else if (level === 3) roster = ['dokkaebi', 'boo', 'ender', 'king'];
          else if (level >= 4) roster = ['dokkaebi', 'boo', 'ender', 'ender', 'king'];

          totalToCatch = roster.length;
          lvTxt.setText('Lv.' + level);
          rebuildHudSlots(totalToCatch);
          roster.forEach(function (k) { spawnSpookyCreature(k); });
          redrawDarkMask();
          if (Audio) {
            Audio.playSpookyCreep();
            Audio.speakBilingual('Find the Dokkaebi!', '손전등으로 달빛 마당 도깨비를 비춰봐!');
          }
        }

        var onMove = function (pointer) {
          if (appState && appState.mode !== 'spooky_flashlight') return;
          if (scene.isEggModalOpen) return;
          lightX = Phaser.Math.Clamp(pointer.x, 36, 924);
          lightY = Phaser.Math.Clamp(pointer.y, 50, 506);
          redrawDarkMask();
        };
        var onDown = function (pointer) {
          onMove(pointer);
        };
        scene.input.on('pointermove', onMove);
        scene.input.on('pointerdown', onDown);

        scene.activeSpookyTick = function (time, delta) {
          if (scene.isEggModalOpen || roundTransitioning) return;
          var dt = Math.min(0.05, (delta || 16) / 1000);
          var closestUnlit = 999;

          for (var i = 0; i < creatures.length; i++) {
            var c = creatures[i];
            if (c.caught || !c.wrap || !c.wrap.active) continue;

            var distLight = Phaser.Math.Distance.Between(c.wrap.x, c.wrap.y, lightX, lightY);
            var litNow = distLight <= lightRadius + 16;
            c.isLit = litNow;
            c.wispSpr.setPosition(c.wrap.x, c.wrap.y - 26 + Math.sin(time * 0.007 + c.bobPhase) * 6);
            c.wispSpr.setVisible(!litNow);

            if (litNow) {
              if (c.kind === 'ender') {
                triggerEnderOrKingHit(c);
              } else {
                var targetMs = c.kind === 'king' ? 650 : 720;
                if (c.kind !== 'king' && c.spr.texture.key !== c.shyKey && scene.textures.exists(c.shyKey)) {
                  c.spr.setTexture(c.shyKey).setDisplaySize(c.size, c.size);
                  if (time - c.lastShySoundAt > 1400) {
                    c.lastShySoundAt = time;
                    if (Audio) {
                      Audio.playPop();
                      Audio.speakByKey('spooky_caught');
                    }
                  }
                }
                c.litMs += delta;
                var pct = Math.min(1, c.litMs / targetMs);
                c.chargeGfx.clear();
                c.chargeGfx.lineStyle(7, c.kind === 'king' ? 0xfbbf24 : 0x38bdf8, 0.95);
                c.chargeGfx.beginPath();
                c.chargeGfx.arc(0, 0, c.size * 0.54, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct, false);
                c.chargeGfx.strokePath();
                c.wrap.setAngle(Math.sin(time * 0.045) * 7);

                if (c.litMs >= targetMs) {
                  c.litMs = 0;
                  if (c.kind === 'king') triggerEnderOrKingHit(c);
                  else catchCreature(c);
                }
              }
            } else {
              c.litMs = Math.max(0, c.litMs - delta * 0.4);
              c.chargeGfx.clear();
              c.wrap.setAngle(0);
              if ((c.kind === 'dokkaebi' || c.kind === 'boo') && c.spr.texture.key !== c.creepKey) {
                c.spr.setTexture(c.creepKey).setDisplaySize(c.size, c.size);
              }

              if (c.kind !== 'ender' && time > c.warpCooldownUntil) {
                var dx = 480 - c.wrap.x;
                var dy = 420 - c.wrap.y;
                var dHero = Math.sqrt(dx * dx + dy * dy);
                if (dHero < closestUnlit) closestUnlit = dHero;
                if (dHero < 84) {
                  triggerPlayfulJumpBoo(c);
                } else if (dHero > 1) {
                  var wobble = Math.sin(time * 0.005 + c.bobPhase) * 16 * dt;
                  c.wrap.x += (dx / dHero) * c.speed * dt;
                  c.wrap.y += (dy / dHero) * c.speed * dt + wobble;
                  c.spr.setFlipX(dx > 0);
                }
              }
            }
          }

          if (closestUnlit < 290) {
            var hbInterval = Math.max(360, closestUnlit * 3.1);
            if (time - lastHeartbeatAt > hbInterval) {
              lastHeartbeatAt = time;
              if (Audio) Audio.playHeartbeat(1 - closestUnlit / 320);
            }
          }
        };

        scene.spookyCleanup = function () {
          scene.input.off('pointermove', onMove);
          scene.input.off('pointerdown', onDown);
          scene.activeSpookyTick = null;
        };

        startFlashlightRound();
      },

      // =========================================================================
      // MODE 18: DOKKAEBI RED LIGHT GREEN LIGHT (`dokkaebi_redlight`)
      // Original Hanok Stone Path + Back-Facing Seekers + Cheongsachorong Signals!
      // =========================================================================
      buildDokkaebiRedLightMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        var START_X = 122;
        var GOAL_X = 682;
        var ROAD_Y = 444;

        scene.setCharacterAnchors(88, 352, 168, 352);
        scene.vroomyContainer.setPosition(START_X, ROAD_Y).setVisible(true);
        scene.syncVroomyVariantSprite(130);
        scene.vroomy.setFlipX(true);

        var SEEKERS = [
          {
            name: '청도깨비',
            backKey: 'dokkaebi_back_clean',
            lookKey: 'dokkaebi_creep_clean',
            size: 160,
            beatMs: 540,
            warnMs: 760,
            redMs: 1650,
            isEnder: false
          },
          {
            name: '부끄유령',
            backKey: 'boo_ghost_back_clean',
            lookKey: 'boo_ghost_creep_clean',
            size: 154,
            beatMs: 460,
            warnMs: 680,
            redMs: 1800,
            isEnder: false
          },
          {
            name: '보라눈 그림자',
            backKey: 'shadow_ender_clean',
            lookKey: 'shadow_ender_clean',
            size: 164,
            beatMs: 430,
            warnMs: 650,
            redMs: 1950,
            isEnder: true
          },
          {
            name: '대왕 적도깨비',
            backKey: 'dokkaebi_king_back_clean',
            lookKey: 'dokkaebi_king_clean',
            size: 174,
            beatMs: 390,
            warnMs: 620,
            redMs: 2050,
            isEnder: false
          }
        ];

        var level = 1;
        var vroomyX = START_X;
        var isHolding = false;
        var tapMoveUntil = 0;
        var phase = 'green';
        var phaseEnteredAt = scene.time.now;
        var chantStep = 0;
        var nextBeatAt = scene.time.now + 500;
        var currentBeatMs = 540;
        var caughtDuringRed = false;
        var lastHbAt = 0;
        var enderWarpedThisRed = false;

        // Authentic Hanok Tiled Gate + Overflowing Gold Yeopjeon Pouch on Right (Zero finish_arch_clean!)
        var hanokGate = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(GOAL_X + 36, ROAD_Y - 58, 'spooky_props_sheet', 5).setDisplaySize(166, 166).setDepth(26)
          : null;
        var goldPouch = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(GOAL_X + 36, ROAD_Y + 6, 'spooky_props_sheet', 15).setDisplaySize(76, 76).setDepth(32)
          : null;
        if (hanokGate) scene.modeContainer.add(hanokGate);
        if (goldPouch) scene.modeContainer.add(goldPouch);

        // Seeker Dokkaebi / Ghost standing at the Hanok Gate
        var seekerHomeX = 838;
        var seekerHomeY = 390;
        var seekerAura = scene.add.circle(seekerHomeX, seekerHomeY, 86, 0x22c55e, 0.2).setDepth(30);
        var seekerSpr = scene.add.image(seekerHomeX, seekerHomeY, SEEKERS[0].backKey)
          .setDisplaySize(SEEKERS[0].size, SEEKERS[0].size)
          .setDepth(42);
        var redBorderGfx = scene.add.graphics().setDepth(68).setVisible(false);
        redBorderGfx.lineStyle(12, 0xef4444, 0.72);
        redBorderGfx.strokeRect(6, 6, 948, 528);
        scene.modeContainer.add([seekerAura, seekerSpr]);
        scene.foregroundFxContainer.add(redBorderGfx);

        // Giant Zero-Text Glowing Cheongsachorong Silk Lantern Signal (Green=8, Yellow=9, Red=10)
        var lanternGlow = scene.add.circle(480, 92, 62, 0x4ade80, 0.28).setDepth(69);
        var signalLantern = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(480, 92, 'spooky_props_sheet', 8).setDisplaySize(116, 116).setDepth(72)
          : scene.add.circle(480, 92, 34, 0x4ade80, 1).setDepth(72);
        var lvPillBg = drawRoundedCard(scene, 146, 52, 92, 42, 20, 0x1e1b4b, 0.9, 0xfacc15, 3).setDepth(72);
        var lvPillTxt = scene.add.text(146, 52, 'Lv.1', {
          fontFamily: FONT_STACK, fontSize: '19px', fontStyle: '900', color: '#FEF08A'
        }).setOrigin(0.5).setDepth(73);
        scene.foregroundFxContainer.add([lanternGlow, signalLantern, lvPillBg, lvPillTxt]);

        // 5 Glowing Chant Flames ("무-궁-화-꽃-이") flanking the Cheongsachorong!
        var beatNodes = [];
        var beatXs = [292, 360, 480, 600, 668];
        var beatYs = [128, 152, 174, 152, 128];
        for (var bi = 0; bi < 5; bi++) {
          var flameSpr = scene.add.image(beatXs[bi], beatYs[bi], 'dokkaebi_flame_clean')
            .setDisplaySize(48, 48)
            .setAlpha(0.22)
            .setDepth(60);
          scene.foregroundFxContainer.add(flameSpr);
          beatNodes.push({ flame: flameSpr });
        }

        // HD Icy Snowflake Freeze Shield above Vroomy on Red Light!
        var freezeShieldSpr = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(START_X, ROAD_Y - 94, 'spooky_props_sheet', 11).setDisplaySize(86, 86).setDepth(66).setVisible(false)
          : null;
        if (freezeShieldSpr) scene.foregroundFxContainer.add(freezeShieldSpr);

        // Compact Tactile Zero-Text Action Indicator Pill (Icon + 1-word cue)
        var pedalWrap = scene.add.container(480, 246).setDepth(64);
        var pedalBg = drawRoundedCard(scene, 0, 0, 198, 56, 26, 0x16a34a, 0.94, 0xffffff, 3.5);
        var pedalIcon = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(-52, 0, 'spooky_props_sheet', 8).setDisplaySize(40, 40)
          : null;
        var pedalTxt = scene.add.text(20, 0, '부릉!', {
          fontFamily: FONT_STACK, fontSize: '23px', fontStyle: '900', color: '#FFFFFF'
        }).setOrigin(0.5);
        pedalWrap.add(pedalIcon ? [pedalBg, pedalIcon, pedalTxt] : [pedalBg, pedalTxt]);
        scene.foregroundFxContainer.add(pedalWrap);

        function getSeeker() {
          return SEEKERS[(level - 1) % SEEKERS.length];
        }

        function setSignalVisual(mode) {
          if (mode === 'green') {
            lanternGlow.setFillStyle(0x4ade80, 0.28);
            if (signalLantern.setFrame) signalLantern.setFrame(8);
            if (pedalIcon && pedalIcon.setFrame) pedalIcon.setFrame(8);
            pedalBg.clear();
            pedalBg.fillStyle(0x16a34a, 0.94);
            pedalBg.fillRoundedRect(-99, -28, 198, 56, 26);
            pedalBg.lineStyle(3.5, 0xffffff, 1);
            pedalBg.strokeRoundedRect(-99, -28, 198, 56, 26);
            pedalTxt.setText('부릉!');
            seekerAura.setFillStyle(0x22c55e, 0.22);
            redBorderGfx.setVisible(false);
            if (freezeShieldSpr) freezeShieldSpr.setVisible(false);
          } else if (mode === 'warn') {
            lanternGlow.setFillStyle(0xfacc15, 0.36);
            if (signalLantern.setFrame) signalLantern.setFrame(9);
            if (pedalIcon && pedalIcon.setFrame) pedalIcon.setFrame(9);
            pedalBg.clear();
            pedalBg.fillStyle(0xd97706, 0.95);
            pedalBg.fillRoundedRect(-99, -28, 198, 56, 26);
            pedalBg.lineStyle(3.5, 0xfef08a, 1);
            pedalBg.strokeRoundedRect(-99, -28, 198, 56, 26);
            pedalTxt.setText('잠깐!');
            seekerAura.setFillStyle(0xfacc15, 0.34);
          } else {
            lanternGlow.setFillStyle(0xef4444, 0.42);
            if (signalLantern.setFrame) signalLantern.setFrame(10);
            if (pedalIcon && pedalIcon.setFrame) pedalIcon.setFrame(11);
            pedalBg.clear();
            pedalBg.fillStyle(0xdc2626, 0.96);
            pedalBg.fillRoundedRect(-99, -28, 198, 56, 26);
            pedalBg.lineStyle(3.5, 0xfef08a, 1);
            pedalBg.strokeRoundedRect(-99, -28, 198, 56, 26);
            pedalTxt.setText('얼음!');
            seekerAura.setFillStyle(0xef4444, 0.38);
            redBorderGfx.setVisible(true);
            if (freezeShieldSpr) {
              freezeShieldSpr.setPosition(vroomyX, ROAD_Y - 94).setVisible(true).setScale(0.2);
              scene.tweens.add({ targets: freezeShieldSpr, scale: 1, duration: 180, ease: 'Back.easeOut' });
            }
          }
        }

        function resetBeats() {
          for (var i = 0; i < beatNodes.length; i++) {
            beatNodes[i].flame.setAlpha(0.22).setScale(1);
          }
        }

        function enterGreenPhase() {
          var sk = getSeeker();
          phase = 'green';
          phaseEnteredAt = scene.time.now;
          chantStep = 0;
          caughtDuringRed = false;
          enderWarpedThisRed = false;
          var speedFactor = level >= 2 ? (Phaser.Math.Between(0, 1) === 0 ? 0.84 : 1.16) : 1.0;
          currentBeatMs = Math.round(sk.beatMs * speedFactor);
          nextBeatAt = scene.time.now + 280;

          lvPillTxt.setText('Lv.' + level);
          resetBeats();
          setSignalVisual('green');
          seekerSpr.setPosition(seekerHomeX, seekerHomeY).setScale(1).setAlpha(1);
          if (scene.textures.exists(sk.backKey)) {
            seekerSpr.setTexture(sk.backKey).setDisplaySize(sk.size, sk.size).setFlipX(false);
          }
          if (Audio) Audio.speakByKey('redlight_go');
        }

        function enterWarnPhase() {
          phase = 'warn';
          phaseEnteredAt = scene.time.now;
          setSignalVisual('warn');
          if (Audio) Audio.playHeartbeat(0.95);
          scene.tweens.add({
            targets: seekerSpr,
            angle: { from: -9, to: 9 },
            duration: 75,
            yoyo: true,
            repeat: 3,
            onComplete: function () { if (seekerSpr && seekerSpr.active) seekerSpr.setAngle(0); }
          });
        }

        function enterRedPhase() {
          var sk = getSeeker();
          phase = 'red';
          phaseEnteredAt = scene.time.now;
          caughtDuringRed = false;
          enderWarpedThisRed = false;

          // Dramatic whip-around turn animation from BACK -> FRONT!
          scene.tweens.add({
            targets: seekerSpr,
            scaleX: 0.1,
            duration: 90,
            onComplete: function () {
              if (!seekerSpr || !seekerSpr.active) return;
              if (scene.textures.exists(sk.lookKey)) {
                seekerSpr.setTexture(sk.lookKey).setDisplaySize(sk.size * 1.08, sk.size * 1.08).setFlipX(false);
              }
              scene.tweens.add({
                targets: seekerSpr,
                scaleX: seekerSpr.scaleY,
                duration: 130,
                ease: 'Back.easeOut'
              });
            }
          });

          setSignalVisual('red');
          if (Audio) {
            Audio.playRedLightFreeze();
            Audio.speakByKey('redlight_freeze');
          }
        }

        function handleCaughtMoving() {
          if (caughtDuringRed || phase !== 'red') return;
          caughtDuringRed = true;
          phase = 'caught';
          isHolding = false;
          tapMoveUntil = 0;

          if (Audio) {
            Audio.playThunderBoo();
            Audio.speakByKey('redlight_caught');
          }
          scene.cameras.main.shake(220, 0.012);
          showBilingualToast('BOO! MOVED!', '어흥! 움직였다! 들켰다~ 까꿍!');

          scene.playGroundedCharacterBounce(scene.lupa);
          scene.playGroundedCharacterBounce(scene.mossi);

          var backX = Math.max(START_X, vroomyX - 84);
          scene.tweens.add({
            targets: seekerSpr,
            scale: seekerSpr.scaleY * 1.28,
            duration: 200,
            yoyo: true,
            ease: 'Back.easeOut'
          });
          scene.tweens.add({
            targets: scene.vroomyContainer,
            x: backX,
            y: ROAD_Y - 30,
            duration: 260,
            ease: 'Back.easeOut',
            onComplete: function () {
              vroomyX = backX;
              scene.vroomyContainer.setPosition(vroomyX, ROAD_Y);
            }
          });

          scene.time.delayedCall(1250, function () {
            if (appState && appState.mode === 'dokkaebi_redlight') {
              enterGreenPhase();
            }
          });
        }

        function handleGoalReached() {
          if (phase === 'win') return;
          phase = 'win';
          isHolding = false;
          tapMoveUntil = 0;
          redBorderGfx.setVisible(false);
          if (freezeShieldSpr) freezeShieldSpr.setVisible(false);

          if (Audio) {
            Audio.playDokkaebiClub();
            Audio.playFanfare();
            Audio.speakByKey('redlight_win');
          }
          if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' }, { silent: true });
          showBilingualToast('YOU WIN!!', '우와! 한옥 대문 도착! 금 나와라 뚝딱!');
          scene.spawnStarburst(GOAL_X + 36, ROAD_Y - 24, 24);
          scene.spawnConfettiShower();

          if (goldPouch && goldPouch.active) {
            scene.tweens.add({ targets: goldPouch, scale: 1.45, duration: 240, yoyo: true, repeat: 2, ease: 'Back.easeOut' });
          }
          scene.tweens.add({
            targets: seekerSpr,
            angle: 360,
            y: seekerHomeY - 52,
            duration: 620,
            yoyo: true,
            ease: 'Cubic.easeOut',
            onComplete: function () { if (seekerSpr && seekerSpr.active) seekerSpr.setAngle(0); }
          });

          level += 1;
          scene.time.delayedCall(2200, function () {
            if (appState && appState.mode === 'dokkaebi_redlight') {
              vroomyX = START_X;
              scene.vroomyContainer.setPosition(START_X, ROAD_Y);
              enterGreenPhase();
            }
          });
        }

        var onDown = function () {
          if (appState && appState.mode !== 'dokkaebi_redlight') return;
          if (scene.isEggModalOpen) return;
          isHolding = true;
          tapMoveUntil = scene.time.now + 240;
          if (phase === 'green' || phase === 'warn') {
            if (Audio) Audio.playVroom();
          }
        };
        var onUp = function () {
          isHolding = false;
        };
        scene.input.on('pointerdown', onDown);
        scene.input.on('pointerup', onUp);
        scene.input.on('pointerupoutside', onUp);

        scene.activeSpookyTick = function (time, delta) {
          if (scene.isEggModalOpen || phase === 'win' || phase === 'caught') return;
          var dt = Math.min(0.05, (delta || 16) / 1000);
          var sk = getSeeker();
          var wantsMove = isHolding || (time < tapMoveUntil);

          if (phase === 'green') {
            if (time >= nextBeatAt) {
              if (chantStep < 5) {
                var bn = beatNodes[chantStep];
                bn.flame.setAlpha(1).setScale(1.24);
                if (Audio) Audio.playRedLightChantStep(chantStep);
                chantStep += 1;
                nextBeatAt = time + currentBeatMs;
              } else {
                enterWarnPhase();
              }
            }
          } else if (phase === 'warn') {
            if (time - lastHbAt > 300) {
              lastHbAt = time;
              if (Audio) Audio.playHeartbeat(1.0);
            }
            if (time - phaseEnteredAt >= sk.warnMs) {
              enterRedPhase();
            }
          } else if (phase === 'red') {
            if (sk.isEnder && !enderWarpedThisRed && (time - phaseEnteredAt) > sk.redMs * 0.45) {
              enderWarpedThisRed = true;
              if (Audio) Audio.playEnderWarp();
              scene.spawnStarburst(seekerSpr.x, seekerSpr.y, 10);
              var peekX = Math.max(vroomyX + 145, 580);
              seekerSpr.setPosition(peekX, seekerHomeY - 12);
              scene.spawnStarburst(peekX, seekerHomeY - 12, 10);
            }

            if ((time - phaseEnteredAt) > 320 && wantsMove) {
              handleCaughtMoving();
              return;
            }

            if (time - phaseEnteredAt >= sk.redMs) {
              if (Audio) Audio.playGiggle();
              scene.spawnStarburst(vroomyX, ROAD_Y - 40, 8);
              enterGreenPhase();
              return;
            }
          }

          if (wantsMove && (phase === 'green' || phase === 'warn')) {
            var moveSpeed = 165;
            vroomyX = Math.min(GOAL_X, vroomyX + moveSpeed * dt);
            scene.vroomyContainer.setPosition(vroomyX, ROAD_Y + Math.sin(time * 0.03) * 3);
            scene.nitroFlameOuter.setVisible(true);
            scene.nitroFlameInner.setVisible(true);
            if (vroomyX >= GOAL_X) {
              scene.nitroFlameOuter.setVisible(false);
              scene.nitroFlameInner.setVisible(false);
              handleGoalReached();
            }
          } else {
            scene.vroomyContainer.setPosition(vroomyX, ROAD_Y);
            scene.nitroFlameOuter.setVisible(false);
            scene.nitroFlameInner.setVisible(false);
          }
        };

        scene.spookyCleanup = function () {
          scene.input.off('pointerdown', onDown);
          scene.input.off('pointerup', onUp);
          scene.input.off('pointerupoutside', onUp);
          scene.activeSpookyTick = null;
          scene.nitroFlameOuter.setVisible(false);
          scene.nitroFlameInner.setVisible(false);
        };

        enterGreenPhase();
      },

      // =========================================================================
      // MODE 19: DOKKAEBI MAGIC CLUB & BOO HOUSE (`dokkaebi_magic`)
      // Authentic Korean Hanok Room + 100% Dedicated Spooky Props + Real Treat->Club Achievement!
      // =========================================================================
      buildDokkaebiMagicMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(106, 468, 854, 468);

        var level = 1;
        // 100% Dedicated Korean Hanok Props from spooky_props_sheet!
        var HANOK_PROPS = [
          { sheet: 'spooky_props_sheet', frame: 0, label: '장독대' },
          { sheet: 'spooky_props_sheet', frame: 1, label: '보물 궤짝' },
          { sheet: 'spooky_props_sheet', frame: 2, label: '달빛 병풍' },
          { sheet: 'spooky_props_sheet', frame: 4, label: '전통 문갑' },
          { key: 'dokkaebi_egg_clean', label: '도깨비 알' }
        ];
        var GUESTS = [
          { key: 'dokkaebi_creep_clean', shyKey: 'dokkaebi_shy_clean', name: '청도깨비', voice: 'spooky_dokkaebi_boo', isEnder: false },
          { key: 'boo_ghost_creep_clean', shyKey: 'boo_ghost_shy_clean', name: '부끄유령', voice: 'spooky_boo', isEnder: false },
          { key: 'shadow_ender_clean', shyKey: 'shadow_ender_clean', name: '보라눈 그림자', voice: 'spooky_warp', isEnder: true },
          { key: 'dokkaebi_king_clean', shyKey: 'dokkaebi_shy_clean', name: '대왕 도깨비', voice: 'spooky_king', isEnder: false }
        ];

        // Spatial Hanok room placement coords (natural perspective on floorboards instead of flat line!)
        var ROOM_LAYOUTS = {
          3: [
            { x: 256, y: 348, size: 152 },
            { x: 480, y: 326, size: 146 },
            { x: 704, y: 348, size: 152 }
          ],
          4: [
            { x: 214, y: 356, size: 142 },
            { x: 392, y: 324, size: 136 },
            { x: 568, y: 324, size: 136 },
            { x: 746, y: 356, size: 142 }
          ],
          5: [
            { x: 186, y: 364, size: 132 },
            { x: 334, y: 326, size: 128 },
            { x: 480, y: 344, size: 134 },
            { x: 626, y: 326, size: 128 },
            { x: 774, y: 364, size: 132 }
          ]
        };

        function startBooHouseRound() {
          scene.modeContainer.removeAll(true);
          scene.foregroundFxContainer.removeAll(true);

          var spotCount = level === 1 ? 3 : (level === 2 ? 4 : 5);
          var guest = GUESTS[(level - 1) % GUESTS.length];
          var hiddenIdx = Phaser.Math.Between(0, spotCount - 1);
          var enderWarpsLeft = (guest.isEnder && level >= 3) ? 1 : 0;
          var phase = 'hide'; // 'hide' -> 'popping' -> 'feed' -> 'club' -> 'cleared'

          var lvBg = drawRoundedCard(scene, 480, 48, 224, 46, 22, 0x312e81, 0.92, 0xfbbf24, 3);
          var lvIcon = scene.add.image(404, 48, guest.key).setDisplaySize(36, 36);
          var lvTxt = scene.add.text(496, 48, 'Lv.' + level + ' 똑똑!', {
            fontFamily: FONT_STACK, fontSize: '20px', fontStyle: '900', color: '#FEF08A'
          }).setOrigin(0.5);
          scene.modeContainer.add([lvBg, lvIcon, lvTxt]);

          var layout = ROOM_LAYOUTS[spotCount] || ROOM_LAYOUTS[3];
          var spots = [];

          for (var i = 0; i < spotCount; i++) {
            (function (idx) {
              var pDef = HANOK_PROPS[idx % HANOK_PROPS.length];
              var pos = layout[idx];
              var wrap = scene.add.container(pos.x, pos.y);

              // Actual hidden Dokkaebi/Ghost peeking behind the prop! (Zero fake add.ellipse eyes!)
              var peekSpr = scene.add.image(0, -18, guest.key)
                .setDisplaySize(pos.size * 0.72, pos.size * 0.72)
                .setAlpha(0);
              var spr = pDef.key
                ? scene.add.image(0, 0, pDef.key).setDisplaySize(pos.size, pos.size)
                : scene.add.sprite(0, 0, pDef.sheet, pDef.frame).setDisplaySize(pos.size, pos.size);
              var hit = scene.add.circle(0, 0, 76, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
              wrap.add([peekSpr, spr, hit]);
              scene.modeContainer.add(wrap);

              spots.push({ wrap: wrap, spr: spr, peekSpr: peekSpr, x: pos.x, y: pos.y });

              hit.on('pointerdown', function (p, lx, ly, ev) {
                if (ev && ev.stopPropagation) ev.stopPropagation();
                if (phase !== 'hide') return;

                if (idx !== hiddenIdx) {
                  if (Audio) Audio.playPop();
                  scene.tweens.add({
                    targets: wrap,
                    angle: { from: -10, to: 10 },
                    duration: 85,
                    yoyo: true,
                    repeat: 1,
                    onComplete: function () { wrap.setAngle(0); }
                  });
                  var puff = scene.add.image(pos.x, pos.y - 46, 'dokkaebi_flame_clean').setDisplaySize(52, 52).setDepth(55);
                  scene.tweens.add({ targets: puff, y: pos.y - 102, alpha: 0, duration: 480, onComplete: function () { puff.destroy(); } });
                  return;
                }

                if (enderWarpsLeft > 0) {
                  enderWarpsLeft -= 1;
                  if (Audio) {
                    Audio.playEnderWarp();
                    Audio.speakByKey('spooky_warp');
                  }
                  scene.spawnStarburst(pos.x, pos.y, 12);
                  var oldIdx = hiddenIdx;
                  hiddenIdx = (hiddenIdx + Phaser.Math.Between(1, spotCount - 1)) % spotCount;
                  spots[oldIdx].peekSpr.setAlpha(0).setY(-18);
                  showBilingualToast('WHOOSH!', '슈웅! 다른 곳으로 숨어버렸어요!');
                  return;
                }

                phase = 'popping';
                if (Audio) Audio.playCreakDoor();
                scene.tweens.add({
                  targets: wrap,
                  scaleX: 1.18,
                  scaleY: 0.84,
                  duration: 220,
                  yoyo: true,
                  onComplete: function () {
                    if (Audio) {
                      Audio.playThunderBoo();
                      Audio.speakByKey(guest.voice);
                    }
                    scene.cameras.main.shake(200, 0.011);
                    scene.playGroundedCharacterBounce(scene.lupa);
                    scene.playGroundedCharacterBounce(scene.mossi);
                    showBilingualToast('BOO!!', '으아악! 까꿍! ' + guest.name + ' 등장!');
                    enterMagicFeedPhase(guest, pos.x, pos.y);
                  }
                });
              });
            })(i);
          }

          // Periodic suspenseful wobble & real character peek from behind the hiding prop!
          var clueTimer = scene.time.addEvent({
            delay: 1200,
            loop: true,
            callback: function () {
              if (phase !== 'hide' || !appState || appState.mode !== 'dokkaebi_magic') return;
              var sp = spots[hiddenIdx];
              if (!sp || !sp.wrap || !sp.wrap.active) return;
              if (Audio) Audio.playCreakDoor();
              scene.tweens.add({
                targets: sp.wrap,
                angle: { from: -8, to: 8 },
                duration: 85,
                yoyo: true,
                repeat: 2,
                onComplete: function () { if (sp.wrap && sp.wrap.active) sp.wrap.setAngle(0); }
              });
              scene.tweens.add({
                targets: sp.peekSpr,
                y: -66,
                alpha: 1,
                duration: 240,
                yoyo: true,
                hold: 260,
                ease: 'Back.easeOut'
              });
            }
          });

          function enterMagicFeedPhase(gObj, popX, popY) {
            phase = 'feed';
            if (clueTimer) clueTimer.remove(false);
            scene.modeContainer.removeAll(true);

            var requiredTreats = level === 1 ? 2 : 3;
            var treatsServed = 0;

            // Visual Progress Stars at Top (Zero-text clarity!)
            var meterBg = drawRoundedCard(scene, 480, 48, 260, 48, 22, 0x312e81, 0.94, 0x38bdf8, 3);
            var meterSlots = [];
            scene.modeContainer.add(meterBg);
            for (var ms = 0; ms < requiredTreats; ms++) {
              var mx = 480 - ((requiredTreats - 1) * 48) / 2 + ms * 48;
              var mIcon = scene.add.sprite(mx, 48, 'spooky_props_sheet', 15).setDisplaySize(34, 34).setAlpha(0.28);
              scene.modeContainer.add(mIcon);
              meterSlots.push(mIcon);
            }

            // Center Stage Dokkaebi / Ghost Guest
            var stageGuest = scene.add.image(popX, popY, gObj.key).setDisplaySize(202, 202).setScale(0.2);
            scene.modeContainer.add(stageGuest);
            scene.tweens.add({
              targets: stageGuest,
              x: 480,
              y: 238,
              scale: 1,
              duration: 420,
              ease: 'Back.easeOut'
            });

            // 4 Authentic Korean Folklore Treats (100% spooky_props_sheet + dokkaebi_flame_clean!)
            var TREAT_MENU = [
              { id: 'memilmuk', sheet: 'spooky_props_sheet', frame: 12, label: '메밀묵', msgKo: '냠냠! 도깨비가 제일 좋아하는 메밀묵!' },
              { id: 'chili', sheet: 'spooky_props_sheet', frame: 13, label: '매운고추', msgKo: '앗 매워! 화끈화끈 방방 점프! 꺄르르!' },
              { id: 'songpyeon', sheet: 'spooky_props_sheet', frame: 14, label: '꿀송편', msgKo: '달콤한 꿀송편 냠냠! 빙글빙글!' },
              { id: 'flame', key: 'dokkaebi_flame_clean', label: '도깨비불', msgKo: '후우~ 푸른 도깨비불 마법 춤! 히히!' }
            ];

            // Cute Thought Bubble showing which treat the Dokkaebi craves right now!
            var desiredIdx = Phaser.Math.Between(0, TREAT_MENU.length - 1);
            var bubbleWrap = scene.add.container(632, 166);
            var bubbleBg = drawRoundedCard(scene, 0, 0, 114, 104, 30, 0xffffff, 0.96, 0xfbbf24, 4);
            var bubbleIcon = TREAT_MENU[desiredIdx].key
              ? scene.add.image(0, 0, TREAT_MENU[desiredIdx].key).setDisplaySize(72, 72)
              : scene.add.sprite(0, 0, TREAT_MENU[desiredIdx].sheet, TREAT_MENU[desiredIdx].frame).setDisplaySize(74, 74);
            bubbleWrap.add([bubbleBg, bubbleIcon]);
            scene.modeContainer.add(bubbleWrap);
            scene.tweens.add({ targets: bubbleWrap, y: 156, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

            function pickNextDesire() {
              desiredIdx = (desiredIdx + Phaser.Math.Between(1, TREAT_MENU.length - 1)) % TREAT_MENU.length;
              var t = TREAT_MENU[desiredIdx];
              if (t.key) bubbleIcon.setTexture(t.key).setDisplaySize(72, 72);
              else bubbleIcon.setTexture(t.sheet, t.frame).setDisplaySize(74, 74);
              scene.tweens.add({ targets: bubbleWrap, scale: 1.18, duration: 180, yoyo: true, ease: 'Back.easeOut' });
            }

            var treatButtons = [];

            function serveTreatToGuest(tool, idx) {
              if (phase !== 'feed') return;
              var isDesired = (idx === desiredIdx);

              // Funny tactile guest reaction for every treat (No-Fail!)
              if (tool.id === 'chili') {
                if (Audio) { Audio.playPop(); Audio.speakBilingual('Spicy! Haha!', tool.msgKo); }
                stageGuest.setTint(0xfca5a5);
                scene.tweens.add({
                  targets: stageGuest,
                  y: 196,
                  duration: 140,
                  yoyo: true,
                  repeat: 2,
                  onComplete: function () { stageGuest.setY(238).clearTint(); }
                });
              } else if (tool.id === 'memilmuk') {
                if (Audio) { Audio.playGiggle(); Audio.speakBilingual('Yummy!', tool.msgKo); }
                scene.tweens.add({
                  targets: stageGuest,
                  scaleX: 1.28,
                  scaleY: 0.84,
                  duration: 210,
                  yoyo: true,
                  ease: 'Bounce.easeOut'
                });
              } else if (tool.id === 'songpyeon') {
                if (Audio) { Audio.playGiggle(); Audio.speakBilingual('Sweet!', tool.msgKo); }
                scene.tweens.add({
                  targets: stageGuest,
                  angle: 360,
                  duration: 480,
                  ease: 'Cubic.easeOut',
                  onComplete: function () { stageGuest.setAngle(0); }
                });
              } else {
                if (Audio) { Audio.playSpookyCreep(); Audio.speakBilingual('Blue Flame!', tool.msgKo); }
                scene.spawnStarburst(480, 238, 14);
                scene.tweens.add({ targets: stageGuest, y: 204, duration: 220, yoyo: true, ease: 'Sine.easeOut' });
              }

              showBilingualToast(isDesired ? 'YUMMY!!' : 'HAHAHA!', tool.msgKo);

              if (isDesired) {
                treatsServed += 1;
                if (meterSlots[treatsServed - 1]) {
                  meterSlots[treatsServed - 1].setAlpha(1);
                  scene.tweens.add({ targets: meterSlots[treatsServed - 1], scale: 1.35, duration: 180, yoyo: true });
                }
                scene.spawnStarburst(480, 238, 16);

                if (treatsServed >= requiredTreats) {
                  unlockGoldenClubClimax();
                } else {
                  pickNextDesire();
                }
              } else {
                // Gentle pulse on the thought bubble to guide 3-year-olds to the wanted treat!
                scene.tweens.add({ targets: bubbleWrap, scale: 1.25, duration: 180, yoyo: true });
              }
            }

            // 4 Interactive Treat Cards (Supports BOTH Tap & Drag-to-Dokkaebi with 135px Magnetic Snap!)
            TREAT_MENU.forEach(function (tool, ti) {
              var tx = 240 + ti * 160;
              var ty = 434;
              var cardWrap = scene.add.container(tx, ty);
              var bg = drawRoundedCard(scene, 0, 0, 134, 110, 24, 0x1e293b, 0.94, 0xa855f7, 3.5);
              var icon = tool.key
                ? scene.add.image(0, -10, tool.key).setDisplaySize(68, 68)
                : scene.add.sprite(0, -10, tool.sheet, tool.frame).setDisplaySize(70, 70);
              var lbl = scene.add.text(0, 38, tool.label, {
                fontFamily: FONT_STACK, fontSize: '14px', fontStyle: '900', color: '#FEF08A'
              }).setOrigin(0.5);
              var hit = scene.add.rectangle(0, 0, 134, 110, 0xffffff, 0.001).setInteractive({ useHandCursor: true, draggable: true });
              cardWrap.add([bg, icon, lbl, hit]);
              scene.modeContainer.add(cardWrap);
              treatButtons.push(cardWrap);

              var dragStartX = tx;
              var dragStartY = ty;
              var draggedDist = 0;

              hit.on('dragstart', function () {
                if (phase !== 'feed') return;
                draggedDist = 0;
                cardWrap.setDepth(85);
              });
              hit.on('drag', function (pointer, dragX, dragY) {
                if (phase !== 'feed') return;
                var nx = Phaser.Math.Clamp(pointer.x, 70, 890);
                var ny = Phaser.Math.Clamp(pointer.y, 80, 480);
                draggedDist += Phaser.Math.Distance.Between(cardWrap.x, cardWrap.y, nx, ny);
                cardWrap.setPosition(nx, ny);
              });
              hit.on('dragend', function () {
                if (phase !== 'feed') return;
                var distToGuest = Phaser.Math.Distance.Between(cardWrap.x, cardWrap.y, 480, 238);
                scene.tweens.add({
                  targets: cardWrap,
                  x: dragStartX,
                  y: dragStartY,
                  duration: 200,
                  ease: 'Back.easeOut',
                  onComplete: function () { cardWrap.setDepth(0); }
                });
                if (distToGuest <= 145 || draggedDist < 24) {
                  serveTreatToGuest(tool, ti);
                }
              });
            });

            function unlockGoldenClubClimax() {
              phase = 'club';
              bubbleWrap.setVisible(false);
              treatButtons.forEach(function (tb) {
                scene.tweens.add({ targets: tb, alpha: 0, y: 530, duration: 240, onComplete: function () { tb.destroy(); } });
              });

              // Giant Sparkling Golden Dokkaebi Magic Club ("금 나와라 뚝딱!")
              var clubWrap = scene.add.container(480, 430).setScale(0.1);
              var clubAura = scene.add.circle(0, 0, 84, 0xfacc15, 0.28);
              var clubBg = drawRoundedCard(scene, 0, 0, 268, 108, 30, 0xd97706, 0.96, 0xfef08a, 4.5);
              var clubIcon = scene.add.sprite(-72, 0, 'spooky_props_sheet', 6).setDisplaySize(86, 86);
              var clubTxt = scene.add.text(40, 0, '금 나와라\n뚝딱!', {
                fontFamily: FONT_STACK, fontSize: '21px', fontStyle: '900', color: '#FFFFFF', align: 'center'
              }).setOrigin(0.5);
              var clubHit = scene.add.rectangle(0, 0, 268, 108, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
              clubWrap.add([clubAura, clubBg, clubIcon, clubTxt, clubHit]);
              scene.modeContainer.add(clubWrap);

              scene.tweens.add({ targets: clubWrap, scale: 1, duration: 360, ease: 'Back.easeOut' });
              scene.tweens.add({ targets: clubIcon, angle: { from: -14, to: 14 }, duration: 280, yoyo: true, repeat: -1 });
              if (Audio) Audio.speakByKey('spooky_club');

              clubHit.on('pointerdown', function (p, lx, ly, ev) {
                if (ev && ev.stopPropagation) ev.stopPropagation();
                if (phase !== 'club') return;
                phase = 'cleared';

                if (Audio) {
                  Audio.playDokkaebiClub();
                  Audio.playFanfare();
                  Audio.speakByKey('spooky_treasure');
                }
                if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'mossi' }, { silent: true });
                scene.cameras.main.shake(180, 0.009);
                showBilingualToast('ABRACADABRA!', '금 나와라 뚝딱! 황금 엽전 보물 폭죽!');
                scene.spawnStarburst(480, 238, 24);
                scene.spawnConfettiShower();

                // Shower of authentic Golden Yeopjeon Coin Pouches + Dokkaebi Flames!
                for (var ti2 = 0; ti2 < 8; ti2++) {
                  var isFlame = ti2 % 3 === 0;
                  var drop = isFlame
                    ? scene.add.image(480, 238, 'dokkaebi_flame_clean').setDisplaySize(54, 54).setDepth(62)
                    : scene.add.sprite(480, 238, 'spooky_props_sheet', 15).setDisplaySize(60, 60).setDepth(62);
                  scene.foregroundFxContainer.add(drop);
                  var ang = -Math.PI * 0.88 + (Math.PI * 0.76 * ti2) / 7;
                  scene.tweens.add({
                    targets: drop,
                    x: 480 + Math.cos(ang) * 235,
                    y: 238 + Math.sin(ang) * 175,
                    angle: Phaser.Math.Between(-220, 220),
                    alpha: { from: 1, to: 0 },
                    duration: 980,
                    ease: 'Cubic.easeOut',
                    onComplete: function () { drop.destroy(); }
                  });
                }

                level += 1;
                scene.time.delayedCall(2100, function () {
                  if (appState && appState.mode === 'dokkaebi_magic') startBooHouseRound();
                });
              });
            }
          }

          if (Audio) {
            Audio.playSpookyCreep();
            Audio.speakBilingual('Knock knock!', '어디 숨었지? 흔들리는 곳을 똑똑 두드려봐!');
          }
        }

        startBooHouseRound();
      },

      // =========================================================================
      // MODE 1: VROOMY'S PLAYLEARNING TOWN HUB (`playworld_bg`)
      // =========================================================================
      buildTownHubMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(LUPA_HOME_POS.x, LUPA_HOME_POS.y, MOSSI_HOME_POS.x, MOSSI_HOME_POS.y);

        // Town Drive Mission Progress HUD (Clear Goal & Turbo Victory Lap!)
        var missionWrap = scene.add.container(480, 62);
        var missionBg = scene.add.rectangle(0, 0, 310, 46, 0x0f172a, 0.82).setStrokeStyle(3, 0xfbbf24, 1);
        var missionTxt = scene.add.text(0, 0, '미션: 도로 보물 모으기 (0 / 6)', {
          fontFamily: FONT_STACK,
          fontSize: '18px',
          fontStyle: 'bold',
          color: '#fef08a'
        }).setOrigin(0.5);
        missionWrap.add([missionBg, missionTxt]);
        scene.modeContainer.add(missionWrap);

        var lastCollected = -1;
        scene.time.addEvent({
          delay: 350,
          loop: true,
          callback: function () {
            if (!appState || appState.mode !== 'town_hub' || !scene.townCollectibles || !missionTxt || !missionTxt.active) return;
            var collected = 0;
            for (var c = 0; c < scene.townCollectibles.length; c++) {
              if (!scene.townCollectibles[c].active) collected += 1;
            }
            if (collected !== lastCollected) {
              lastCollected = collected;
              missionTxt.setText('미션: 도로 보물 모으기 (' + collected + ' / ' + scene.townCollectibles.length + ')');
              if (collected >= scene.townCollectibles.length && scene.townCollectibles.length > 0) {
                missionTxt.setText('터보 완주 성공! 새 보물 출발!');
                if (Audio) {
                  Audio.playBoosterZoom();
                  Audio.cheerPlayerWithReason('우와! 도로 보물을 모두 모았어요! 터보 출발!');
                }
                scene.spawnConfettiShower();
                scene.time.delayedCall(2200, function () {
                  if (appState && appState.mode === 'town_hub') {
                    scene.renderActiveMode('town_hub');
                  }
                });
              }
            }
          }
        });

        // Pure Town Drive mode — no accidental portal jumps to other modes!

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
          var isHigh = (pt.y < TRACK_CENTER_Y + 10);
          var itemY = isHigh ? (pt.y - 76) : (pt.y - 8);
          var holder = scene.add.container(pt.x, itemY);
          var shadow = scene.add.ellipse(0, isHigh ? 96 : 28, 40, 11, 0x0f172a, isHigh ? 0.14 : 0.2);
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
            y: itemY,
            needsJump: isHigh,
            wordEn: def.wordEn,
            wordKo: def.wordKo,
            frame: def.frame,
            voiceKey: def.voiceKey,
            container: holder,
            active: true
          });
        });

        // Rainbow Booster Jump Pads (Top & Bottom of Oval Track)
        scene.townRampPads = [];
        var rampAngles = [Math.PI * 0.5, -Math.PI * 0.5];
        rampAngles.forEach(function (rAngle) {
          var rPt = getTrackPoint(rAngle);
          var pad = scene.add.container(rPt.x, rPt.y + 4);
          var rampG = scene.add.graphics();
          rampG.fillStyle(0xfef08a, 0.92);
          rampG.fillRoundedRect(-44, -14, 88, 28, 12);
          rampG.lineStyle(3, 0xf97316, 1);
          rampG.strokeRoundedRect(-44, -14, 88, 28, 12);
          var stripes = [0xff4d5a, 0xfbbf24, 0x4cd964, 0x38bdf8];
          stripes.forEach(function (col, si) {
            rampG.fillStyle(col, 0.9);
            rampG.fillRoundedRect(-32 + si * 17, -9, 12, 18, 4);
          });
          var padHit = scene.add.circle(0, 0, 52, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          pad.add([rampG, padHit]);
          scene.modeContainer.add(pad);
          padHit.on('pointerdown', function (pointer, lx, ly, event) {
            if (event && event.stopPropagation) event.stopPropagation();
            scene.steerVroomyAlongTrackTo(rPt.x, rPt.y);
            scene.triggerRampStunt(rPt.x, rPt.y);
          });
          scene.townRampPads.push({ angle: rAngle, x: rPt.x, y: rPt.y, container: pad, cooldownUntil: 0 });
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
          scene.syncVroomyDecals(232);
        };
        scene.syncCarWashOverlays();

        // 3. Glossy Tactile Toy Dock Tray at Bottom (Sponge + Hose + 5 Solid Paint Balloons, Centered!)
        var dockTray = drawRoundedCard(scene, 480, 466, 720, 96, 44, 0xffffff, 0.94, 0xbae6fd, 3.5);
        scene.modeContainer.add(dockTray);

        var scrubStepAt = function (wx, wy) {
          if (Audio) Audio.playBubbleScrub();
          scene.spawnBubbleBurst(wx, wy, 4);
          if (Types) {
            var wasDirty = appState.carwash.mudLevel > 0;
            dispatchAction({ type: Types.ACTIONS.SCRUB_CAR_MUD, amount: 25 }, { silent: wasDirty && appState.carwash.mudLevel > 25 });
            if (wasDirty && appState.carwash.mudLevel === 0) {
              scene.playGroundedCharacterBounce(scene.lupa);
              if (Audio) Audio.speakBilingual('Bubble time!', '거품이 가득해요! 이제 물뿌리기로 헹궈볼까?');
            }
          }
          scene.syncVroomyVariantSprite(232);
          scene.syncCarWashOverlays();
          scene.playSquashStretch(scene.vroomy, 232, 232);
        };

        var rinseCarClean = function () {
          if (Audio && Audio.playWaterSpray) Audio.playWaterSpray();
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

          if (Types && appState && appState.carwash) {
            if (appState.carwash.mudLevel > 50) {
              // Step 1: Water washes away ONLY loose mud (down to 50%), stubborn mud remains!
              appState.carwash.mudLevel = 50;
              if (Audio) Audio.speakBilingual('', '진흙이 조금 지워졌어요! 이제 비누 거품을 칠해볼까?');
            } else if (appState.carwash.mudLevel > 0) {
              // Step 2: Water alone cannot remove remaining mud — must use soap bubbles!
              if (Audio) Audio.speakBilingual('', '어? 물만으로는 안 지워져요! 비누 거품 스펀지로 문질러볼까?');
            } else {
              // Step 3: After soap scrubbing (mudLevel === 0), water rinses foam completely clean -> Paint Ready!
              if (Types.ACTIONS.RINSE_CAR_FOAM) {
                dispatchAction({ type: Types.ACTIONS.RINSE_CAR_FOAM });
              }
              if (Audio) {
                Audio.playFanfare();
                Audio.speakBilingual('So clean!', '반짝반짝 깨끗해졌어요! 이제 예쁘게 색칠해볼까?', { priority: true });
              }
              scene.spawnConfettiShower();
            }
          }
          scene.syncVroomyVariantSprite(232);
          scene.syncCarWashOverlays();
          scene.spawnStarburst(carX, carY - 20, 8);
          scene.playSquashStretch(scene.vroomy, 232, 232);
        };

        var splashPaintBalloon = function (colorKey, fromX, fromY) {
          // Gate painting until Car Wash (Water -> Soap -> Rinse) is 100% finished!
          if (appState && appState.carwash && (appState.carwash.mudLevel > 0 || appState.carwash.foamLevel > 0)) {
            if (Audio) {
              Audio.playPop();
              var msg = appState.carwash.mudLevel > 0
                ? '먼저 비누 거품으로 진흙을 씻고 물로 헹궈볼까?'
                : '먼저 물뿌리기로 비누 거품을 깨끗이 헹궈볼까?';
              Audio.speakBilingual('', msg);
            }
            scene.playSquashStretch(scene.vroomy, 232, 232);
            return;
          }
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
            dispatchAction({ type: Types.ACTIONS.APPLY_CAR_PAINT, color: colorKey, replace: true });
            if (Types.ACTIONS.RINSE_CAR_FOAM && appState.carwash.foamLevel > 0) {
              appState.carwash.foamLevel = 0;
            }
          }
          scene.syncVroomyVariantSprite(232);
          scene.syncCarWashOverlays();
          scene.spawnShockwaveRing(carX, carY, pSpec.hex);
          scene.playGroundedCharacterBounce(scene.lupa);
          scene.playGroundedCharacterBounce(scene.mossi);
        };

        // Right-side [진흙탕 풍덩! 새로 세차하기] Reset Button
        var resetBtn = scene.add.container(868, 174).setDepth(60);
        var resetBg = drawRoundedCard(scene, 0, 0, 124, 72, 24, 0x78350f, 0.92, 0xfbbf24, 3.5);
        var resetIcon = scene.textures.exists('toys_sheet')
          ? scene.add.sprite(-30, 0, 'toys_sheet', 5).setDisplaySize(42, 42)
          : scene.add.circle(-30, 0, 16, 0x92400e, 1);
        var resetLbl = scene.add.text(18, 0, '진흙탕\n풍덩!', {
          fontFamily: FONT_STACK,
          fontSize: '15px',
          fontStyle: '900',
          color: '#FEF3C7',
          align: 'center'
        }).setOrigin(0.5);
        var resetHit = scene.add.rectangle(0, 0, 124, 72, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
        resetBtn.add([resetBg, resetIcon, resetLbl, resetHit]);
        scene.foregroundFxContainer.add(resetBtn);
        resetHit.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          scene.playSquashStretch(resetBtn, 124, 72);
          if (Audio) Audio.playBubbleScrub();
          if (Types && Types.ACTIONS.RESET_CARWASH) {
            dispatchAction({ type: Types.ACTIONS.RESET_CARWASH });
          }
          scene.syncVroomyVariantSprite(232);
          scene.syncCarWashOverlays();
          scene.playSquashStretch(scene.vroomy, 232, 232);
        });

        // Tool 1: Giant Soapy Sponge (Rub over Vroomy OR tap!)
        var spongeHome = { x: 180, y: 466 };
        var spongePod = scene.add.circle(spongeHome.x, spongeHome.y, 38, 0xfce7f3, 1).setStrokeStyle(3, 0xf472b6, 1);
        var spongeTool = scene.add.sprite(spongeHome.x, spongeHome.y, 'cars_sheet', 5).setDisplaySize(80, 80).setDepth(58);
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

        // Tool 2: Water Spray Hose Nozzle (Drag or Tap to Rinse Foam & Mud & Paint!)
        var hoseHome = { x: 280, y: 466 };
        var hosePod = scene.add.circle(hoseHome.x, hoseHome.y, 38, 0xe0f2fe, 1).setStrokeStyle(3, 0x0ea5e9, 1);
        var hoseTool = scene.textures.exists('toys_sheet')
          ? scene.add.sprite(hoseHome.x, hoseHome.y, 'toys_sheet', 1).setDisplaySize(78, 78).setDepth(58)
          : scene.add.circle(hoseHome.x, hoseHome.y, 32, 0x0ea5e9, 1).setDepth(58);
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
            scene.playSquashStretch(hoseTool, 78, 78);
            rinseCarClean();
          }
        });

        // Tools 3..7: 5 Solid-Color Glossy Paint Balloons (Red, Yellow, Blue, Green, Purple)
        var balloonDefs = [
          { color: 'red', toyFrame: 2, tintHex: null, x: 380, bg: 0xffe4e6, border: 0xf43f5e },
          { color: 'yellow', toyFrame: 3, tintHex: null, x: 480, bg: 0xfef9c3, border: 0xeab308 },
          { color: 'blue', toyFrame: 4, tintHex: null, x: 580, bg: 0xdbeafe, border: 0x3b82f6 },
          { color: 'green', toyFrame: 4, tintHex: 0x22c55e, x: 680, bg: 0xdcfce7, border: 0x22c55e },
          { color: 'purple', toyFrame: 4, tintHex: 0xa855f7, x: 780, bg: 0xf3e8ff, border: 0xa855f7 }
        ];
        balloonDefs.forEach(function (bd) {
          var pod = scene.add.circle(bd.x, 466, 37, bd.bg, 1).setStrokeStyle(3, bd.border, 1);
          var balloon = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(bd.x, 466, 'toys_sheet', bd.toyFrame).setDisplaySize(76, 76).setDepth(58)
            : scene.add.circle(bd.x, 466, 30, bd.border, 1).setDepth(58);
          if (bd.tintHex && balloon.setTint) {
            balloon.setTint(bd.tintHex);
          }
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
              scene.tweens.add({ targets: balloon, scale: 1, displayWidth: 76, displayHeight: 76, duration: 280, ease: 'Back.easeOut' });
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
                  balloon.setPosition(bd.x, 466).setDisplaySize(76, 76);
                }
              });
            }
          });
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

        scene.setCharacterAnchors(88, 392, 902, 392);
        scene.isFuelLaunching = false;

        var carX = 285;
        var carY = 342;
        scene.vroomyContainer.setPosition(carX, carY);
        scene.vroomyShadow.setPosition(0, 50).setSize(164, 30);

        // Smooth Curved Rubber Fuel Hose (`CubicBezier`) from Pump (left) to Vroomy
        var hoseGfx = scene.add.graphics();
        var drawCurvedHose = function (attachX, attachY, glow) {
          hoseGfx.clear();
          var curve = new Phaser.Curves.CubicBezier(
            new Phaser.Math.Vector2(148, 338),
            new Phaser.Math.Vector2(175, 420),
            new Phaser.Math.Vector2(215, 412),
            new Phaser.Math.Vector2(attachX, attachY)
          );
          hoseGfx.lineStyle(11, 0x1e293b, 0.95);
          curve.draw(hoseGfx, 28);
          hoseGfx.lineStyle(6, glow ? 0xfbbf24 : 0xef4444, 1);
          curve.draw(hoseGfx, 28);
        };
        drawCurvedHose(carX - 56, carY + 8, false);

        var pumpShadow = scene.add.ellipse(138, 392, 96, 22, 0x0f172a, 0.25);
        var pump = scene.add.sprite(138, 326, 'cars_sheet', 8).setDisplaySize(134, 134);
        scene.modeContainer.add([pumpShadow, hoseGfx, pump]);

        // Right Finish Line: HD Checkered Arch + Crown Gift Box (`toys_sheet` frame 14)
        var goalX = 825;
        var goalY = 338;
        var finishArch = scene.add.image(goalX, goalY - 12, 'finish_arch_clean').setDisplaySize(172, 158);
        if (!scene.fuelGiftLevel) scene.fuelGiftLevel = 1;
        var gLv = Math.min(scene.fuelGiftLevel, 7);
        var giftSize = 92 + (gLv - 1) * 28; // 92 -> 120 -> 148 -> 176 -> 204 -> 232 -> 260px HUGE GIFT BOX!
        var giftShadow = scene.add.ellipse(goalX, goalY + 42, Math.min(200, giftSize * 0.9), 24, 0x0f172a, 0.24);
        var giftBox = scene.textures.exists('toys_sheet')
          ? scene.add.sprite(goalX, goalY + 34 - giftSize * 0.34, 'toys_sheet', 14).setDisplaySize(giftSize, giftSize)
          : scene.add.rectangle(goalX, goalY + 2, giftSize * 0.8, giftSize * 0.8, 0xfbbf24, 1);
        var giftLvBadge = scene.add.text(goalX, Math.max(48, goalY - giftSize * 0.72), 'Lv.' + gLv + ' 선물상자', {
          fontFamily: FONT_STACK, fontSize: '15px', fontStyle: 'bold', color: '#fef08a', stroke: '#0f172a', strokeThickness: 4
        }).setOrigin(0.5);
        scene.tweens.add({
          targets: giftBox,
          y: giftBox.y - 8,
          scaleX: giftBox.scaleX * 1.05,
          scaleY: giftBox.scaleY * 0.95,
          duration: 620,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });
        scene.modeContainer.add([finishArch, giftShadow, giftBox, giftLvBadge]);

        // Hungry Vroomy Thought Bubble & Sweat Drop (visible when energy < 100%)
        var hungryBubble = scene.add.container(carX + 32, carY - 82).setDepth(48);
        var bubbleBg = scene.add.ellipse(0, 0, 74, 52, 0xffffff, 0.96).setStrokeStyle(3, 0xf59e0b, 1);
        var bubbleDot1 = scene.add.circle(-18, 28, 6, 0xffffff, 0.95).setStrokeStyle(2, 0xf59e0b, 1);
        var bubbleFruit = scene.add.sprite(0, -1, 'cars_sheet', 9).setDisplaySize(36, 36);
        hungryBubble.add([bubbleDot1, bubbleBg, bubbleFruit]);
        scene.carOverlayContainer.add(hungryBubble);
        scene.tweens.add({
          targets: hungryBubble,
          y: carY - 90,
          duration: 540,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });

        // Dynamic Signboard: [배고픈 부릉이에게 과일 N개를 주세요! -> 선물상자 출발!] + Progress Bar
        scene.fuelHudGroup = scene.add.container(0, 0);
        scene.cargoStackGroup = scene.add.container(carX, carY - 56).setDepth(44);
        scene.modeContainer.add(scene.fuelHudGroup);
        scene.carOverlayContainer.add(scene.cargoStackGroup);

        var fruitFrameMap = { apple: 9, banana: 10, strawberry: 11 };

        scene.refreshFuelVisualSlots = function () {
          scene.fuelHudGroup.removeAll(true);
          scene.cargoStackGroup.removeAll(true);

          var t = appState ? appState.fuelStation.targetNumber : 3;
          var c = appState ? appState.fuelStation.currentCount : 0;
          var pct = Math.min(100, Math.round((c / Math.max(1, t)) * 100));
          var added = (appState && appState.fuelStation.addedFruits) ? appState.fuelStation.addedFruits : [];

          hungryBubble.setVisible(c < t);

          var cardW = 480;
          var centerX = 510;
          var centerY = 122;
          var bgPill = drawRoundedCard(scene, centerX, centerY, cardW, 92, 30, 0xffffff, 0.96, 0xfbbf24, 4);
          scene.fuelHudGroup.add(bgPill);

          var titleTxt = scene.add.text(centerX, centerY - 26, '배고픈 부릉이에게 과일 ' + t + '개를 주세요! ➔ 선물상자 출발!', {
            fontFamily: FONT_STACK,
            fontSize: '15px',
            fontStyle: '900',
            color: '#9A3412'
          }).setOrigin(0.5);
          scene.fuelHudGroup.add(titleTxt);

          var startX = centerX - (t * 48) / 2 - 42;
          for (var i = 0; i < t; i++) {
            var sx = startX + i * 48;
            var filled = i < c;
            var slotBg = scene.add.circle(sx, centerY + 8, 19, filled ? 0xdcfce7 : 0xf1f5f9, 1)
              .setStrokeStyle(2.5, filled ? 0x22c55e : 0xcbd5e1, 1);
            scene.fuelHudGroup.add(slotBg);

            if (filled) {
              var fKey = added[i] || 'apple';
              var miniFruit = scene.add.sprite(sx, centerY + 8, 'cars_sheet', fruitFrameMap[fKey] || 9).setDisplaySize(32, 32);
              scene.fuelHudGroup.add(miniFruit);
            } else {
              var idxLbl = scene.add.text(sx, centerY + 8, String(i + 1), {
                fontFamily: FONT_STACK,
                fontSize: '15px',
                fontStyle: 'bold',
                color: '#94A3B8'
              }).setOrigin(0.5);
              scene.fuelHudGroup.add(idxLbl);
            }
          }

          // Energy Battery Progress Bar (0% -> 100% FULL!)
          var barX = centerX + 122;
          var barY = centerY + 8;
          var barTrack = scene.add.rectangle(barX, barY, 128, 22, 0xe2e8f0, 1).setStrokeStyle(2, 0x94a3b8, 1);
          var fillW = Math.max(4, Math.round(124 * (pct / 100)));
          var barFill = scene.add.rectangle(barX - 62 + fillW / 2, barY, fillW, 18, pct >= 100 ? 0x22c55e : 0xf59e0b, 1);
          var pctTxt = scene.add.text(barX, barY, pct >= 100 ? '100% FULL!' : (pct + '%'), {
            fontFamily: FONT_STACK,
            fontSize: '12px',
            fontStyle: '900',
            color: '#0F172A'
          }).setOrigin(0.5);
          scene.fuelHudGroup.add([barTrack, barFill, pctTxt]);

          // Render stacked fruit cargo badges right above Vroomy!
          var shownCount = Math.min(c, 5);
          var cargoStart = -((shownCount - 1) * 34) / 2;
          for (var k = 0; k < shownCount; k++) {
            var fk = added[k] || 'apple';
            var cargoSpr = scene.add.sprite(cargoStart + k * 34, 0, 'cars_sheet', fruitFrameMap[fk] || 9).setDisplaySize(40, 40);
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
        scene.fuelHintFrom = { x: 360, y: 468 };

        fruits.forEach(function (f, idx) {
          var fSprite = scene.add.sprite(f.x, f.y, 'cars_sheet', f.frame).setDisplaySize(82, 82).setDepth(55);
          scene.foregroundFxContainer.add(fSprite);
          if (idx === 0) scene.hintTarget = fSprite;

          fSprite.setInteractive({ draggable: true, useHandCursor: true });
          scene.input.setDraggable(fSprite);

          var feedFruitToVroomy = function () {
            if (scene.isFuelLaunching) return;
            if (Audio) Audio.playFuelGlug((appState ? appState.fuelStation.currentCount : 0) + 1);
            if (Types) {
              dispatchAction({ type: Types.ACTIONS.ADD_FUEL_ITEM, fruit: f.id });
            }
            drawCurvedHose(carX - 56, carY + 8, true);
            scene.time.delayedCall(220, function () {
              if (!scene.isFuelLaunching) drawCurvedHose(carX - 56, carY + 8, false);
            });
            scene.refreshFuelVisualSlots();
            scene.playSquashStretch(scene.vroomy, 176, 176);
            scene.playSquashStretch(pump, 134, 134);
            scene.spawnStarburst(carX, carY - 40, 6);

            if (appState.fuelStation.fuelMissionCleared) {
              scene.isFuelLaunching = true;
              if (Audio) {
                Audio.playBoosterZoom();
                Audio.cheerPlayerWithReason('과일 에너지 100% 풀충전! 선물상자로 출발!');
              }
              scene.nitroFlameOuter.setVisible(true).setPosition(-74, 18);
              scene.nitroFlameInner.setVisible(true).setPosition(-62, 18);
              hoseGfx.clear();

              scene.tweens.add({
                targets: [scene.vroomyContainer, scene.cargoStackGroup],
                x: goalX - 28,
                duration: 520,
                ease: 'Quad.easeIn',
                onComplete: function () {
                  if (!scene.vroomyContainer) return;
                  if (Audio) Audio.playFanfare();
                  scene.spawnConfettiShower();
                  var reachedMaxBox = (scene.fuelGiftLevel || 1) >= 7;
                  scene.fuelGiftLevel = reachedMaxBox ? 1 : (scene.fuelGiftLevel || 1) + 1;
                  var nextLv = scene.fuelGiftLevel;
                  var nextGiftSize = 92 + (nextLv - 1) * 28;
                  scene.tweens.killTweensOf(giftBox);

                  if (reachedMaxBox) {
                    // Lv.7 MEGA GIFT BOX EXPLOSION ("빵!!") before resetting to Lv.1!
                    if (Audio) {
                      if (Audio.playTowerCrash) Audio.playTowerCrash();
                      Audio.playFanfare();
                      Audio.cheerPlayerWithReason('우와! 초대형 7단계 선물상자가 팡! 터졌어요! 최고야!');
                    }
                    if (scene.cameras && scene.cameras.main) {
                      scene.cameras.main.shake(380, 0.018);
                    }
                    scene.spawnConfettiShower();
                    scene.spawnConfettiShower();
                    scene.spawnStarburst(goalX, goalY - 30, 22);
                    // Burst 8 flying prizes out of the giant Lv.7 box!
                    var prizeFrames = [7, 9, 10, 11, 15, 7, 9, 15];
                    prizeFrames.forEach(function (pf, pIdx) {
                      var ang = -Math.PI * 0.9 + (pIdx / (prizeFrames.length - 1)) * Math.PI * 0.8;
                      var pr = scene.add.sprite(goalX, goalY - 30, 'cars_sheet', pf).setDisplaySize(64, 64).setDepth(78);
                      scene.tweens.add({
                        targets: pr,
                        x: goalX + Math.cos(ang) * Phaser.Math.Between(120, 230),
                        y: goalY - 30 + Math.sin(ang) * Phaser.Math.Between(120, 210),
                        angle: Phaser.Math.Between(-240, 240),
                        alpha: 0,
                        duration: 900,
                        ease: 'Cubic.easeOut',
                        onComplete: function () { pr.destroy(); }
                      });
                    });
                    // Pop box open, then reset cleanly to Lv.1!
                    scene.tweens.add({
                      targets: giftBox,
                      scaleX: giftBox.scaleX * 1.45,
                      scaleY: giftBox.scaleY * 1.45,
                      alpha: 0,
                      duration: 320,
                      ease: 'Back.easeIn',
                      onComplete: function () {
                        if (!giftBox || !giftBox.active) return;
                        giftBox.setAlpha(1).setDisplaySize(nextGiftSize, nextGiftSize);
                        giftBox.setY(goalY + 34 - nextGiftSize * 0.34);
                        if (giftShadow && giftShadow.active) giftShadow.setSize(Math.min(200, nextGiftSize * 0.9), 24);
                        if (giftLvBadge && giftLvBadge.active) {
                          giftLvBadge.setText('Lv.1 선물상자');
                          giftLvBadge.setY(Math.max(48, goalY - nextGiftSize * 0.72));
                        }
                      }
                    });
                  } else {
                    giftBox.setDisplaySize(nextGiftSize, nextGiftSize);
                    giftBox.setY(goalY + 34 - nextGiftSize * 0.34);
                    if (giftShadow && giftShadow.active) {
                      giftShadow.setSize(Math.min(200, nextGiftSize * 0.9), 24);
                    }
                    if (giftLvBadge && giftLvBadge.active) {
                      giftLvBadge.setText('Lv.' + nextLv + ' 선물상자');
                      giftLvBadge.setY(Math.max(48, goalY - nextGiftSize * 0.72));
                    }
                    scene.spawnStarburst(goalX, goalY - 24, 14);
                    scene.playSquashStretch(giftBox, nextGiftSize, nextGiftSize);
                  }
                  var rewardTrophy = scene.add.sprite(goalX, goalY - 20, 'cars_sheet', 7).setDisplaySize(66, 66).setDepth(75);
                  scene.tweens.add({
                    targets: rewardTrophy,
                    y: goalY - 125,
                    scale: 1.35,
                    alpha: 0,
                    duration: 780,
                    ease: 'Cubic.easeOut',
                    onComplete: function () { rewardTrophy.destroy(); }
                  });

                  scene.time.delayedCall(620, function () {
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
                        scene.isFuelLaunching = false;
                        if (Types && appState.mode === 'math_fuel') {
                          dispatchAction({ type: Types.ACTIONS.NEXT_FUEL_MISSION });
                          drawCurvedHose(carX - 56, carY + 8, false);
                          scene.refreshFuelVisualSlots();
                        }
                      }
                    });
                  });
                }
              });
            }
          };

          fSprite.on('pointerdown', function () {
            if (scene.isFuelLaunching) return;
            scene.playSquashStretch(fSprite, 82, 82);
          });

          fSprite.on('pointerup', function () {
            if (scene.isFuelLaunching) return;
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
            if (scene.isFuelLaunching) return;
            fSprite.setPosition(dragX, dragY);
          });

          fSprite.on('dragend', function () {
            if (scene.isFuelLaunching) {
              fSprite.setPosition(f.x, f.y).setDisplaySize(82, 82);
              return;
            }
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

        scene.setCharacterAnchors(66, 174, 210, 174);

        scene.vroomyContainer.setPosition(155, 172);
        scene.vroomyShadow.setPosition(0, 36).setSize(118, 22);

        // Subtle sparkling white water ripples aligned over the real illustrated canyon river (x: 430..530, y: 385..495)
        for (var wi = 0; wi < 5; wi++) {
          var wave = scene.add.ellipse(442 + (wi % 3) * 34, 398 + wi * 22, 34, 7, 0xffffff, 0.68);
          scene.modeContainer.add(wave);
          scene.tweens.add({
            targets: wave,
            x: wave.x + 14,
            alpha: 0.18,
            duration: 920 + wi * 120,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });
        }

        var shapeFrameMap = { circle: 12, triangle: 13, square: 14, star: 15 };
        var spanXs = [342, 480, 618];
        var spanY = 196;

        var slots = appState ? appState.shapeBridge.slots : [];
        scene.bridgeSlotVisuals = [];
        scene.bridgeHintTo = null;
        scene.bridgeHintFrom = null;

        slots.forEach(function (slot, idx) {
          var sx = spanXs[idx] || 342;
          var slotHolder = scene.add.container(sx, spanY);

          // Unfilled: Bright Pulsing Neon Shape Guide; Filled: Real 3D Bridge Girder Deck
          var socketRim = drawRoundedCard(
            scene, 0, 0, 134, 66, 16,
            0xfffbeb, slot.filled ? 0 : 0.85,
            0x38bdf8, slot.filled ? 0 : 4
          );
          if (!slot.filled) {
            scene.tweens.add({
              targets: socketRim,
              alpha: { from: 0.55, to: 1 },
              scale: { from: 0.96, to: 1.04 },
              duration: 580,
              yoyo: true,
              repeat: -1
            });
            if (!scene.bridgeHintTo) {
              scene.bridgeHintTo = { x: sx, y: spanY, expectedShape: slot.expectedShape };
            }
          }

          var girderDeck = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(0, 2, 'toys_sheet', 10).setDisplaySize(148, 92).setVisible(Boolean(slot.filled))
            : scene.add.rectangle(0, 0, 136, 56, 0x475569, 1).setVisible(Boolean(slot.filled));

          var shapeBadge = scene.add.sprite(0, -2, 'cars_sheet', shapeFrameMap[slot.expectedShape] || 12)
            .setDisplaySize(slot.filled ? 46 : 58, slot.filled ? 46 : 58)
            .setAlpha(slot.filled ? 0.96 : 0.78);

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

        // Right Cliff Target: OVER-THE-TOP Escalating Tower Progression (1 -> 3 -> 6 -> 10 -> 15 -> 21 -> 28 -> 36 -> 45 BLOCKS!!)
        if (!scene.bridgeTowerLevel) scene.bridgeTowerLevel = 1;
        var curLv = scene.bridgeTowerLevel;
        var TIER_NAMES = [
          'Lv.1 미니 타워',
          'Lv.2 쑥쑥 타워',
          'Lv.3 빅 타워',
          'Lv.4 자이언트 타워',
          'Lv.5 메가 타워',
          'Lv.6 기가 타워',
          'Lv.7 슈퍼 타워',
          'Lv.8 하늘 타워',
          'Lv.9 우주 타워'
        ];
        var rows = Math.min(curLv, 9); // 1 row=1, 2=3, 3=6, 4=10, 5=15, 6=21, 7=28, 8=36, 9=45 blocks!
        var blockStep = rows <= 4 ? 40 : (rows <= 6 ? 32 : (rows <= 7 ? 27 : 23));
        var blockDrawSize = rows <= 4 ? 50 : (rows <= 6 ? 40 : (rows <= 7 ? 34 : 29));
        var baseY = 194;
        var centerX = 786;
        var generatedBlocks = [];
        for (var r = 0; r < rows; r++) {
          var countInRow = rows - r;
          var rowY = baseY - r * Math.round(blockStep * 0.88);
          var startX = centerX - ((countInRow - 1) * blockStep) / 2;
          for (var c = 0; c < countInRow; c++) {
            generatedBlocks.push({ x: startX + c * blockStep, y: rowY });
          }
        }
        var totalBlockCount = generatedBlocks.length;
        var topY = Math.max(14, baseY - rows * Math.round(blockStep * 0.88) - 8);
        var preset = {
          label: (TIER_NAMES[rows - 1] || '초대형 타워') + ' (' + totalBlockCount + '블록)',
          trophyY: topY,
          blocks: generatedBlocks,
          blockSize: blockDrawSize
        };

        var lvBg = scene.add.rectangle(480, 56, 390, 40, 0x0f172a, 0.86).setStrokeStyle(3, 0xfbbf24, 1);
        var lvTxt = scene.add.text(480, 56, preset.label, {
          fontFamily: FONT_STACK, fontSize: '17px', fontStyle: 'bold', color: '#fef08a'
        }).setOrigin(0.5);
        scene.modeContainer.add([lvBg, lvTxt]);

        scene.towerBlocks = [];
        var monsterFrames = [6, 7, 8, 9, 6, 7, 8, 9, 6, 8];
        var towerPositions = preset.blocks;
        towerPositions.forEach(function (tp, bIdx) {
          var blk = scene.textures.exists('toys_sheet')
            ? scene.add.sprite(tp.x, tp.y, 'toys_sheet', monsterFrames[bIdx % monsterFrames.length]).setDisplaySize(preset.blockSize || 50, preset.blockSize || 50)
            : scene.add.rectangle(tp.x, tp.y, 40, 40, 0xf43f5e, 1);
          scene.modeContainer.add(blk);
          scene.towerBlocks.push(blk);

          scene.tweens.add({
            targets: blk,
            angle: { from: -2.2, to: 2.2 },
            duration: 580 + bIdx * 45,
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
              scene.playSquashStretch(blk, 50, 50);
            }
          });
        });

        var trophy = scene.add.sprite(786, preset.trophyY, 'cars_sheet', 7).setDisplaySize(curLv >= 5 ? 58 : 48, curLv >= 5 ? 58 : 48);
        scene.modeContainer.add(trophy);
        scene.towerBlocks.push(trophy);
        scene.tweens.add({
          targets: trophy,
          y: preset.trophyY - 6,
          duration: 520,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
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

        var refreshBridgeHint = function () {
          scene.bridgeHintTo = null;
          scene.bridgeHintFrom = null;
          for (var vi = 0; vi < scene.bridgeSlotVisuals.length; vi++) {
            var v = scene.bridgeSlotVisuals[vi];
            if (!v.slotData.filled) {
              scene.bridgeHintTo = { x: v.x, y: v.y, expectedShape: v.slotData.expectedShape };
              break;
            }
          }
          if (scene.bridgeHintTo && scene.bridgeTrayPieces) {
            for (var pi = 0; pi < scene.bridgeTrayPieces.length; pi++) {
              var p = scene.bridgeTrayPieces[pi];
              if (p.shapeKey === scene.bridgeHintTo.expectedShape && p.container.visible) {
                scene.bridgeHintFrom = { x: p.startX, y: p.startY };
                break;
              }
            }
          }
        };
        scene.bridgeTrayPieces = [];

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
          scene.bridgeTrayPieces.push({ shapeKey: shapeKey, container: pieceContainer, startX: startX, startY: startY });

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
                  x: targetVis.slotData.x,
                  y: targetVis.slotData.y,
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
              refreshBridgeHint();

              if (appState && appState.shapeBridge.bridgeComplete) {
                scene.hideFingerHint();
                if (Audio) Audio.cheerPlayerWithReason('우와! 튼튼한 다리 완성! 모시랑 부릉이가 타워를 무너뜨려요!');
                scene.time.delayedCall(280, function () {
                  scene.executeTowerSmash();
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

        refreshBridgeHint();
      },

      executeTowerSmash: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();
        if (scene.isSmashingTower) return;
        scene.isSmashingTower = true;

        if (Types) dispatchAction({ type: Types.ACTIONS.SMASH_BLOCK_TOWER });
        if (Audio) Audio.playVroom();

        // Mossi hops onto Vroomy to charge across the bridge together!
        scene.mossiContainer.setVisible(false);
        scene.passengerSprite.setTexture('mossi_clean').setVisible(true).setPosition(-10, -28);
        scene.nitroFlameOuter.setVisible(true).setPosition(-68, 16);
        scene.nitroFlameInner.setVisible(true).setPosition(-56, 16);

        scene.tweens.add({
          targets: scene.vroomyContainer,
          x: 785,
          y: 172,
          duration: 460,
          ease: 'Quad.easeIn',
          onComplete: function () {
            if (Audio) {
              Audio.playTowerCrash();
              Audio.playFanfare();
            }
            scene.cameras.main.shake(260, 0.015);
            scene.spawnConfettiShower();
            scene.spawnStarburst(786, 120, 14);

            scene.towerBlocks.forEach(function (blk) {
              scene.tweens.killTweensOf(blk);
              scene.tweens.add({
                targets: blk,
                x: blk.x + Phaser.Math.Between(-220, 220),
                y: blk.y - Phaser.Math.Between(120, 260),
                angle: Phaser.Math.Between(-360, 360),
                alpha: 0,
                duration: 680,
                ease: 'Cubic.easeOut'
              });
            });

            scene.time.delayedCall(1200, function () {
              scene.isSmashingTower = false;
              if (Types && appState.mode === 'math_bridge') {
                scene.bridgeTowerLevel = (scene.bridgeTowerLevel || 1) >= 9 ? 1 : (scene.bridgeTowerLevel || 1) + 1;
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
      // =========================================================================
      // MODE 5: 100% NURSERY-RHYME XYLOPHONE CONCERT STAGE (`bg_phonics`)
      // 3 Famous Children's Songs + Auto-Play + Guided Star & Hand Cursor!
      // =========================================================================
      stopXyloAutoPlay: function () {
        if (this.xyloAutoPlayTimer) {
          this.xyloAutoPlayTimer.remove(false);
          this.xyloAutoPlayTimer = null;
        }
        this.isXyloAutoPlaying = false;
      },

      buildXylophoneMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.stopXyloAutoPlay();
        scene.setCharacterAnchors(88, 350, 872, 350);

        var songs = (Types && Types.RHYTHM_SONGS) ? Types.RHYTHM_SONGS : [
          { id: 'twinkle_star', titleKo: '⭐ 작은 별', titleEn: 'Twinkle Star', notes: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0] },
          { id: 'airplane', titleKo: '✈️ 비행기', titleEn: 'Airplane', notes: [2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4] },
          { id: 'butterfly', titleKo: '🦋 나비야', titleEn: 'Butterfly', notes: [4, 2, 2, 3, 1, 1, 0, 1, 2, 3, 4, 4, 4] }
        ];
        var getActiveSong = function () {
          var sid = (appState && appState.xylophone) ? appState.xylophone.activeSongId : 'twinkle_star';
          for (var i = 0; i < songs.length; i++) {
            if (songs[i].id === sid) return songs[i];
          }
          return songs[0];
        };

        var soundMode = (appState && appState.xylophone && appState.xylophone.soundMode) ? appState.xylophone.soundMode : 'xylophone';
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

        // 1. Top Concert Stage Board (3 Song Tabs + Auto-Play Button + Colored Solfege Sheet Bubbles)
        var stageCardBg = drawRoundedCard(scene, 480, 172, 690, 174, 32, 0xffffff, 0.96, 0x38bdf8, 4);
        scene.modeContainer.add(stageCardBg);

        scene.songTabNodes = [];
        songs.forEach(function (song, sIdx) {
          var tx = 235 + sIdx * 145;
          var ty = 118;
          var isSel = getActiveSong().id === song.id;
          var tabBg = drawRoundedCard(scene, tx, ty, 132, 40, 20, isSel ? 0xfef08a : 0xf1f5f9, 1, isSel ? 0xf59e0b : 0xcbd5e1, 3);
          var tabTxt = scene.add.text(tx, ty, song.titleKo, {
            fontFamily: FONT_STACK,
            fontSize: '15px',
            fontStyle: '900',
            color: '#0F172A'
          }).setOrigin(0.5);
          var tabHit = scene.add.rectangle(tx, ty, 132, 40, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          scene.modeContainer.add([tabBg, tabTxt, tabHit]);
          scene.songTabNodes.push({ id: song.id, bg: tabBg });

          tabHit.on('pointerdown', function (pointer, lx, ly, event) {
            if (event && event.stopPropagation) event.stopPropagation();
            scene.stopXyloAutoPlay();
            if (Audio) Audio.playPop();
            if (Types && Types.ACTIONS.SELECT_RHYTHM_SONG) {
              dispatchAction({ type: Types.ACTIONS.SELECT_RHYTHM_SONG, songId: song.id }, { silent: true });
            } else if (appState && appState.xylophone) {
              appState.xylophone.activeSongId = song.id;
              appState.xylophone.songProgress = 0;
            }
            scene.renderActiveMode('art_xylophone');
          });
        });

        // [🎵 자동 연주 듣기] Button
        var autoBtnX = 708;
        var autoBtnY = 118;
        var autoBg = drawRoundedCard(scene, autoBtnX, autoBtnY, 176, 40, 20, 0x38bdf8, 1, 0x0284c7, 3);
        var autoTxt = scene.add.text(autoBtnX, autoBtnY, '🎵 자동 연주 듣기', {
          fontFamily: FONT_STACK,
          fontSize: '14px',
          fontStyle: '900',
          color: '#FFFFFF'
        }).setOrigin(0.5);
        var autoHit = scene.add.rectangle(autoBtnX, autoBtnY, 176, 40, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
        scene.modeContainer.add([autoBg, autoTxt, autoHit]);

        autoHit.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          if (scene.isXyloAutoPlaying) {
            scene.stopXyloAutoPlay();
            return;
          }
          var song = getActiveSong();
          if (appState && appState.xylophone) appState.xylophone.songProgress = 0;
          scene.refreshSongSheetBubbles();
          scene.isXyloAutoPlaying = true;
          var stepIdx = 0;
          scene.xyloAutoPlayTimer = scene.time.addEvent({
            delay: 460,
            repeat: song.notes.length - 1,
            callback: function () {
              if (!scene.isXyloAutoPlaying || !appState || appState.mode !== 'art_xylophone') return;
              scene.triggerXylophoneKey(song.notes[stepIdx], true);
              stepIdx += 1;
              if (stepIdx >= song.notes.length) {
                scene.isXyloAutoPlaying = false;
              }
            }
          });
        });

        // Solfege Score Bubbles Container
        scene.songSheetContainer = scene.add.container(0, 0);
        scene.modeContainer.add(scene.songSheetContainer);

        scene.refreshSongSheetBubbles = function () {
          scene.songSheetContainer.removeAll(true);
          var song = getActiveSong();
          var progress = (appState && appState.xylophone) ? (appState.xylophone.songProgress || 0) : 0;
          var count = song.notes.length;
          var spacing = Math.min(44, 620 / Math.max(1, count));
          var startBX = 480 - ((count - 1) * spacing) / 2;

          for (var i = 0; i < count; i++) {
            var nIdx = song.notes[i];
            var nDef = noteDefs[nIdx] || noteDefs[0];
            var bx = startBX + i * spacing;
            var by = 196;
            var isDone = i < progress;
            var isCur = i === progress;
            var bubble = scene.add.circle(bx, by, isCur ? 19 : 16, nDef.hex, isDone ? 1 : (isCur ? 0.95 : 0.36))
              .setStrokeStyle(isCur ? 3.5 : 2, isCur ? 0xfacc15 : 0xffffff, 1);
            var lbl = scene.add.text(bx, by, nDef.ko, {
              fontFamily: FONT_STACK,
              fontSize: isCur ? '16px' : '13px',
              fontStyle: '900',
              color: '#FFFFFF'
            }).setOrigin(0.5).setAlpha(isDone || isCur ? 1 : 0.8);
            scene.songSheetContainer.add([bubble, lbl]);
          }
        };
        scene.refreshSongSheetBubbles();

        // 2. Three Toy Sound-Mode Selector Bubbles (Xylophone / Car Horn / Rubber Duck Animal)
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

        // 3. 8-Note Glossy 3D Rainbow Road Keys Across the Wooden Stage Deck (`y = 446`)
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
            ko: nd.ko,
            label: noteLbl,
            hit: hit,
            hex: nd.hex
          });

          hit.on('pointerdown', function (pointer, lx, ly, event) {
            if (event && event.stopPropagation) event.stopPropagation();
            scene.stopXyloAutoPlay();
            scene.triggerXylophoneKey(idx, false);
          });
        });

        // Place Vroomy right on the Rainbow Xylophone Road ready to hop & play!
        scene.vroomyContainer.setVisible(true).setPosition(startX, 368);
        scene.vroomyShadow.setPosition(0, 34).setSize(102, 20);

        // Glowing Guided Melody Star above the next expected song key!
        var initSong = getActiveSong();
        var initProgress = (appState && appState.xylophone) ? (appState.xylophone.songProgress || 0) : 0;
        var nextKeyIdx = initSong.notes[initProgress % initSong.notes.length];
        var firstMelodyKey = scene.xyloKeys[nextKeyIdx] || scene.xyloKeys[0];
        scene.melodyGuideStar = scene.add.sprite(firstMelodyKey.x, 376, 'cars_sheet', 15).setDisplaySize(44, 44).setDepth(48);
        scene.foregroundFxContainer.add(scene.melodyGuideStar);
        scene.tweens.add({
          targets: scene.melodyGuideStar,
          y: 364,
          duration: 460,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });

        scene.xyloHintPos = { x: firstMelodyKey.x, y: firstMelodyKey.y };
        scene.hintTarget = firstMelodyKey.hit;
      },

      checkXylophoneGlissando: function (px, py) {
        if (!this.xyloKeys || py < 350 || py > 520) return;
        for (var i = 0; i < this.xyloKeys.length; i++) {
          var k = this.xyloKeys[i];
          if (Math.abs(px - k.x) <= 42) {
            if (this.lastGlissandoIdx !== k.index) {
              this.lastGlissandoIdx = k.index;
              this.stopXyloAutoPlay();
              this.triggerXylophoneKey(k.index, false);
            }
            break;
          }
        }
      },

      triggerXylophoneKey: function (noteIdx, fromAutoPlay) {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();
        if (!scene.xyloKeys || scene.xyloKeys.length === 0) return;

        var idx = ((noteIdx % 8) + 8) % 8;
        var keyObj = scene.xyloKeys[idx];
        var curSoundMode = (appState && appState.xylophone && appState.xylophone.soundMode) ? appState.xylophone.soundMode : 'xylophone';

        if (Audio) {
          Audio.playXylophoneNote(idx, curSoundMode);
        }

        if (Types) {
          dispatchAction({ type: Types.ACTIONS.PLAY_XYLOPHONE_NOTE, noteIndex: idx }, { silent: true });
        }

        var songDone = Boolean(appState && appState.xylophone && appState.xylophone.lastSongCompleted);
        if (songDone) {
          if (Audio) Audio.playFanfare();
          scene.spawnConfettiShower();
          showBilingualToast('SONG COMPLETE!', appState.lastEvent.messageKo);
        } else {
          showBilingualToast(keyObj.ko + '!', keyObj.ko + '!');
        }

        // Pop crisp solfege label above the key
        var popNote = scene.add.text(keyObj.x, keyObj.y - 42, keyObj.ko + '!', {
          fontFamily: FONT_STACK,
          fontSize: '28px',
          fontStyle: '900',
          color: '#FFFFFF',
          stroke: '#0F172A',
          strokeThickness: 5
        }).setOrigin(0.5).setDepth(75);
        scene.tweens.add({
          targets: popNote,
          y: keyObj.y - 96,
          alpha: 0,
          duration: 520,
          ease: 'Cubic.easeOut',
          onComplete: function () { popNote.destroy(); }
        });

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

        scene.spawnShockwaveRing(keyObj.x, keyObj.y - 20, keyObj.hex);
        scene.spawnStarburst(keyObj.x, keyObj.y - 36, 5);
        scene.playGroundedCharacterBounce(idx % 2 === 0 ? scene.lupa : scene.mossi);

        if (scene.refreshSongSheetBubbles) {
          scene.refreshSongSheetBubbles();
        }

        var songs = (Types && Types.RHYTHM_SONGS) ? Types.RHYTHM_SONGS : [{ id: 'twinkle_star', notes: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0] }];
        var activeSid = (appState && appState.xylophone) ? appState.xylophone.activeSongId : 'twinkle_star';
        var curSong = songs[0];
        for (var si = 0; si < songs.length; si++) {
          if (songs[si].id === activeSid) { curSong = songs[si]; break; }
        }
        var nextProgress = (appState && appState.xylophone) ? (appState.xylophone.songProgress || 0) : 0;
        var nextNoteIdx = curSong.notes[nextProgress % curSong.notes.length];
        if (scene.melodyGuideStar && scene.xyloKeys[nextNoteIdx]) {
          scene.xyloHintPos = { x: scene.xyloKeys[nextNoteIdx].x, y: scene.xyloKeys[nextNoteIdx].y };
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

    var menuToggle = document.getElementById('mobile-menu-toggle');
    var menuToggleLabel = document.getElementById('mobile-menu-toggle-label');
    var appShell = document.getElementById('app-shell');
    var mobileMenuQuery = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(max-width: 1180px)')
      : null;
    var wasMobileLayout = !!(mobileMenuQuery && mobileMenuQuery.matches);

    function setMobileMenuExpanded(expanded) {
      if (!appShell || !menuToggle) return;
      appShell.classList.toggle('mobile-menu-collapsed', !expanded);
      menuToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', expanded ? '놀이 메뉴 접기' : '놀이 메뉴 펼치기');
      if (menuToggleLabel) menuToggleLabel.textContent = expanded ? '메뉴 접기' : '메뉴 펼치기';
    }

    if (menuToggle && appShell) {
      if (wasMobileLayout) setMobileMenuExpanded(false);
      menuToggle.addEventListener('click', function () {
        setMobileMenuExpanded(appShell.classList.contains('mobile-menu-collapsed'));
        if (typeof window !== 'undefined' && window.__GAME_PHASER_INSTANCE__) {
          window.requestAnimationFrame(function () {
            var game = window.__GAME_PHASER_INSTANCE__;
            if (game && game.scale) game.scale.refresh();
          });
        }
      });
      if (mobileMenuQuery) {
        var handleMenuViewportChange = function (event) {
          if (!event.matches) {
            setMobileMenuExpanded(true);
          } else if (!wasMobileLayout) {
            setMobileMenuExpanded(false);
          }
          wasMobileLayout = event.matches;
        };
        if (mobileMenuQuery.addEventListener) {
          mobileMenuQuery.addEventListener('change', handleMenuViewportChange);
        } else if (mobileMenuQuery.addListener) {
          mobileMenuQuery.addListener(handleMenuViewportChange);
        }
      }
    }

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

    // Star Reward Pill — pops a surprise sticker right onto the screen & sandbox!
    var starPill = document.getElementById('star-pill-btn');
    if (starPill) {
      starPill.addEventListener('pointerdown', function () {
        applyDomJellyBounce(starPill);
        if (Audio) Audio.playFanfare();
        if (Types) {
          dispatchAction({ type: Types.ACTIONS.OPEN_GIFT_STICKER });
          var unlockedId = appState && appState.lastEvent && appState.lastEvent.extra && appState.lastEvent.extra.stickerId;
          var foundMeta = STICKER_META[Math.floor(Math.random() * STICKER_META.length)];
          if (unlockedId) {
            for (var m = 0; m < STICKER_META.length; m++) {
              if (STICKER_META[m].id === unlockedId) { foundMeta = STICKER_META[m]; break; }
            }
          }
          if (foundMeta) {
            spawnStickerInSandboxAndWorld(foundMeta);
          }
        }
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

    initToddlerDeviceShield();
  }

  // =========================================================================
  // IPAD / TABLET TODDLER SAFE-LOCK SHIELD
  // 1. Screen Wake Lock API (auto-request & visibility re-acquire)
  // 2. Fullscreen Lock Toggle (Standard + WebKit Safari iPad API)
  // 3. Edge Back/Forward Swipe, Pinch-Zoom, Pull-to-Refresh & Callout Guards
  // =========================================================================
  function initToddlerDeviceShield() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (window.__GAME_DEVICE_SHIELD_READY__) return;
    window.__GAME_DEVICE_SHIELD_READY__ = true;

    var Audio = getAudio();
    var wakeLockSentinel = null;
    var wakeLockChip = document.getElementById('wakelock-status-chip');
    var wakeLockLabel = document.getElementById('wakelock-label');
    var reportStatusEl = document.getElementById('report-protection-status');
    var fsBtn = document.getElementById('fullscreen-toggle-btn');
    var fsBtnLabel = document.getElementById('fullscreen-btn-label');
    var fsEnterSvg = document.getElementById('fs-enter-svg');
    var fsExitSvg = document.getElementById('fs-exit-svg');
    var reportFsBtn = document.getElementById('report-fullscreen-btn');

    function isStandaloneApp() {
      var mq = window.matchMedia ? window.matchMedia('(display-mode: standalone), (display-mode: fullscreen)') : null;
      return Boolean((mq && mq.matches) || (window.navigator && window.navigator.standalone === true));
    }

    function getFullscreenElement() {
      return document.fullscreenElement || document.webkitFullscreenElement || null;
    }

    function syncProtectionUi() {
      var locked = Boolean(wakeLockSentinel && !wakeLockSentinel.released);
      var standalone = isStandaloneApp();
      var inFs = Boolean(getFullscreenElement()) || standalone;

      if (wakeLockChip && wakeLockLabel) {
        if (locked) {
          wakeLockChip.classList.add('active');
          wakeLockLabel.textContent = '화면 꺼짐 방지 ON';
        } else {
          wakeLockChip.classList.remove('active');
          wakeLockLabel.textContent = '터치 시 꺼짐 방지 ON';
        }
      }

      if (fsBtn) {
        fsBtn.classList.toggle('active', inFs);
        if (standalone) {
          if (fsBtnLabel) fsBtnLabel.textContent = '앱 전체화면';
        } else {
          if (fsBtnLabel) fsBtnLabel.textContent = inFs ? '전체화면 중' : '전체화면';
        }
      }
      if (fsEnterSvg && fsExitSvg) {
        fsEnterSvg.classList.toggle('hidden-svg', inFs);
        fsExitSvg.classList.toggle('hidden-svg', !inFs);
      }
      if (reportFsBtn) {
        if (standalone) {
          reportFsBtn.textContent = '홈화면 전용앱 실행 중';
        } else {
          reportFsBtn.textContent = inFs ? '전체화면 해제' : '전체화면 모드 켜기';
        }
      }
      if (reportStatusEl) {
        var parts = [];
        parts.push(locked ? '화면 꺼짐 방지(Wake Lock): 활성' : '화면 꺼짐 방지: 대기(터치 시 활성)');
        parts.push(inFs ? '전체화면: 활성' : '스와이프·줌 이탈 차단: 활성');
        reportStatusEl.textContent = parts.join(' · ');
      }
    }

    function requestScreenWakeLock() {
      if (typeof navigator === 'undefined' || !navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') {
        syncProtectionUi();
        return;
      }
      if (document.visibilityState && document.visibilityState !== 'visible') {
        return;
      }
      if (wakeLockSentinel && !wakeLockSentinel.released) {
        syncProtectionUi();
        return;
      }
      try {
        var p = navigator.wakeLock.request('screen');
        if (p && typeof p.then === 'function') {
          p.then(function (sentinel) {
            wakeLockSentinel = sentinel;
            if (sentinel && typeof sentinel.addEventListener === 'function') {
              sentinel.addEventListener('release', function () {
                syncProtectionUi();
              });
            }
            syncProtectionUi();
          }).catch(function () {
            syncProtectionUi();
          });
        }
      } catch (err) {
        syncProtectionUi();
      }
    }

    function toggleAppFullscreen() {
      if (isStandaloneApp()) {
        showBilingualToast('FULLSCREEN APP!', '이미 홈 화면 전체화면 앱으로 안전하게 실행 중이에요!');
        return;
      }
      var rootEl = document.documentElement || document.body;
      var currentFs = getFullscreenElement();
      if (!currentFs) {
        var req = rootEl && (rootEl.requestFullscreen || rootEl.webkitRequestFullscreen);
        if (typeof req === 'function') {
          try {
            var res = req.call(rootEl, { navigationUI: 'hide' });
            if (res && typeof res.then === 'function') {
              res.then(function () {
                if (window.screen && window.screen.orientation && typeof window.screen.orientation.lock === 'function') {
                  window.screen.orientation.lock('landscape').catch(function () {});
                }
                syncProtectionUi();
              }).catch(function () {
                showBilingualToast('ADD TO HOME SCREEN', '아이패드 Safari는 공유 버튼 ➔ [홈 화면에 추가]로 완전 전체화면을 켤 수 있어요!');
              });
            }
          } catch (e) {
            showBilingualToast('ADD TO HOME SCREEN', '아이패드 Safari는 공유 버튼 ➔ [홈 화면에 추가]로 완전 전체화면을 켤 수 있어요!');
          }
        } else {
          showBilingualToast('ADD TO HOME SCREEN', '아이패드 Safari 공유 버튼 ➔ [홈 화면에 추가]로 주소창 없는 앱으로 실행하세요!');
        }
      } else {
        var exitFn = document.exitFullscreen || document.webkitExitFullscreen;
        if (typeof exitFn === 'function') {
          try {
            var exRes = exitFn.call(document);
            if (exRes && typeof exRes.catch === 'function') exRes.catch(function () {});
          } catch (e) {}
        }
      }
    }

    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        applyDomJellyBounce(fsBtn);
        if (Audio) Audio.playPop();
        requestScreenWakeLock();
        toggleAppFullscreen();
      });
    }
    if (reportFsBtn) {
      reportFsBtn.addEventListener('click', function () {
        applyDomJellyBounce(reportFsBtn);
        if (Audio) Audio.playPop();
        requestScreenWakeLock();
        toggleAppFullscreen();
      });
    }

    document.addEventListener('fullscreenchange', syncProtectionUi);
    document.addEventListener('webkitfullscreenchange', syncProtectionUi);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        requestScreenWakeLock();
      }
      syncProtectionUi();
    });

    // Re-acquire Wake Lock automatically on any toddler touch or click
    document.addEventListener('pointerdown', function () {
      requestScreenWakeLock();
    }, { passive: true });

    // Helper: allow native scrolling/editing ONLY inside parent/sticker modal scrollable areas or text input
    function isScrollableOrEditableTarget(target) {
      if (!target || typeof target.closest !== 'function') return false;
      if (target.closest('.sticker-sandbox-stage')) return false;
      return Boolean(
        target.closest('#player-name-input, .sticker-grid, .toy-modal-card, .parent-report-card, .toddler-mode-dock, .main-menu-overlay')
      );
    }

    // 1) Block iOS/iPadOS Safari left/right edge history swipe & multi-finger pinch zoom
    document.addEventListener('touchstart', function (e) {
      requestScreenWakeLock();
      if (!e.touches) return;
      if (e.touches.length > 1) {
        // Block 2+ finger browser pinch-zoom while letting Phaser handle canvas touches
        if (!isScrollableOrEditableTarget(e.target)) {
          e.preventDefault();
        }
        return;
      }
      var touch = e.touches[0];
      var vw = window.innerWidth || 1024;
      // Block Safari edge-swipe back/forward navigation near the left/right 26px bezel
      if (touch && (touch.clientX <= 26 || touch.clientX >= vw - 26)) {
        if (!isScrollableOrEditableTarget(e.target)) {
          e.preventDefault();
        }
      }
    }, { passive: false });

    // 2) Block pull-to-refresh & rubber-band page bounce outside modal scroll containers
    document.addEventListener('touchmove', function (e) {
      if (!isScrollableOrEditableTarget(e.target)) {
        e.preventDefault();
      }
    }, { passive: false });

    // 3) Block iOS Safari WebKit gesture pinch-zoom & double-tap zoom & long-press context menu
    var blockGesture = function (e) {
      e.preventDefault();
    };
    document.addEventListener('gesturestart', blockGesture, { passive: false });
    document.addEventListener('gesturechange', blockGesture, { passive: false });
    document.addEventListener('gestureend', blockGesture, { passive: false });
    document.addEventListener('contextmenu', function (e) {
      if (!e.target || e.target.id !== 'player-name-input') {
        e.preventDefault();
      }
    });

    // 4) History Back-Button Trap: absorb accidental browser back swipe without leaving the game
    if (window.history && typeof window.history.pushState === 'function' && window.location && window.location.protocol !== 'file:') {
      try {
        window.history.pushState({ gameSafeGuard: true }, '', window.location.href);
        window.addEventListener('popstate', function () {
          try {
            window.history.pushState({ gameSafeGuard: true }, '', window.location.href);
          } catch (err) {}
        });
      } catch (err) {}
    }

    requestScreenWakeLock();
    syncProtectionUi();
  }

  function bindMainMenuFlow() {
    var menuOverlay = document.getElementById('main-menu-overlay');
    var homeBtn = document.getElementById('ingame-home-btn');
    var menuCards = document.querySelectorAll('.menu-game-card');
    var menuStickerBtn = document.getElementById('menu-sticker-btn');
    var menuSoundBtn = document.getElementById('menu-sound-btn');
    var menuFsBtn = document.getElementById('menu-fs-btn');
    var menuParentBtn = document.getElementById('menu-parent-btn');
    var logoImg = document.getElementById('main-menu-logo-img');
    var titleEl = document.getElementById('main-menu-title-text');
    var subtitleEl = document.getElementById('main-menu-subtitle-text');
    var pagesViewport = document.getElementById('world-pages-viewport');
    var pageTriggers = document.querySelectorAll('[data-target-page]');
    var Audio = getAudio();
    var Types = getTypes();
    var currentWorldPage = 0; // 0 = Playground (16), 1 = Spooky Dokkaebi World

    function setWorldPage(pageIdx, playSfx) {
      var clamped = pageIdx === 1 ? 1 : 0;
      currentWorldPage = clamped;
      if (menuOverlay) {
        menuOverlay.setAttribute('data-world-page', String(clamped));
        menuOverlay.classList.toggle('world-spooky-active', clamped === 1);
      }
      var bundle = typeof window !== 'undefined' ? window.SnowmanAssetBundle : null;
      if (logoImg) {
        if (clamped === 1 && bundle && bundle.PNG_TEXTURES && bundle.PNG_TEXTURES.dokkaebi_creep_clean) {
          logoImg.src = bundle.PNG_TEXTURES.dokkaebi_creep_clean.dataUri;
        } else if (clamped === 0 && bundle && bundle.PNG_TEXTURES && bundle.PNG_TEXTURES.lupa_clean) {
          logoImg.src = bundle.PNG_TEXTURES.lupa_clean.dataUri;
        } else {
          logoImg.src = clamped === 1 ? 'assets/dokkaebi_creep_clean.png' : 'assets/lupa_clean.png';
        }
      }
      if (titleEl) {
        titleEl.textContent = clamped === 1 ? '으스스 도깨비·꼬마유령 월드' : '부릉이 & 루파·모시 놀이터';
      }
      if (subtitleEl) {
        subtitleEl.textContent = clamped === 1
          ? '🌙 2페이지 으스스 월드 · 왼쪽 버튼으로 ☀️ 놀이터로 돌아가요!'
          : '☀️ 1페이지 놀이터 · 오른쪽 🌙 으스스 도깨비 월드로 넘겨보세요!';
      }
      var tabBtns = document.querySelectorAll('.world-tab-btn, .page-dot-pill');
      for (var t = 0; t < tabBtns.length; t++) {
        var tp = parseInt(tabBtns[t].getAttribute('data-target-page') || '0', 10);
        var isActive = tp === clamped;
        tabBtns[t].classList.toggle('active', isActive);
        if (tabBtns[t].getAttribute('role') === 'tab') {
          tabBtns[t].setAttribute('aria-selected', isActive ? 'true' : 'false');
        }
      }
      if (playSfx && Audio) {
        if (clamped === 1 && Audio.playSpookyCreep) Audio.playSpookyCreep();
        else Audio.playPop();
      }
    }

    for (var pt = 0; pt < pageTriggers.length; pt++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var targetP = parseInt(btn.getAttribute('data-target-page') || '0', 10);
          setWorldPage(targetP, true);
        });
      })(pageTriggers[pt]);
    }

    // Touch swipe left/right on the 2-Page World Carousel
    if (pagesViewport) {
      var swipeStartX = 0;
      var swipeStartY = 0;
      var trackingSwipe = false;
      pagesViewport.addEventListener('touchstart', function (e) {
        if (!e.touches || e.touches.length !== 1) return;
        swipeStartX = e.touches[0].clientX;
        swipeStartY = e.touches[0].clientY;
        trackingSwipe = true;
      }, { passive: true });
      pagesViewport.addEventListener('touchend', function (e) {
        if (!trackingSwipe || !e.changedTouches || !e.changedTouches.length) return;
        trackingSwipe = false;
        var dx = e.changedTouches[0].clientX - swipeStartX;
        var dy = e.changedTouches[0].clientY - swipeStartY;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0 && currentWorldPage === 0) setWorldPage(1, true);
          else if (dx > 0 && currentWorldPage === 1) setWorldPage(0, true);
        }
      }, { passive: true });
    }

    function getCompletedCount() {
      if (typeof window === 'undefined' || !window.localStorage) return 0;
      try {
        var raw = window.localStorage.getItem('game_completed_modes_v1');
        var arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.length : 0;
      } catch (e) {
        return 0;
      }
    }

    function syncMenuCounts() {
      var stVal = document.getElementById('sticker-count-val');
      var mSt = document.getElementById('menu-sticker-count');
      if (stVal && mSt) mSt.textContent = stVal.textContent;
      var curStars = (appState && typeof appState.stars === 'number') ? appState.stars : 0;
      var mStar = document.getElementById('menu-star-count');
      if (mStar) mStar.textContent = String(curStars);

      var clearedCount = getCompletedCount();
      for (var i = 0; i < menuCards.length; i++) {
        var card = menuCards[i];
        var reqClears = parseInt(card.getAttribute('data-req-clears') || '0', 10);
        var isLocked = clearedCount < reqClears;
        card.classList.toggle('locked', isLocked);
        var badge = card.querySelector('.lock-badge');
        if (isLocked) {
          if (!badge) {
            badge = document.createElement('span');
            badge.className = 'lock-badge';
            card.appendChild(badge);
          }
          badge.textContent = '🔒 ' + clearedCount + '/' + reqClears;
        } else if (badge) {
          badge.remove();
        }
      }
    }

    function openMainMenu(preferredPage) {
      if (typeof preferredPage === 'number') {
        setWorldPage(preferredPage, false);
      } else if (appState && appState.mode) {
        setWorldPage(isSpookyWorldMode(appState.mode) ? 1 : 0, false);
      } else {
        setWorldPage(currentWorldPage, false);
      }
      if (menuOverlay) menuOverlay.classList.remove('hidden');
      if (homeBtn) homeBtn.classList.add('hidden');
      if (Audio && Audio.stopBgm) Audio.stopBgm();
      if (activeScene && activeScene.stopXyloAutoPlay) activeScene.stopXyloAutoPlay();
      if (activeScene && activeScene.scene && activeScene.scene.isActive()) {
        activeScene.scene.pause();
      }
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try { window.speechSynthesis.cancel(); } catch (e) {}
      }
      syncMenuCounts();
    }

    function enterGameMode(modeId) {
      currentWorldPage = isSpookyWorldMode(modeId) ? 1 : 0;
      if (menuOverlay) menuOverlay.classList.add('hidden');
      if (homeBtn) homeBtn.classList.remove('hidden');
      if (activeScene && activeScene.scene && activeScene.scene.isPaused()) {
        activeScene.scene.resume();
      }
      if (Audio) {
        Audio.playPop();
        Audio.startHappyBgm(modeId);
      }
      if (Types) {
        dispatchAction({ type: Types.ACTIONS.SWITCH_MODE, mode: modeId }, { silent: true });
      }
      if (activeScene && activeScene.renderActiveMode) {
        activeScene.renderActiveMode(modeId);
      }
      if (typeof window !== 'undefined') {
        window.setTimeout(function () {
          try { window.dispatchEvent(new Event('resize')); } catch (e) {}
        }, 60);
      }
    }
    if (typeof window !== 'undefined') {
      window._enterGameMode = enterGameMode;
      window._openMainMenuPage = openMainMenu;
      window._setWorldPage = setWorldPage;
    }

    for (var i = 0; i < menuCards.length; i++) {
      (function (card) {
        card.addEventListener('click', function () {
          if (card.getAttribute('data-open-sticker-book') === 'true') {
            var origSt = document.getElementById('open-sticker-btn');
            if (origSt) origSt.click();
            return;
          }
          var m = card.getAttribute('data-mode');
          if (m) enterGameMode(m);
        });
      })(menuCards[i]);
    }

    if (homeBtn) {
      homeBtn.addEventListener('click', function () {
        if (Audio) Audio.playPop();
        openMainMenu();
      });
    }

    if (menuStickerBtn) {
      menuStickerBtn.addEventListener('click', function () {
        var orig = document.getElementById('open-sticker-btn');
        if (orig) orig.click();
      });
    }

    if (menuSoundBtn) {
      menuSoundBtn.addEventListener('click', function () {
        var orig = document.getElementById('sound-toggle-btn');
        if (orig) orig.click();
        var offSvg = document.getElementById('sound-off-svg');
        var isMuted = offSvg && !offSvg.classList.contains('hidden-svg');
        menuSoundBtn.textContent = isMuted ? '🔇 음소거' : '🔊 소리';
      });
    }

    if (menuFsBtn) {
      menuFsBtn.addEventListener('click', function () {
        var orig = document.getElementById('fullscreen-toggle-btn');
        if (orig) orig.click();
      });
    }

    if (menuParentBtn) {
      var holdTimer = null;
      var startHold = function (e) {
        e.preventDefault();
        menuParentBtn.textContent = '🔒 누르는 중...';
        holdTimer = window.setTimeout(function () {
          menuParentBtn.textContent = '🔒 학부모 (3초)';
          if (Types) {
            dispatchAction({ type: Types.ACTIONS.HOLD_PARENTAL_GATE, holdMs: 3000 });
          }
          var modal = document.getElementById('parental-report-modal');
          if (modal) modal.classList.remove('hidden');
        }, 3000);
      };
      var cancelHold = function () {
        if (holdTimer) {
          window.clearTimeout(holdTimer);
          holdTimer = null;
        }
        menuParentBtn.textContent = '🔒 학부모 (3초)';
      };
      menuParentBtn.addEventListener('pointerdown', startHold);
      menuParentBtn.addEventListener('pointerup', cancelHold);
      menuParentBtn.addEventListener('pointerleave', cancelHold);
      menuParentBtn.addEventListener('pointercancel', cancelHold);
    }

    openMainMenu();
  }

  function initApp() {
    var Engine = getEngine();
    if (Engine && !appState) {
      appState = Engine.createInitialState();
    }
    bindDomEvents();
    bindMainMenuFlow();
    syncHudFromState();

    if (typeof window !== 'undefined' && typeof Phaser !== 'undefined') {
      var scenes = createPhaserScenes();
      var mobileWideQuery = window.matchMedia
        ? window.matchMedia('(max-width: 1180px) and (orientation: landscape) and (max-height: 600px)')
        : null;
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
      var game = new Phaser.Game(config);
      window.__GAME_PHASER_INSTANCE__ = game;

      var refreshResponsiveScale = function () {
        if (!game.scale) return;
        if (game.scale.scaleMode !== Phaser.Scale.FIT) {
          game.scale.scaleMode = Phaser.Scale.FIT;
        }
        game.scale.refresh();
      };

      window.addEventListener('resize', refreshResponsiveScale);
    }
    restoreStickerBookPersistence();
    syncHudFromState();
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
