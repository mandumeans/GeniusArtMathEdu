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
    dokkaebi_magic: 'bg_dokkaebi_house',
    spooky_door_watch: 'bg_spooky_attic',
    spooky_cobweb_forest: 'bg_spooky_forest',
    spooky_skeleton_crypt: 'bg_spooky_crypt',
    dokkaebi_impostor_mirror: 'bg_dokkaebi_house',
    dokkaebi_flame_escape: 'bg_spooky_forest',
    dokkaebi_club_rhythm: 'bg_dokkaebi_yard'
  };

  var SPOOKY_WORLD_MODES = [
    'spooky_flashlight',
    'dokkaebi_redlight',
    'dokkaebi_magic',
    'spooky_door_watch',
    'spooky_cobweb_forest',
    'spooky_skeleton_crypt',
    'dokkaebi_impostor_mirror',
    'dokkaebi_flame_escape',
    'dokkaebi_club_rhythm'
  ];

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
    { id: 'sticker_vroomy_red', nameKo: '빨간 부릉이', nameEn: 'Red Vroomy', frameIdx: 0, voiceKey: 'red_car', category: 'playground' },
    { id: 'sticker_fire_truck', nameKo: '용감한 소방차', nameEn: 'Fire Truck', frameIdx: 1, voiceKey: 'fire_truck', category: 'playground' },
    { id: 'sticker_police_car', nameKo: '폴리 경찰차', nameEn: 'Police Car', frameIdx: 2, voiceKey: 'police_car', category: 'playground' },
    { id: 'sticker_dump_truck', nameKo: '힘센 덤프트럭', nameEn: 'Dump Truck', frameIdx: 3, voiceKey: 'dump_truck', category: 'playground' },
    { id: 'sticker_rainbow_racer', nameKo: '무지개 레이서', nameEn: 'Rainbow Racer', frameIdx: 4, voiceKey: 'rainbow_car', category: 'playground' },
    { id: 'sticker_lupa_bubble', nameKo: '핑크 루파', nameEn: 'Artist Lupa', singleKey: 'lupa_clean', voiceKey: 'friend_lupa', category: 'playground' },
    { id: 'sticker_mossi_smash', nameKo: '강아지 모시', nameEn: 'Hero Mossi', singleKey: 'mossi_clean', voiceKey: 'friend_mossi', category: 'playground' },
    { id: 'sticker_bubble_sponge', nameKo: '보글 스펀지', nameEn: 'Bubble Sponge', frameIdx: 5, voiceKey: 'color_blue', category: 'playground' },
    { id: 'sticker_paint_palette', nameKo: '무지개 팔레트', nameEn: 'Magic Palette', frameIdx: 6, voiceKey: 'color_rainbow', category: 'playground' },
    { id: 'sticker_golden_trophy', nameKo: '별 트로피', nameEn: 'Star Trophy', frameIdx: 7, voiceKey: 'shape_star', category: 'playground' },
    { id: 'sticker_fruit_fuel_pump', nameKo: '과일 주유기', nameEn: 'Fruit Pump', frameIdx: 8, voiceKey: 'count_5', category: 'playground' },
    { id: 'sticker_happy_apple', nameKo: '방긋 사과', nameEn: 'Happy Apple', frameIdx: 9, voiceKey: 'count_1', category: 'playground' },
    { id: 'sticker_sunny_banana', nameKo: '달콤 바나나', nameEn: 'Sunny Banana', frameIdx: 10, voiceKey: 'count_2', category: 'playground' },
    { id: 'sticker_sweet_strawberry', nameKo: '새콤 딸기', nameEn: 'Strawberry', frameIdx: 11, voiceKey: 'count_3', category: 'playground' },
    { id: 'sticker_circle_wheel', nameKo: '동그라미 바퀴', nameEn: 'Rainbow Wheel', frameIdx: 12, voiceKey: 'shape_circle', category: 'playground' },
    { id: 'sticker_star_booster', nameKo: '별빛 부스터', nameEn: 'Star Booster', frameIdx: 15, voiceKey: 'shape_star', category: 'playground' },
    { id: 'sticker_dokkaebi_creep', nameKo: '장난 청도깨비', nameEn: 'Sneaky Dokkaebi', singleKey: 'dokkaebi_creep_clean', voiceKey: 'spooky_dokkaebi_boo', category: 'spooky' },
    { id: 'sticker_dokkaebi_shy', nameKo: '앗 들켰다 도깨비', nameEn: 'Shy Dokkaebi', singleKey: 'dokkaebi_shy_clean', voiceKey: 'spooky_caught', category: 'spooky' },
    { id: 'sticker_dokkaebi_king', nameKo: '대왕 적도깨비', nameEn: 'Dokkaebi King', singleKey: 'dokkaebi_king_clean', voiceKey: 'spooky_king', category: 'spooky' },
    { id: 'sticker_shadow_ender', nameKo: '보라눈 그림자', nameEn: 'Purple Shadow', singleKey: 'shadow_ender_clean', voiceKey: 'spooky_warp', category: 'spooky' },
    { id: 'sticker_boo_ghost', nameKo: '부끄 꼬마유령', nameEn: 'Shy Boo Ghost', singleKey: 'boo_ghost_creep_clean', voiceKey: 'spooky_boo', category: 'spooky' },
    { id: 'sticker_boo_ghost_shy', nameKo: '앗 들켰다 유령', nameEn: 'Blushing Boo', singleKey: 'boo_ghost_shy_clean', voiceKey: 'spooky_caught', category: 'spooky' },
    { id: 'sticker_dokkaebi_flame', nameKo: '푸른 도깨비불', nameEn: 'Spirit Flame', singleKey: 'dokkaebi_flame_clean', voiceKey: 'spooky_flame', category: 'spooky' },
    { id: 'sticker_dokkaebi_egg', nameKo: '미스터리 도깨비 알', nameEn: 'Mystery Egg', singleKey: 'dokkaebi_egg_clean', voiceKey: 'spooky_egg', category: 'spooky' },
    { id: 'sticker_spooky_spider', nameKo: '보라 왕거미', nameEn: 'Fuzzy Spider', spookyNightFrame: 0, voiceKey: 'spooky_spider', category: 'spooky' },
    { id: 'sticker_spooky_bat', nameKo: '밤하늘 박쥐', nameEn: 'Midnight Bat', spookyNightFrame: 1, voiceKey: 'spooky_bat', category: 'spooky' },
    { id: 'sticker_spooky_pumpkin', nameKo: '호박 유령', nameEn: 'Pumpkin Ghost', spookyNightFrame: 2, voiceKey: 'spooky_pumpkin', category: 'spooky' },
    { id: 'sticker_spooky_skeleton', nameKo: '달그락 해골', nameEn: 'Rattle Skeleton', spookyNightFrame: 3, voiceKey: 'spooky_skeleton', category: 'spooky' },
    { id: 'sticker_spooky_mummy', nameKo: '붕대 미라', nameEn: 'Bandage Mummy', spookyNightFrame: 4, voiceKey: 'spooky_mummy', category: 'spooky' },
    { id: 'sticker_spooky_skeleton_king', nameKo: '해골 대왕님', nameEn: 'Skeleton King', spookyNightFrame: 5, voiceKey: 'spooky_skeleton_king', category: 'spooky' },
    { id: 'sticker_magic_mirror', nameKo: '달빛 요술거울', nameEn: 'Magic Mirror', dokkaebiMoreFrame: 0, voiceKey: 'spooky_caught', category: 'spooky' },
    { id: 'sticker_red_trick_flame', nameKo: '붉은 장난불', nameEn: 'Trick Flame', dokkaebiMoreFrame: 6, voiceKey: 'spooky_flame', category: 'spooky' },
    { id: 'sticker_golden_club', nameKo: '황금 도깨비 방망이', nameEn: 'Golden Club', dokkaebiMoreFrame: 11, voiceKey: 'spooky_king', category: 'spooky' }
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
  var croppedSpookyNightDataUris = {};
  var croppedDokkaebiMoreDataUris = {};
  var croppedTownPropsDataUris = {};
  var activeStickerCategory = 'spooky';
  var activeStickerBgKey = 'bg_dokkaebi_yard';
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

  function syncReturnTownButton() {
    if (typeof document === 'undefined') return;
    var retBtn = document.getElementById('ingame-return-town-btn');
    if (!retBtn) return;
    var menuOverlay = document.getElementById('main-menu-overlay');
    var menuVisible = Boolean(menuOverlay && !menuOverlay.classList.contains('hidden'));
    var shouldShow = Boolean(
      !menuVisible &&
      appState &&
      appState.townWorld &&
      appState.townWorld.returnMode === 'town_hub' &&
      appState.mode !== 'town_hub'
    );
    retBtn.classList.toggle('hidden', !shouldShow);
  }

  function syncHudFromState() {
    if (typeof document === 'undefined' || !appState) return;
    syncReturnTownButton();
    var starCountEl = document.getElementById('star-count-val');
    if (starCountEl) starCountEl.textContent = String(appState.stars);

    var focusEl = document.getElementById('focus-gauge-val');
    if (focusEl) focusEl.textContent = String(appState.focusGauge || 100) + '%';

    var stickerCountEl = document.getElementById('sticker-count-val');
    if (stickerCountEl) {
      stickerCountEl.textContent = appState.unlockedStickers.length + '/' + STICKER_META.length;
    }
    var menuStickerCountEl = document.getElementById('menu-sticker-count');
    if (menuStickerCountEl) {
      menuStickerCountEl.textContent = appState.unlockedStickers.length + '/' + STICKER_META.length;
    }
    var menuStarCountEl = document.getElementById('menu-star-count');
    if (menuStarCountEl) {
      menuStarCountEl.textContent = String(appState.stars);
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
    saveWorldStatePersistence();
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
    var dockSlots = document.querySelectorAll('.mode-icon-slot, .world-tab-icon-mini');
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
  var WORLD_STATE_STORAGE_KEY = 'GAME_WORLD_STATE_V1';

  function saveWorldStatePersistence() {
    if (typeof localStorage === 'undefined' || !appState) return;
    try {
      localStorage.setItem(WORLD_STATE_STORAGE_KEY, JSON.stringify({
        selectedCarVariant: appState.selectedCarVariant,
        carwash: appState.carwash,
        stars: appState.stars,
        characterStats: appState.characterStats,
        eduMetrics: appState.eduMetrics,
        unlockedStickers: appState.unlockedStickers,
        townWorld: appState.townWorld
      }));
    } catch (err) {}
  }

  function restoreWorldStatePersistence() {
    if (typeof localStorage === 'undefined' || !appState) return;
    var Engine = getEngine();
    var Types = getTypes();
    if (!Engine || !Types || !Types.ACTIONS || !Types.ACTIONS.HYDRATE_WORLD_STATE) return;
    try {
      var raw = localStorage.getItem(WORLD_STATE_STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        appState = Engine.dispatch(appState, {
          type: Types.ACTIONS.HYDRATE_WORLD_STATE,
          snapshot: parsed
        });
      }
    } catch (err) {}
  }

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

  function getStickerDataUri(item) {
    if (!item) return null;
    var bundle = typeof window !== 'undefined' ? window.SnowmanAssetBundle : null;
    if (typeof item.spookyNightFrame === 'number' && croppedSpookyNightDataUris[item.spookyNightFrame]) {
      return croppedSpookyNightDataUris[item.spookyNightFrame];
    }
    if (typeof item.dokkaebiMoreFrame === 'number' && croppedDokkaebiMoreDataUris[item.dokkaebiMoreFrame]) {
      return croppedDokkaebiMoreDataUris[item.dokkaebiMoreFrame];
    }
    if (item.singleKey && bundle && bundle.PNG_TEXTURES && bundle.PNG_TEXTURES[item.singleKey]) {
      return bundle.PNG_TEXTURES[item.singleKey].dataUri;
    }
    if (typeof item.frameIdx === 'number' && croppedFrameDataUris[item.frameIdx]) {
      return croppedFrameDataUris[item.frameIdx];
    }
    return null;
  }

  function applyStickerSandboxBg(bgKey) {
    var stage = typeof document !== 'undefined' ? document.getElementById('sticker-sandbox-stage') : null;
    var bundle = typeof window !== 'undefined' ? window.SnowmanAssetBundle : null;
    var resolvedKey = bgKey || activeStickerBgKey || 'bg_dokkaebi_yard';
    activeStickerBgKey = resolvedKey;
    if (stage && bundle && bundle.PNG_TEXTURES && bundle.PNG_TEXTURES[resolvedKey]) {
      stage.style.backgroundImage = 'url("' + bundle.PNG_TEXTURES[resolvedKey].dataUri + '")';
    }
    if (typeof document !== 'undefined') {
      var bgBtns = document.querySelectorAll('.sticker-bg-btn');
      for (var i = 0; i < bgBtns.length; i++) {
        bgBtns[i].classList.toggle('active', bgBtns[i].getAttribute('data-bg-key') === resolvedKey);
      }
    }
  }

  function setStickerCategory(cat) {
    activeStickerCategory = cat === 'playground' ? 'playground' : 'spooky';
    if (typeof document !== 'undefined') {
      var catBtns = document.querySelectorAll('.sticker-cat-btn');
      for (var i = 0; i < catBtns.length; i++) {
        var isActive = catBtns[i].getAttribute('data-sticker-cat') === activeStickerCategory;
        catBtns[i].classList.toggle('active', isActive);
        catBtns[i].setAttribute('aria-selected', isActive ? 'true' : 'false');
      }
    }
    renderStickerBookGrid();
  }

  function openStickerRoom(preferredTab) {
    var Types = getTypes();
    var Audio = getAudio();
    if (preferredTab === 'spooky' || preferredTab === 'playground') {
      activeStickerCategory = preferredTab;
      if (preferredTab === 'spooky' && activeStickerBgKey === 'playworld_bg') {
        activeStickerBgKey = 'bg_dokkaebi_yard';
      } else if (preferredTab === 'playground' && activeStickerBgKey !== 'playworld_bg') {
        activeStickerBgKey = 'playworld_bg';
      }
    }
    if (Types) {
      dispatchAction({ type: Types.ACTIONS.OPEN_STICKER_BOOK }, { silent: true });
    }
    if (typeof document !== 'undefined') {
      var modal = document.getElementById('sticker-book-modal');
      if (modal) modal.classList.remove('hidden');
      setStickerCategory(activeStickerCategory);
      applyStickerSandboxBg(activeStickerBgKey);
    }
    if (Audio) Audio.playPop();
  }

  function closeStickerRoom() {
    var Types = getTypes();
    var Audio = getAudio();
    if (Types) {
      dispatchAction({ type: Types.ACTIONS.CLOSE_STICKER_BOOK }, { silent: true });
    }
    if (typeof document !== 'undefined') {
      var modal = document.getElementById('sticker-book-modal');
      if (modal) modal.classList.add('hidden');
    }
    if (Audio) Audio.playPop();
  }

  function danceAllSandboxStickers() {
    var Audio = getAudio();
    var stage = typeof document !== 'undefined' ? document.getElementById('sticker-sandbox-stage') : null;
    if (stage) {
      var nodes = stage.querySelectorAll('.placed-sandbox-sticker');
      for (var i = 0; i < nodes.length; i++) {
        (function (el, idx) {
          el.classList.remove('dancing');
          void el.offsetWidth;
          el.style.animationDelay = (idx * 0.05) + 's';
          el.classList.add('dancing');
        })(nodes[i], i);
      }
    }
    if (Audio) {
      Audio.playGiggle();
      Audio.playFanfare();
    }
  }

  var SANDBOX_CAR_IDS = ['sticker_vroomy_red', 'sticker_fire_truck', 'sticker_police_car', 'sticker_dump_truck', 'sticker_rainbow_racer'];
  var SANDBOX_GHOST_IDS = ['sticker_boo_ghost', 'sticker_boo_ghost_shy', 'sticker_shadow_ender', 'sticker_spooky_pumpkin'];
  var SANDBOX_DOKKAEBI_IDS = ['sticker_dokkaebi_creep', 'sticker_dokkaebi_shy', 'sticker_dokkaebi_king', 'sticker_spooky_skeleton', 'sticker_spooky_mummy', 'sticker_spooky_skeleton_king'];
  var SANDBOX_FRUIT_IDS = ['sticker_happy_apple', 'sticker_sunny_banana', 'sticker_sweet_strawberry'];
  var SANDBOX_FRIEND_IDS = ['sticker_lupa_bubble', 'sticker_mossi_smash'];

  function spawnStickerComboBurst(stage, x, y, symbol) {
    if (!stage || typeof document === 'undefined') return;
    var fx = document.createElement('span');
    fx.className = 'sticker-combo-burst';
    fx.textContent = symbol || '✨';
    fx.style.left = Math.round(x) + 'px';
    fx.style.top = Math.round(y) + 'px';
    stage.appendChild(fx);
    setTimeout(function () {
      if (fx.parentNode) fx.remove();
    }, 980);
  }

  function playSandboxComboAnim(el, cls) {
    if (!el) return;
    el.classList.remove('combo-ride', 'combo-munch', 'combo-shrink', 'combo-egg-shake', 'combo-hatch-pop', 'dancing');
    void el.offsetWidth;
    el.classList.add(cls);
  }

  function triggerSandboxEggProgression(stage, eggEl, forceHatch) {
    if (!eggEl) return false;
    var Audio = getAudio();
    var Types = getTypes();
    if (eggEl.getAttribute('data-egg-hatched') === 'true') {
      playSandboxComboAnim(eggEl, 'combo-hatch-pop');
      if (Audio) Audio.playGiggle();
      showBilingualToast('ROAR! BABY DINO!', '까꿍! 아기 초록 공룡 안녕!');
      return false;
    }
    var prevTaps = parseInt(eggEl.getAttribute('data-egg-taps') || '0', 10) || 0;
    var nextTaps = forceHatch ? 3 : (prevTaps + 1);
    eggEl.setAttribute('data-egg-taps', String(nextTaps));
    var ex = parseFloat(eggEl.style.left) || 120;
    var ey = parseFloat(eggEl.style.top) || 96;

    if (nextTaps === 1) {
      playSandboxComboAnim(eggEl, 'combo-egg-shake');
      spawnStickerComboBurst(stage, ex, ey - 18, '✨');
      if (Audio && Audio.playEggCrack) Audio.playEggCrack();
      showBilingualToast('TAP TAP! MYSTERY EGG!', '똑똑! 흔들흔들 신비한 알!');
      return false;
    }
    if (nextTaps === 2) {
      playSandboxComboAnim(eggEl, 'combo-egg-shake');
      if (croppedTownPropsDataUris[12]) {
        eggEl.src = croppedTownPropsDataUris[12];
      }
      spawnStickerComboBurst(stage, ex, ey - 18, '⚡');
      if (Audio && Audio.playEggCrack) Audio.playEggCrack();
      showBilingualToast('CRACK! IT IS GLOWING!', '앗! 반짝반짝 알에 금이 갔어요!');
      return false;
    }
    // Tap 3 or Friend contact -> HATCH into happy baby green dino (town_props_sheet frame 13)!
    eggEl.setAttribute('data-egg-hatched', 'true');
    if (croppedTownPropsDataUris[13]) {
      eggEl.src = croppedTownPropsDataUris[13];
    }
    playSandboxComboAnim(eggEl, 'combo-hatch-pop');
    spawnStickerComboBurst(stage, ex - 18, ey - 18, '🎉');
    spawnStickerComboBurst(stage, ex + 18, ey - 24, '🌟');
    if (Audio) {
      if (Audio.playEggCrack) Audio.playEggCrack();
      Audio.playFanfare();
      Audio.playGiggle();
    }
    if (Types) {
      dispatchAction({ type: Types.ACTIONS.TRIGGER_STICKER_COMBO, comboId: 'egg_hatch_friend' }, { silent: true });
    }
    showBilingualToast('CRACK! BABY DINO HATCHED!', '까꿍! 알에서 아기 초록 공룡이 태어났어요!');
    return true;
  }

  function tryTriggerStickerSandboxCombo(stage, draggedEl) {
    if (!stage || !draggedEl) return false;
    var Types = getTypes();
    var Audio = getAudio();
    var nodes = stage.querySelectorAll('.placed-sandbox-sticker');
    var ax = parseFloat(draggedEl.style.left) || 0;
    var ay = parseFloat(draggedEl.style.top) || 0;
    var idA = draggedEl.getAttribute('data-sticker-id') || '';

    var partner = null;
    var bestDist = 92.001;
    for (var i = 0; i < nodes.length; i++) {
      var cand = nodes[i];
      if (cand === draggedEl) continue;
      var bx = parseFloat(cand.style.left) || 0;
      var by = parseFloat(cand.style.top) || 0;
      var dist = Math.hypot(ax - bx, ay - by);
      if (dist <= 92 && dist < bestDist) {
        bestDist = dist;
        partner = cand;
      }
    }
    if (!partner) return false;

    var idB = partner.getAttribute('data-sticker-id') || '';
    var px = parseFloat(partner.style.left) || 0;
    var py = parseFloat(partner.style.top) || 0;
    var mx = (ax + px) * 0.5;
    var my = (ay + py) * 0.5;

    var isCar = function (id) { return SANDBOX_CAR_IDS.indexOf(id) !== -1; };
    var isGhost = function (id) { return SANDBOX_GHOST_IDS.indexOf(id) !== -1; };
    var isDokkaebi = function (id) { return SANDBOX_DOKKAEBI_IDS.indexOf(id) !== -1; };
    var isFruit = function (id) { return SANDBOX_FRUIT_IDS.indexOf(id) !== -1; };
    var isEater = function (id) {
      return SANDBOX_FRIEND_IDS.indexOf(id) !== -1 || isCar(id) || isDokkaebi(id) || isGhost(id);
    };

    // 1. Fire Truck + Blue Spirit Flame
    if ((idA === 'sticker_fire_truck' && idB === 'sticker_dokkaebi_flame') || (idB === 'sticker_fire_truck' && idA === 'sticker_dokkaebi_flame')) {
      var truckEl = idA === 'sticker_fire_truck' ? draggedEl : partner;
      var flameEl = idA === 'sticker_dokkaebi_flame' ? draggedEl : partner;
      playSandboxComboAnim(truckEl, 'combo-ride');
      playSandboxComboAnim(flameEl, 'combo-shrink');
      spawnStickerComboBurst(stage, mx, my - 12, '💧');
      if (Audio) { Audio.playWaterSpray(); Audio.playGiggle(); }
      if (Types) dispatchAction({ type: Types.ACTIONS.TRIGGER_STICKER_COMBO, comboId: 'fire_extinguish_flame' }, { silent: true });
      showBilingualToast('SPLASH! WATER SPRAY!', '소방차 쏴아~ 파란 불꽃이 꺄르르 작아졌어요!');
      return true;
    }

    // 2. Friend/Character + Mystery Egg
    if ((idA === 'sticker_dokkaebi_egg' && isEater(idB)) || (idB === 'sticker_dokkaebi_egg' && isEater(idA))) {
      var eggNode = idA === 'sticker_dokkaebi_egg' ? draggedEl : partner;
      var friendNode = eggNode === draggedEl ? partner : draggedEl;
      playSandboxComboAnim(friendNode, 'dancing');
      triggerSandboxEggProgression(stage, eggNode, true);
      return true;
    }

    // 3. Car + Ghost Ride
    if ((isCar(idA) && isGhost(idB)) || (isCar(idB) && isGhost(idA))) {
      playSandboxComboAnim(draggedEl, 'combo-ride');
      playSandboxComboAnim(partner, 'combo-ride');
      spawnStickerComboBurst(stage, mx, my - 18, '💨');
      if (Audio) { Audio.playGiggle(); Audio.playHonk(); }
      if (Types) dispatchAction({ type: Types.ACTIONS.TRIGGER_STICKER_COMBO, comboId: 'car_ghost_ride' }, { silent: true });
      showBilingualToast('ZOOM! GHOST CAR RIDE!', '우와~ 유령이 자동차에 타서 씽씽 드라이브!');
      return true;
    }

    // 4. Dokkaebi + Dokkaebi Dance Party
    if (isDokkaebi(idA) && isDokkaebi(idB)) {
      playSandboxComboAnim(draggedEl, 'dancing');
      playSandboxComboAnim(partner, 'dancing');
      spawnStickerComboBurst(stage, mx, my - 16, '🎵');
      if (Audio) { Audio.playGiggle(); Audio.playFanfare(); }
      if (Types) dispatchAction({ type: Types.ACTIONS.TRIGGER_STICKER_COMBO, comboId: 'dokkaebi_dance' }, { silent: true });
      showBilingualToast('DANCE PARTY!', '얼씨구! 도깨비 친구들이 빙글빙글 춤춰요!');
      return true;
    }

    // 5. Friend/Car/Dokkaebi/Ghost + Fruit
    if ((isEater(idA) && isFruit(idB)) || (isEater(idB) && isFruit(idA))) {
      var eaterEl = isFruit(idA) ? partner : draggedEl;
      var fruitEl = isFruit(idA) ? draggedEl : partner;
      playSandboxComboAnim(eaterEl, 'combo-munch');
      playSandboxComboAnim(fruitEl, 'combo-shrink');
      spawnStickerComboBurst(stage, mx, my - 14, '❤️');
      if (Audio) { Audio.playPop(); Audio.playGiggle(); }
      if (Types) dispatchAction({ type: Types.ACTIONS.TRIGGER_STICKER_COMBO, comboId: 'friend_eat_fruit' }, { silent: true });
      showBilingualToast('YUM YUM! SWEET FRUIT!', '냠냠 짭짭! 달콤한 과일 정말 맛있어!');
      return true;
    }

    return false;
  }

  function spawnStickerInSandboxAndWorld(item, presetLeft, presetTop, skipSave, sandboxOnly) {
    var Audio = getAudio();
    var imgSrc = getStickerDataUri(item);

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
          if (now - lastTapAt < 320 && item.id !== 'sticker_dokkaebi_egg') {
            stEl.remove();
            saveStickerBookPersistence();
            return;
          }
          lastTapAt = now;
          if (item.id === 'sticker_dokkaebi_egg') {
            triggerSandboxEggProgression(stage, stEl, false);
            return;
          }
          applyDomJellyBounce(stEl);
          if (Audio) {
            Audio.playPop();
            Audio.speakSimpleWord(item.nameEn, item.nameKo);
          }
          showBilingualToast(item.nameEn.toUpperCase(), item.nameKo);
        } else {
          tryTriggerStickerSandboxCombo(stage, stEl);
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
    var Audio = getAudio();
    var Types = getTypes();
    grid.innerHTML = '';

    var filtered = STICKER_META.filter(function (item) {
      var cat = item.category || 'playground';
      return cat === activeStickerCategory;
    });

    filtered.forEach(function (item) {
      var isUnlocked = appState.unlockedStickers.indexOf(item.id) !== -1;
      var cell = document.createElement('div');
      cell.className = 'sticker-cell ' + (isUnlocked ? 'unlocked' : 'locked');

      var img = document.createElement('img');
      img.className = 'sticker-thumb';
      img.draggable = false;
      var src = getStickerDataUri(item);
      if (src) img.src = src;
      img.alt = item.nameKo;

      var label = document.createElement('div');
      label.className = 'sticker-name';
      label.textContent = isUnlocked ? item.nameKo : '터치해서 꺼내기!';

      cell.appendChild(img);
      cell.appendChild(label);

      cell.addEventListener('click', function () {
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
          'shadow_ender_back_clean',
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
                    if (bundle.good_habits_extra_sheet_clean) extraList.push({ key: 'good_habits_extra_sheet', uri: bundle.good_habits_extra_sheet_clean, sheet: true });
                    if (bundle.spooky_props_sheet_clean) extraList.push({ key: 'spooky_props_sheet', uri: bundle.spooky_props_sheet_clean, sheet: true });
                    if (bundle.bg_spooky_attic) extraList.push({ key: 'bg_spooky_attic', uri: bundle.bg_spooky_attic, sheet: false });
                    if (bundle.bg_spooky_forest) extraList.push({ key: 'bg_spooky_forest', uri: bundle.bg_spooky_forest, sheet: false });
                    if (bundle.bg_spooky_crypt) extraList.push({ key: 'bg_spooky_crypt', uri: bundle.bg_spooky_crypt, sheet: false });
                    if (bundle.spooky_night_sheet_clean) extraList.push({ key: 'spooky_night_sheet', uri: bundle.spooky_night_sheet_clean, sheet: true });
                    if (bundle.town_props_sheet_clean) extraList.push({ key: 'town_props_sheet', uri: bundle.town_props_sheet_clean, sheet: true });
                    if (bundle.dokkaebi_more_sheet_clean) extraList.push({ key: 'dokkaebi_more_sheet', uri: bundle.dokkaebi_more_sheet_clean, sheet: true });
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
                              // Dedicated namespace hydration for [data-spooky-night-frame] ONLY from spooky_night_sheet!
                              if (item.key === 'spooky_night_sheet') {
                                try {
                                  for (var sn = 0; sn < 16; sn++) {
                                    var snc = document.createElement('canvas');
                                    snc.width = 96;
                                    snc.height = 96;
                                    var sng = snc.getContext('2d');
                                    var snsx = (sn % 4) * 256;
                                    var snsy = Math.floor(sn / 4) * 256;
                                    sng.drawImage(exImg, snsx, snsy, 256, 256, 0, 0, 96, 96);
                                    croppedSpookyNightDataUris[sn] = snc.toDataURL('image/png');
                                  }
                                  var snSlots = document.querySelectorAll('.mode-icon-slot[data-spooky-night-frame]');
                                  for (var si = 0; si < snSlots.length; si++) {
                                    var snIdx = parseInt(snSlots[si].getAttribute('data-spooky-night-frame'), 10);
                                    if (!isNaN(snIdx) && croppedSpookyNightDataUris[snIdx]) {
                                      snSlots[si].innerHTML = '<img src="' + croppedSpookyNightDataUris[snIdx] + '" alt="" />';
                                    }
                                  }
                                } catch (e) {}
                              }
                              // Dedicated namespace cache for town_props_sheet (256x256 4x4) — NEVER touches [data-new-frame] or [data-spooky-night-frame]!
                              if (item.key === 'town_props_sheet') {
                                try {
                                  for (var tp = 0; tp < 16; tp++) {
                                    var tpc = document.createElement('canvas');
                                    tpc.width = 96;
                                    tpc.height = 96;
                                    var tpg = tpc.getContext('2d');
                                    var tpsx = (tp % 4) * 256;
                                    var tpsy = Math.floor(tp / 4) * 256;
                                    tpg.drawImage(exImg, tpsx, tpsy, 256, 256, 0, 0, 96, 96);
                                    croppedTownPropsDataUris[tp] = tpc.toDataURL('image/png');
                                  }
                                } catch (e) {}
                              }
                              // Dedicated namespace hydration for [data-dokkaebi-more-frame] ONLY from dokkaebi_more_sheet!
                              if (item.key === 'dokkaebi_more_sheet') {
                                try {
                                  for (var dm = 0; dm < 16; dm++) {
                                    var dmc = document.createElement('canvas');
                                    dmc.width = 96;
                                    dmc.height = 96;
                                    var dmg = dmc.getContext('2d');
                                    var dmsx = (dm % 4) * 256;
                                    var dmsy = Math.floor(dm / 4) * 256;
                                    dmg.drawImage(exImg, dmsx, dmsy, 256, 256, 0, 0, 96, 96);
                                    croppedDokkaebiMoreDataUris[dm] = dmc.toDataURL('image/png');
                                  }
                                  var dmSlots = document.querySelectorAll('.mode-icon-slot[data-dokkaebi-more-frame]');
                                  for (var di = 0; di < dmSlots.length; di++) {
                                    var dmIdx = parseInt(dmSlots[di].getAttribute('data-dokkaebi-more-frame'), 10);
                                    if (!isNaN(dmIdx) && croppedDokkaebiMoreDataUris[dmIdx]) {
                                      dmSlots[di].innerHTML = '<img src="' + croppedDokkaebiMoreDataUris[dmIdx] + '" alt="" />';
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
        scene.townTrafficPausedUntil = 0;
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
        scene.vroomyMudGroup = scene.add.container(0, 0);
        scene.vroomyDecalsGroup = scene.add.container(0, 0);

        scene.vroomyContainer.add([
          scene.vroomyShadow,
          scene.nitroFlameOuter,
          scene.nitroFlameInner,
          scene.passengerSprite,
          scene.vroomy,
          scene.vroomyMudGroup,
          scene.vroomyDecalBadge,
          scene.vroomyDecalsGroup
        ]);

        scene.vroomy.setInteractive({ useHandCursor: true });
        scene.vroomy.on('pointerdown', function (pointer, lx, ly, event) {
          // Let Dokkaebi Red Light receive direct taps on the car so tapping Vroomy drives it forward!
          if (appState && appState.mode === 'dokkaebi_redlight') return;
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
        var isIdleBusy = Boolean(this.isFuelLaunching || this.isSmashingTower || this.isXyloAutoPlaying || this.isBoardingAnim);
        var isModalOpen = Boolean(appState && (appState.stickerBookOpen || appState.parentalReportOpen));
        var isNewLogicMode = Boolean(appState && ['peekaboo_safari', 'kitchen_treats', 'car_assembly', 'picture_puzzle', 'color_sort', 'size_order', 'memory_cards', 'hangul_play', 'alphabet_play', 'number_play', 'good_habits', 'spooky_flashlight', 'dokkaebi_redlight', 'dokkaebi_magic', 'spooky_door_watch', 'spooky_cobweb_forest', 'spooky_skeleton_crypt', 'dokkaebi_impostor_mirror', 'dokkaebi_flame_escape', 'dokkaebi_club_rhythm'].indexOf(appState.mode) !== -1);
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
        // Silently unlock the next Spooky World sticker on round clear (no interrupting egg modal!)
        if (appState && isSpookyWorldMode(appState.mode)) {
          var Types = getTypes();
          if (Types && Array.isArray(appState.unlockedStickers)) {
            var spookyPool = STICKER_META.filter(function (sm) { return sm.category === 'spooky'; });
            for (var si = 0; si < spookyPool.length; si++) {
              if (appState.unlockedStickers.indexOf(spookyPool[si].id) === -1) {
                dispatchAction({ type: Types.ACTIONS.OPEN_GIFT_STICKER, stickerId: spookyPool[si].id }, { silent: true });
                break;
              }
            }
          }
        }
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
        var spr = (typeof item.spookyNightFrame === 'number' && scene.textures.exists('spooky_night_sheet'))
          ? scene.add.sprite(0, 0, 'spooky_night_sheet', item.spookyNightFrame).setDisplaySize(84, 84)
          : (item.singleKey
            ? scene.add.image(0, 0, item.singleKey).setDisplaySize(84, 84)
            : scene.add.sprite(0, 0, 'cars_sheet', item.frameIdx || 0).setDisplaySize(84, 84));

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

      syncVroomyMudOverlay: function (carDisplaySize) {
        if (!this.vroomyMudGroup) return;
        this.vroomyMudGroup.removeAll(true);
        if (!appState || !appState.carwash || appState.mode === 'art_carwash') return;
        var mudLevel = appState.carwash.mudLevel || 0;
        if (mudLevel <= 0 || !this.textures.exists('toys_sheet')) return;
        var sz = carDisplaySize || (this.vroomy ? this.vroomy.displayWidth : 138) || 138;
        var ratio = sz / 232;
        var splatSlots = [
          { x: -34, y: 18, size: 58, rot: -14 },
          { x: 26, y: 20, size: 56, rot: 12 },
          { x: 2, y: -6, size: 52, rot: 24 }
        ];
        var count = mudLevel >= 70 ? 3 : (mudLevel >= 35 ? 2 : 1);
        var alpha = Math.max(0.45, Math.min(0.95, 0.35 + (mudLevel / 100) * 0.65));
        for (var i = 0; i < count; i++) {
          var s = splatSlots[i];
          var dSz = Math.round(s.size * ratio);
          var mudSpr = this.add.sprite(Math.round(s.x * ratio), Math.round(s.y * ratio), 'toys_sheet', 5)
            .setDisplaySize(dSz, dSz)
            .setAngle(s.rot)
            .setAlpha(alpha);
          this.vroomyMudGroup.add(mudSpr);
        }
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
        this.syncVroomyMudOverlay(sz);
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
        var isPausedByLight = Boolean(this.townTrafficPausedUntil && time < this.townTrafficPausedUntil);
        var isBoosting = !isPausedByLight && this.trackBoostTimer > 0;
        var speed = isPausedByLight ? 0 : 0.58;
        if (isBoosting) {
          this.trackBoostTimer -= delta;
          speed = 1.45;
        }

        if (!isPausedByLight && typeof this.targetTrackAngle === 'number') {
          var forwardDiff = this.targetTrackAngle - this.trackAngle;
          while (forwardDiff < 0) forwardDiff += Math.PI * 2;
          while (forwardDiff >= Math.PI * 2) forwardDiff -= Math.PI * 2;

          if (forwardDiff < 0.14 || forwardDiff > Math.PI * 2 - 0.14) {
            this.targetTrackAngle = null;
          } else {
            speed = Math.max(speed, 1.65);
          }
        }

        if (!isPausedByLight) {
          this.trackAngle = normalizeAngle(this.trackAngle + speed * dt);
        }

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
        if (scene.townPuddles && scene.time) {
          var pNow = scene.time.now;
          var tireY = carY + 34;
          for (var pIdx = 0; pIdx < scene.townPuddles.length; pIdx++) {
            var pd = scene.townPuddles[pIdx];
            if (pNow > pd.cooldownUntil && Phaser.Math.Distance.Between(carX, tireY, pd.x, pd.y) < 58) {
              pd.cooldownUntil = pNow + 2800;
              if (pd.onSplash) pd.onSplash(true);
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
        if (scene.townMissionTimer) {
          scene.townMissionTimer.remove(false);
          scene.townMissionTimer = null;
        }
        scene.townPuddles = [];
        scene.townTrafficPausedUntil = 0;
        if (typeof scene.spookyCleanup === 'function') {
          try { scene.spookyCleanup(); } catch (e) {}
          scene.spookyCleanup = null;
        }
        scene.activeSpookyTick = null;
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
          } else if (modeId === 'spooky_door_watch') {
            scene.vroomyContainer.setVisible(false);
            scene.buildSpookyDoorWatchMode();
          } else if (modeId === 'spooky_cobweb_forest') {
            scene.vroomyContainer.setVisible(false);
            scene.buildSpookyCobwebForestMode();
          } else if (modeId === 'spooky_skeleton_crypt') {
            scene.vroomyContainer.setVisible(false);
            scene.buildSpookySkeletonCryptMode();
          } else if (modeId === 'dokkaebi_impostor_mirror') {
            scene.vroomyContainer.setVisible(false);
            scene.buildDokkaebiImpostorMirrorMode();
          } else if (modeId === 'dokkaebi_flame_escape') {
            scene.vroomyContainer.setVisible(false);
            scene.buildDokkaebiFlameEscapeMode();
          } else if (modeId === 'dokkaebi_club_rhythm') {
            scene.vroomyContainer.setVisible(false);
            scene.buildDokkaebiClubRhythmMode();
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
          { name: '소방차', variant: 'fire_truck', bodyFrame: 1, topFrame: 15, voice: 'fire_truck' },
          { name: '경찰차', variant: 'police_car', bodyFrame: 2, topFrame: 15, voice: 'police_car' },
          { name: '덤프트럭', variant: 'dump_truck', bodyFrame: 3, topFrame: 14, voice: 'dump_truck' },
          { name: '빨간 부릉이', variant: 'red_sport', bodyFrame: 0, topFrame: 15, voice: 'red_car' }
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
                  if (Types && Types.ACTIONS.COMPLETE_CAR_ASSEMBLY) {
                    dispatchAction({ type: Types.ACTIONS.COMPLETE_CAR_ASSEMBLY, variant: veh.variant }, { silent: true });
                  } else if (Types) {
                    dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' }, { silent: true });
                  }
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
          },
          // --- New 12 Rules (Total 24 Rules Pool, powered by good_habits_extra_sheet) ---
          {
            id: 'seatbelt_click',
            titleKo: '자동차를 탈 때는 꼭 무엇을 찰칵 맬까요?',
            voiceQ: '자동차를 탈 때는 안전하게 무엇을 찰칵 매야 할까?',
            voiceOk: '정답! 카시트에 앉아 안전벨트를 찰칵! 아주 잘했어요!',
            promptSheet: 'cars_sheet', promptFrame: 0,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 0, label: '안전벨트' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙탕' },
              { ok: false, sheet: 'good_habits_extra_sheet', frame: 6, label: '침대' }
            ]
          },
          {
            id: 'bike_helmet',
            titleKo: '자전거를 탈 때 머리를 지켜주는 것은?',
            voiceQ: '자전거를 탈 때 소중한 머리를 지켜주는 안전용품은 무엇일까?',
            voiceOk: '정답! 안전 헬멧을 쓰고 씽씽 달려요!',
            promptSheet: 'good_habits_extra_sheet', promptFrame: 15,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 1, label: '안전 헬멧' },
              { ok: false, sheet: 'good_habits_extra_sheet', frame: 2, label: '우산' },
              { ok: false, sheet: 'good_habits_sheet', frame: 5, label: '쓰레기통' }
            ]
          },
          {
            id: 'rainy_umbrella',
            titleKo: '비가 주룩주룩 올 때는 무엇을 쓸까요?',
            voiceQ: '하늘에서 비가 주룩주룩 내릴 때는 무엇을 써야 할까?',
            voiceOk: '정답! 노란 우산을 쓰고 보송보송하게 걸어요!',
            promptSheet: 'good_habits_extra_sheet', promptFrame: 10,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 2, label: '우산' },
              { ok: false, sheet: 'good_habits_extra_sheet', frame: 15, label: '자전거' },
              { ok: false, sheet: 'good_habits_extra_sheet', frame: 6, label: '침대' }
            ]
          },
          {
            id: 'sneeze_tissue',
            titleKo: '에취! 재채기가 나올 때는 무엇을 쓸까요?',
            voiceQ: '에취! 재채기가 나올 때는 입과 코를 무엇으로 가릴까?',
            voiceOk: '정답! 부드러운 휴지로 톡톡 닦고 가려요!',
            promptSheet: 'new_modes_sheet', promptFrame: 5,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 3, label: '휴지' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙' },
              { ok: false, sheet: 'good_habits_extra_sheet', frame: 15, label: '자전거' }
            ]
          },
          {
            id: 'tidy_toys',
            titleKo: '장난감을 가지고 논 뒤 어디에 정리할까요?',
            voiceQ: '신나게 장난감을 가지고 논 뒤에는 어디에 깔끔하게 정리할까?',
            voiceOk: '정답! 장난감 상자에 쏙 정리하는 멋진 어린이!',
            promptSheet: 'good_habits_extra_sheet', promptFrame: 5,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 4, label: '장난감 상자' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙탕' },
              { ok: false, sheet: 'good_habits_sheet', frame: 7, label: '도로' }
            ]
          },
          {
            id: 'bedtime_sleep',
            titleKo: '달님과 별님이 뜬 깜깜한 밤! 어디서 잘까요?',
            voiceQ: '달님과 별님이 반짝이는 밤이 되었어요! 어디서 코 잘까?',
            voiceOk: '정답! 포근한 침대에서 코~ 잘 자고 쑥쑥 커요!',
            promptSheet: 'good_habits_extra_sheet', promptFrame: 7,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 6, label: '포근한 침대' },
              { ok: false, sheet: 'good_habits_extra_sheet', frame: 15, label: '자전거' },
              { ok: false, sheet: 'good_habits_sheet', frame: 7, label: '도로' }
            ]
          },
          {
            id: 'healthy_veggies',
            titleKo: '공룡처럼 쑥쑥 튼튼해지려면 무엇을 먹을까요?',
            voiceQ: '공룡처럼 쑥쑥 튼튼해지려면 어떤 음식을 골고루 먹을까?',
            voiceOk: '정답! 신선한 야채를 냠냠 먹으면 힘도 불끈!',
            promptSheet: 'new_modes_sheet', promptFrame: 3,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 8, label: '야채' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙' },
              { ok: false, sheet: 'good_habits_sheet', frame: 4, label: '쓰레기' }
            ]
          },
          {
            id: 'ambulance_help',
            titleKo: '아프거나 다쳤을 때 도와주는 차는 무엇일까요?',
            voiceQ: '누군가 아프거나 다쳤을 때 빨리 도와주는 차는 무엇일까?',
            voiceOk: '정답! 삐뽀삐뽀 고마운 구급차가 도와줘요!',
            promptSheet: 'good_habits_extra_sheet', promptFrame: 9,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 13, label: '구급차' },
              { ok: false, sheet: 'cars_sheet', frame: 3, label: '덤프트럭' },
              { ok: false, sheet: 'new_modes_sheet', frame: 9, label: '아이스크림' }
            ]
          },
          {
            id: 'drink_water',
            titleKo: '신나게 뛰어놀아 목이 마를 때 무엇을 마실까요?',
            voiceQ: '사자처럼 신나게 뛰어놀아 목이 마를 때는 무엇을 마실까?',
            voiceOk: '정답! 시원하고 맑은 물을 꿀꺽꿀꺽 마셔요!',
            promptSheet: 'new_modes_sheet', promptFrame: 0,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 11, label: '시원한 물' },
              { ok: false, sheet: 'good_habits_sheet', frame: 13, label: '비누' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙탕' }
            ]
          },
          {
            id: 'neat_shoes',
            titleKo: '집에 돌아왔을 때 신발은 어떻게 둘까요?',
            voiceQ: '밖에 놀다 집에 돌아왔어요! 신발은 어떻게 정리할까?',
            voiceOk: '정답! 현관에 신발을 나란히 가지런히 놓아요!',
            promptSheet: 'new_modes_sheet', promptFrame: 7,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 12, label: '신발 나란히' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙탕' },
              { ok: false, sheet: 'good_habits_sheet', frame: 5, label: '쓰레기통' }
            ]
          },
          {
            id: 'potty_habit',
            titleKo: '쉬야나 응가가 마려울 때는 어디로 갈까요?',
            voiceQ: '쉬야나 응가가 마려울 때는 어디에 가서 할까?',
            voiceOk: '정답! 깨끗한 어린이 변기에 앉아 씩씩하게 해요!',
            promptSheet: 'new_modes_sheet', promptFrame: 2,
            choices: [
              { ok: true, sheet: 'good_habits_extra_sheet', frame: 14, label: '어린이 변기' },
              { ok: false, sheet: 'good_habits_extra_sheet', frame: 6, label: '침대' },
              { ok: false, sheet: 'good_habits_sheet', frame: 6, label: '꽃밭' }
            ]
          },
          {
            id: 'wash_after_potty',
            titleKo: '화장실에 다녀온 뒤에는 무엇으로 손을 씻을까요?',
            voiceQ: '화장실에 다녀온 뒤에는 무엇으로 손을 깨끗이 씻을까?',
            voiceOk: '정답! 비누 거품으로 뽀득뽀득 깨끗한 손 완성!',
            promptSheet: 'good_habits_extra_sheet', promptFrame: 14,
            choices: [
              { ok: true, sheet: 'good_habits_sheet', frame: 13, label: '비누 거품' },
              { ok: false, sheet: 'good_habits_sheet', frame: 14, label: '진흙' },
              { ok: false, sheet: 'good_habits_extra_sheet', frame: 5, label: '장난감' }
            ]
          }
        ];

        var ROUND_LENGTH = 10;

        function shuffleArray(arr) {
          var copy = arr.slice();
          for (var i = copy.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
          }
          return copy;
        }

        function drawHabitSession(count) {
          if (!Array.isArray(scene.habitDeck)) scene.habitDeck = [];
          if (!Array.isArray(scene.lastHabitRoundIds)) scene.lastHabitRoundIds = [];
          var picked = [];
          var pickedIds = {};
          var recentIds = {};
          scene.lastHabitRoundIds.forEach(function (id) { recentIds[id] = true; });

          while (picked.length < count) {
            if (scene.habitDeck.length === 0) {
              var fresh = [];
              var fallback = [];
              for (var k = 0; k < QUIZZES.length; k++) {
                var qid = QUIZZES[k].id;
                if (pickedIds[qid]) continue;
                if (recentIds[qid]) fallback.push(k);
                else fresh.push(k);
              }
              var nextDeck = shuffleArray(fresh).concat(shuffleArray(fallback));
              if (nextDeck.length === 0) {
                var allIdx = QUIZZES.map(function (_, i) { return i; });
                nextDeck = shuffleArray(allIdx);
              }
              scene.habitDeck = nextDeck;
            }
            var nextIdx = scene.habitDeck.shift();
            var nextQ = QUIZZES[nextIdx];
            if (!nextQ || pickedIds[nextQ.id]) continue;
            picked.push(nextQ);
            pickedIds[nextQ.id] = true;
          }

          scene.lastHabitRoundIds = picked.map(function (item) { return item.id; });
          return picked;
        }

        var sessionQuizzes = drawHabitSession(ROUND_LENGTH);
        scene.habitIdx = 0;

        function showPoliteAward() {
          scene.modeContainer.removeAll(true);
          var awardBg = scene.add.rectangle(480, 270, 540, 356, 0xffffff, 0.98).setStrokeStyle(8, 0xfbbf24, 1);
          var trophy = scene.add.sprite(480, 194, 'cars_sheet', 7).setDisplaySize(136, 136);
          var title = scene.add.text(480, 298, '🏆 예의 바른 어린이 상!', {
            fontFamily: FONT_STACK, fontSize: '30px', fontStyle: 'bold', color: '#b45309'
          }).setOrigin(0.5);
          var sub = scene.add.text(480, 340, ROUND_LENGTH + '가지 바른 생활 규칙을 모두 맞췄어요!', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#334155'
          }).setOrigin(0.5);
          var poolNote = scene.add.text(480, 368, '총 ' + QUIZZES.length + '가지 규칙 랜덤 퀴즈 · 다시 놀면 새 문제가 나와요!', {
            fontFamily: FONT_STACK, fontSize: '13px', fontStyle: 'bold', color: '#16a34a'
          }).setOrigin(0.5);
          var againBg = scene.add.rectangle(480, 412, 198, 46, 0x22c55e, 1).setStrokeStyle(3, 0xffffff, 1).setInteractive({ useHandCursor: true });
          var againTxt = scene.add.text(480, 412, '다시 놀기 ▶', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#ffffff'
          }).setOrigin(0.5);
          scene.modeContainer.add([awardBg, trophy, title, sub, poolNote, againBg, againTxt]);

          if (Audio) {
            Audio.playFanfare();
            Audio.speakBilingual('Congratulations!', '축하해요! 예의 바른 어린이 상을 받았어요! 정말 최고야!', { priority: true });
          }
          scene.spawnConfettiShower();

          againBg.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            sessionQuizzes = drawHabitSession(ROUND_LENGTH);
            scene.habitIdx = 0;
            startHabitRound();
          });
        }

        function startHabitRound() {
          scene.modeContainer.removeAll(true);
          if (scene.habitIdx >= sessionQuizzes.length) {
            showPoliteAward();
            return;
          }
          var q = sessionQuizzes[scene.habitIdx];
          var solved = false;

          // Readable Korean Question Banner for Parent & Child Co-Play!
          var qBg = scene.add.rectangle(480, 56, 610, 46, 0x0f172a, 0.86).setStrokeStyle(3, 0x22c55e, 1);
          var qTxt = scene.add.text(480, 56, '(' + (scene.habitIdx + 1) + '/' + sessionQuizzes.length + ') ' + q.titleKo, {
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

          var shuffled = shuffleArray(q.choices);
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
      // Original Moonlit Hanok Courtyard + Layered Props + 5-Stage Trophy + Animated Chest + Golden Flame Flash!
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
        var trophiesEarned = 0;
        var lightX = 480;
        var lightY = 230;
        var lightRadius = 138;
        var creatures = [];
        var caughtCount = 0;
        var totalToCatch = 0;
        var lastHeartbeatAt = 0;
        var roundTransitioning = false;
        var flashActiveUntil = 0;
        var goldenFlameObj = null;
        var goldenFlameSpawnedThisRound = false;
        var cleanedUp = false;
        var trackedTimers = [];
        function scheduleSafe(ms, fn) {
          var ev = scene.time.delayedCall(ms, function () {
            if (cleanedUp) return;
            fn();
          });
          trackedTimers.push(ev);
          return ev;
        }

        // Authentic Moonlit Courtyard Cover Props (spooky_props_sheet: hollow tree, jangdok, treasure chest)
        var coverSpots = [
          { x: 154, y: 318, frame: 3, size: 126, cooldownUntil: 0, spr: null },
          { x: 480, y: 186, frame: 0, size: 104, cooldownUntil: 0, spr: null },
          { x: 806, y: 318, frame: 1, size: 122, cooldownUntil: 0, spr: null }
        ];
        if (scene.textures.exists('spooky_props_sheet')) {
          coverSpots.forEach(function (cs) {
            var propSpr = scene.add.sprite(cs.x, cs.y, 'spooky_props_sheet', cs.frame)
              .setDisplaySize(cs.size, cs.size)
              .setDepth(38);
            cs.spr = propSpr;
            scene.modeContainer.add(propSpr);
          });
        }

        // Alive Treasure Chest in Bottom-Left (Receives flying gold coins -> Pops open on round clear!)
        var chestHomeX = 112;
        var chestHomeY = 452;
        var chestClosedTex = scene.textures.exists('spooky_props_sheet') ? 'spooky_props_sheet' : null;
        var chestSpr = chestClosedTex
          ? scene.add.sprite(chestHomeX, chestHomeY, 'spooky_props_sheet', 1).setDisplaySize(108, 108).setDepth(58)
          : null;
        var chestBaseScaleX = chestSpr ? chestSpr.scaleX : 1;
        var chestBaseScaleY = chestSpr ? chestSpr.scaleY : 1;
        if (chestSpr) {
          scene.foregroundFxContainer.add(chestSpr);
          chestSpr.setInteractive({ useHandCursor: true });
          chestSpr.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            if (Audio) Audio.playPop();
            scene.tweens.killTweensOf(chestSpr);
            chestSpr.setScale(chestBaseScaleX, chestBaseScaleY);
            scene.tweens.add({ targets: chestSpr, scaleX: chestBaseScaleX * 1.15, scaleY: chestBaseScaleY * 0.88, duration: 110, yoyo: true, ease: 'Back.easeOut' });
          });
        }

        // Reusable Phaser CanvasTexture for smooth 60fps moonlit flashlight cutout!
        var maskTexKey = 'spooky_dark_mask';
        var maskCanvasTex = scene.textures.exists(maskTexKey)
          ? scene.textures.get(maskTexKey)
          : scene.textures.createCanvas(maskTexKey, 960, 540);
        var maskCtx = maskCanvasTex.getContext();

        var darkOverlay = scene.add.image(480, 270, maskTexKey).setDepth(52);
        var beamHaloTexKey = 'spooky_beam_halo_tex';
        if (!scene.textures.exists(beamHaloTexKey)) {
          var hTex = scene.textures.createCanvas(beamHaloTexKey, 300, 300);
          var hCtx = hTex.getContext();
          var hGrad = hCtx.createRadialGradient(150, 150, 96, 150, 150, 146);
          hGrad.addColorStop(0, 'rgba(254, 240, 138, 0.05)');
          hGrad.addColorStop(0.75, 'rgba(254, 240, 138, 0.30)');
          hGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
          hCtx.fillStyle = hGrad;
          hCtx.fillRect(0, 0, 300, 300);
          hTex.refresh();
        }
        var beamHalo = scene.add.image(lightX, lightY, beamHaloTexKey).setDepth(54);
        var flashlightSpr = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(lightX + 76, lightY + 76, 'spooky_props_sheet', 7).setDisplaySize(76, 76).setDepth(66).setAlpha(0.92)
          : null;
        scene.foregroundFxContainer.add(flashlightSpr ? [darkOverlay, beamHalo, flashlightSpr] : [darkOverlay, beamHalo]);

        // 5-Stage Moonlight Trophy Progress Bar (Top-Left) + Current Round Progress Pill (Top-Center)
        var trophyBarBg = drawRoundedCard(scene, 148, 50, 248, 48, 22, 0x1e1b4b, 0.92, 0xa855f7, 3).setDepth(75);
        var trophyIcons = [];
        for (var ti = 0; ti < 5; ti++) {
          var tSpr = scene.textures.exists('cars_sheet')
            ? scene.add.sprite(68 + ti * 40, 50, 'cars_sheet', 7).setDisplaySize(32, 32).setAlpha(0.24).setDepth(76)
            : scene.add.image(68 + ti * 40, 50, 'dokkaebi_flame_clean').setDisplaySize(30, 30).setAlpha(0.24).setDepth(76);
          trophyIcons.push(tSpr);
          scene.foregroundFxContainer.add(tSpr);
        }
        scene.foregroundFxContainer.add(trophyBarBg);

        var hudBg = drawRoundedCard(scene, 554, 50, 464, 50, 24, 0x1e1b4b, 0.92, 0xfacc15, 3).setDepth(75);
        var lvTxt = scene.add.text(344, 50, 'Lv.1 달빛 한옥 마당', {
          fontFamily: FONT_STACK, fontSize: '17px', fontStyle: '900', color: '#FEF08A'
        }).setOrigin(0, 0.5).setDepth(76);
        var hudSlotsContainer = scene.add.container(668, 50).setDepth(76);
        scene.foregroundFxContainer.add([hudBg, lvTxt, hudSlotsContainer]);

        var STAGES = [
          { bgKey: 'bg_dokkaebi_yard', nameKo: '달빛 한옥 마당', props: [3, 0, 1] },
          { bgKey: 'bg_dokkaebi_road', nameKo: '청사초롱 돌담길', props: [0, 5, 1] },
          { bgKey: 'bg_dokkaebi_house', nameKo: '으스스 한옥 방', props: [0, 2, 4] },
          { bgKey: 'bg_spooky_forest', nameKo: '안개 낀 밤숲', props: [3, 0, 3] },
          { bgKey: 'bg_spooky_attic', nameKo: '한밤중 다락방', props: [1, 4, 1] },
          { bgKey: 'bg_spooky_crypt', nameKo: '고대 돌 지하실', props: [0, 1, 0] }
        ];

        var hudIcons = [];
        function rebuildHudSlots(total) {
          hudSlotsContainer.removeAll(true);
          hudIcons = [];
          var gap = 38;
          var startX = -((total - 1) * gap) / 2;
          for (var hi = 0; hi < total; hi++) {
            var ic = scene.add.image(startX + hi * gap, 0, 'dokkaebi_flame_clean')
              .setDisplaySize(34, 34)
              .setAlpha(0.32);
            hudSlotsContainer.add(ic);
            hudIcons.push(ic);
          }
        }

        function updateTrophyBar() {
          for (var ti = 0; ti < 5; ti++) {
            var earned = ti < trophiesEarned;
            trophyIcons[ti].setAlpha(earned ? 1 : 0.24);
            if (earned) {
              trophyIcons[ti].setDisplaySize(36, 36);
            } else {
              trophyIcons[ti].setDisplaySize(30, 30);
            }
          }
        }

        function redrawDarkMask() {
          if (!maskCtx) return;
          var isFlashOn = scene.time.now < flashActiveUntil;
          darkOverlay.setAlpha(isFlashOn ? 0.14 : 1);
          beamHalo.setVisible(!isFlashOn);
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

          // Warm night-light aura around Lupa/Vroomy/Mossi + Treasure Chest
          var heroGrad = maskCtx.createRadialGradient(480, 444, 30, 480, 444, 134);
          heroGrad.addColorStop(0, 'rgba(0,0,0,0.86)');
          heroGrad.addColorStop(1, 'rgba(0,0,0,0)');
          maskCtx.fillStyle = heroGrad;
          maskCtx.beginPath();
          maskCtx.arc(480, 444, 134, 0, Math.PI * 2);
          maskCtx.fill();

          var chestGrad = maskCtx.createRadialGradient(chestHomeX, chestHomeY, 18, chestHomeX, chestHomeY, 92);
          chestGrad.addColorStop(0, 'rgba(0,0,0,0.78)');
          chestGrad.addColorStop(1, 'rgba(0,0,0,0)');
          maskCtx.fillStyle = chestGrad;
          maskCtx.beginPath();
          maskCtx.arc(chestHomeX, chestHomeY, 92, 0, Math.PI * 2);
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

        function spawnGoldenSunFlashFlame() {
          if (goldenFlameObj || goldenFlameSpawnedThisRound || roundTransitioning) return;
          goldenFlameSpawnedThisRound = true;
          var startLeft = Phaser.Math.Between(0, 1) === 0;
          var startX = startLeft ? 60 : 900;
          var endX = startLeft ? 900 : 60;
          var fy = Phaser.Math.Between(126, 286);

          var gSpr = scene.add.image(startX, fy, 'dokkaebi_flame_clean')
            .setDisplaySize(66, 66)
            .setTint(0xfde047)
            .setDepth(63);
          scene.foregroundFxContainer.add(gSpr);
          goldenFlameObj = { spr: gSpr, active: true };

          var hit = scene.add.circle(0, 0, 48, 0xffffff, 0.001).setInteractive({ useHandCursor: true }).setDepth(64);
          scene.foregroundFxContainer.add(hit);
          goldenFlameObj.hit = hit;

          function triggerSunFlash() {
            if (!goldenFlameObj || !goldenFlameObj.active) return;
            goldenFlameObj.active = false;
            flashActiveUntil = scene.time.now + 1500;
            redrawDarkMask();
            if (Audio) {
              Audio.playLightningStrike();
              Audio.playFanfare();
              Audio.speakBilingual('Golden Flash!', '번쩍! 황금 도깨비불 섬광! 모두 들켰다!');
            }
            if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'lupa' }, { silent: true });
            showBilingualToast('SUN FLASH!!', '달빛 섬광! 숨은 도깨비가 모두 보여요!');
            scene.spawnStarburst(gSpr.x, gSpr.y, 20);
            if (gSpr && gSpr.active) gSpr.destroy();
            if (hit && hit.active) hit.destroy();
            goldenFlameObj = null;

            // Reveal every hidden creature with surprised shy pose!
            for (var ci = 0; ci < creatures.length; ci++) {
              var cr = creatures[ci];
              if (!cr.caught && cr.spr && cr.spr.active && scene.textures.exists(cr.shyKey)) {
                cr.spr.setTexture(cr.shyKey).setDisplaySize(cr.size, cr.size);
              }
            }
            scheduleSafe(1520, function () {
              if (appState && appState.mode === 'spooky_flashlight') redrawDarkMask();
            });
          }

          hit.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            triggerSunFlash();
          });
          goldenFlameObj.trigger = triggerSunFlash;

          scene.tweens.add({
            targets: gSpr,
            x: endX,
            y: fy + Math.sin(fy) * 28,
            duration: 6200,
            ease: 'Sine.easeInOut',
            onUpdate: function () {
              if (hit && hit.active) hit.setPosition(gSpr.x, gSpr.y);
            },
            onComplete: function () {
              if (goldenFlameObj && goldenFlameObj.active) {
                goldenFlameObj.active = false;
                if (gSpr && gSpr.active) gSpr.destroy();
                if (hit && hit.active) hit.destroy();
                goldenFlameObj = null;
              }
            }
          });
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

          var slotIcon = hudIcons[caughtCount - 1];
          if (slotIcon && slotIcon.active) {
            if (scene.textures.exists('spooky_props_sheet')) {
              slotIcon.setTexture('spooky_props_sheet', 15).setDisplaySize(38, 38).setAlpha(1);
            } else {
              slotIcon.setAlpha(1);
            }
            var slotBsX = slotIcon.scaleX;
            var slotBsY = slotIcon.scaleY;
            scene.tweens.killTweensOf(slotIcon);
            scene.tweens.add({ targets: slotIcon, scaleX: slotBsX * 1.32, scaleY: slotBsY * 1.32, duration: 180, yoyo: true, ease: 'Back.easeOut' });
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

          // Golden coin pouch arcs right into the animated treasure chest!
          scene.spawnStarburst(c.wrap.x, c.wrap.y, 16);
          var rewardPop = scene.textures.exists('spooky_props_sheet')
            ? scene.add.sprite(c.wrap.x, c.wrap.y, 'spooky_props_sheet', 15).setDisplaySize(64, 64).setDepth(64)
            : scene.add.image(c.wrap.x, c.wrap.y, 'dokkaebi_flame_clean').setDisplaySize(64, 64).setDepth(64);
          var rewardBsX = rewardPop.scaleX;
          var rewardBsY = rewardPop.scaleY;
          scene.foregroundFxContainer.add(rewardPop);
          scene.tweens.add({
            targets: rewardPop,
            x: chestHomeX,
            y: chestHomeY - 12,
            scaleX: rewardBsX * 0.72,
            scaleY: rewardBsY * 0.72,
            duration: 520,
            ease: 'Cubic.easeIn',
            onComplete: function () {
              rewardPop.destroy();
              if (chestSpr && chestSpr.active) {
                if (Audio) Audio.playPop();
                scene.tweens.killTweensOf(chestSpr);
                chestSpr.setScale(chestBaseScaleX, chestBaseScaleY);
                scene.tweens.add({
                  targets: chestSpr,
                  scaleX: chestBaseScaleX * 1.24,
                  scaleY: chestBaseScaleY * 0.80,
                  angle: { from: -8, to: 8 },
                  duration: 130,
                  yoyo: true,
                  ease: 'Back.easeOut',
                  onComplete: function () { if (chestSpr && chestSpr.active) chestSpr.setAngle(0); }
                });
              }
            }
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
            trophiesEarned = Math.min(5, trophiesEarned + 1);
            updateTrophyBar();

            // Pop the Treasure Chest wide open into the candy-filled spooky_night_sheet frame 15!
            if (chestSpr && chestSpr.active) {
              if (scene.textures.exists('spooky_night_sheet')) {
                chestSpr.setTexture('spooky_night_sheet', 15).setDisplaySize(124, 124);
                chestBaseScaleX = chestSpr.scaleX;
                chestBaseScaleY = chestSpr.scaleY;
              }
              if (Audio) Audio.playChestOpen();
              scene.spawnStarburst(chestHomeX, chestHomeY - 30, 22);
              scene.tweens.killTweensOf(chestSpr);
              chestSpr.setScale(chestBaseScaleX, chestBaseScaleY);
              scene.tweens.add({
                targets: chestSpr,
                y: chestHomeY - 26,
                scaleX: chestBaseScaleX * 1.25,
                scaleY: chestBaseScaleY * 1.25,
                duration: 260,
                yoyo: true,
                ease: 'Back.easeOut'
              });
            }

            if (trophiesEarned >= 5) {
              if (Audio) {
                Audio.playFanfare();
                Audio.speakBilingual('Royal Trophy Victory!', '대단해! 5단계 달빛 트로피 완성! 최고야!');
              }
              showBilingualToast('TROPHY CLEAR!!', '5단계 달빛 황금 트로피 완성! 대성공!');
              if (scene.textures.exists('cars_sheet')) {
                var crownPop = scene.add.sprite(480, 238, 'cars_sheet', 7).setDisplaySize(188, 188).setDepth(74);
                var crownBsX = crownPop.scaleX;
                var crownBsY = crownPop.scaleY;
                crownPop.setScale(crownBsX * 0.1, crownBsY * 0.1);
                scene.foregroundFxContainer.add(crownPop);
                scene.tweens.add({
                  targets: crownPop,
                  scaleX: crownBsX * 1.08,
                  scaleY: crownBsY * 1.08,
                  duration: 460,
                  ease: 'Back.easeOut',
                  onComplete: function () {
                    scene.tweens.add({ targets: crownPop, alpha: 0, y: 170, duration: 700, delay: 900, onComplete: function () { crownPop.destroy(); } });
                  }
                });
              }
              trophiesEarned = 0;
            } else {
              if (Audio) Audio.playFanfare();
              showBilingualToast('GREAT JOB!', '우와! 보물상자 팡! 다음 달빛 단계 출발!');
            }
            scene.spawnConfettiShower();
            level += 1;
            scheduleSafe(2200, function () {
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
          goldenFlameSpawnedThisRound = false;
          flashActiveUntil = 0;
          if (goldenFlameObj) {
            if (goldenFlameObj.spr && goldenFlameObj.spr.active) goldenFlameObj.spr.destroy();
            if (goldenFlameObj.hit && goldenFlameObj.hit.active) goldenFlameObj.hit.destroy();
            goldenFlameObj = null;
          }
          if (chestSpr && chestSpr.active && scene.textures.exists('spooky_props_sheet')) {
            chestSpr.setTexture('spooky_props_sheet', 1).setDisplaySize(108, 108).setPosition(chestHomeX, chestHomeY);
            chestBaseScaleX = chestSpr.scaleX;
            chestBaseScaleY = chestSpr.scaleY;
          }

          var st = STAGES[(level - 1) % STAGES.length];
          if (scene.bgImage && scene.textures.exists(st.bgKey)) {
            scene.bgImage.setTexture(st.bgKey).setDisplaySize(960, 540);
          }
          if (scene.textures.exists('spooky_props_sheet')) {
            coverSpots.forEach(function (cs, ci) {
              var nextFrame = st.props[ci % st.props.length];
              cs.frame = nextFrame;
              cs.cooldownUntil = 0;
              if (cs.spr && cs.spr.active) {
                cs.spr.setTexture('spooky_props_sheet', nextFrame).setDisplaySize(cs.size, cs.size);
              }
            });
          }

          var roster = ['dokkaebi', 'boo', 'dokkaebi'];
          if (level === 2) roster = ['dokkaebi', 'boo', 'ender', 'dokkaebi'];
          else if (level === 3) roster = ['dokkaebi', 'boo', 'ender', 'king'];
          else if (level >= 4) roster = ['dokkaebi', 'boo', 'ender', 'ender', 'king'];

          totalToCatch = roster.length;
          lvTxt.setText('Lv.' + level + ' ' + st.nameKo);
          rebuildHudSlots(totalToCatch);
          updateTrophyBar();
          roster.forEach(function (k) { spawnSpookyCreature(k); });
          redrawDarkMask();
          scheduleSafe(2800, function () {
            if (appState && appState.mode === 'spooky_flashlight' && !roundTransitioning) {
              spawnGoldenSunFlashFlame();
            }
          });
          if (level >= 2) {
            showBilingualToast('NEW PLACE!', '다음 장소 이동! ' + st.nameKo + '!');
            if (Audio) {
              Audio.playSpookyCreep();
              Audio.speakBilingual('New Place!', '다음 장소로 출발! 여기는 ' + st.nameKo + '!');
            }
          } else if (Audio) {
            Audio.playSpookyCreep();
            Audio.speakBilingual('Find the Dokkaebi!', '손전등으로 ' + st.nameKo + ' 도깨비를 비춰봐!');
          }
        }

        var onMove = function (pointer) {
          if (appState && appState.mode !== 'spooky_flashlight') return;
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
          if (roundTransitioning) return;
          var dt = Math.min(0.05, (delta || 16) / 1000);
          var closestUnlit = 999;

          // Hidden surprise when shining flashlight on courtyard cover props!
          for (var pi = 0; pi < coverSpots.length; pi++) {
            var cs = coverSpots[pi];
            if (cs.spr && cs.spr.active && time > cs.cooldownUntil) {
              var dProp = Phaser.Math.Distance.Between(cs.x, cs.y, lightX, lightY);
              if (dProp <= lightRadius * 0.72) {
                cs.cooldownUntil = time + 6500;
                if (Audio) Audio.playPop();
                scene.tweens.add({
                  targets: cs.spr,
                  angle: { from: -9, to: 9 },
                  duration: 90,
                  yoyo: true,
                  repeat: 2,
                  onComplete: function () { if (cs.spr && cs.spr.active) cs.spr.setAngle(0); }
                });
                var bonusFlame = scene.add.image(cs.x, cs.y - 38, 'dokkaebi_flame_clean')
                  .setDisplaySize(44, 44)
                  .setTint(0xfde047)
                  .setDepth(60);
                var bonusBsX = bonusFlame.scaleX;
                var bonusBsY = bonusFlame.scaleY;
                scene.foregroundFxContainer.add(bonusFlame);
                scene.spawnStarburst(cs.x, cs.y - 24, 8);
                scene.tweens.add({
                  targets: bonusFlame,
                  y: cs.y - 110,
                  alpha: 0,
                  scaleX: bonusBsX * 1.3,
                  scaleY: bonusBsY * 1.3,
                  duration: 720,
                  onComplete: function () { bonusFlame.destroy(); }
                });
              }
            }
          }

          // Shining flashlight directly on the flying golden flame triggers Sun-Flash!
          if (goldenFlameObj && goldenFlameObj.active && goldenFlameObj.spr && goldenFlameObj.spr.active) {
            var dGold = Phaser.Math.Distance.Between(goldenFlameObj.spr.x, goldenFlameObj.spr.y, lightX, lightY);
            if (dGold <= lightRadius * 0.85) {
              goldenFlameObj.trigger();
            }
          }

          var isFlashOn = time < flashActiveUntil;

          for (var i = 0; i < creatures.length; i++) {
            var c = creatures[i];
            if (c.caught || !c.wrap || !c.wrap.active) continue;

            var distLight = Phaser.Math.Distance.Between(c.wrap.x, c.wrap.y, lightX, lightY);
            var litNow = distLight <= lightRadius + 16;
            c.isLit = litNow;
            c.wispSpr.setPosition(c.wrap.x, c.wrap.y - 26 + Math.sin(time * 0.007 + c.bobPhase) * 6);
            c.wispSpr.setVisible(!litNow && !isFlashOn);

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
              if (!isFlashOn && (c.kind === 'dokkaebi' || c.kind === 'boo') && c.spr.texture.key !== c.creepKey) {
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
          cleanedUp = true;
          trackedTimers.forEach(function (t) { if (t && t.remove) t.remove(false); });
          trackedTimers = [];
          scene.input.off('pointermove', onMove);
          scene.input.off('pointerdown', onDown);
          scene.activeSpookyTick = null;
        };

        startFlashlightRound();
      },

      // =========================================================================
      // MODE 18: DOKKAEBI RED LIGHT GREEN LIGHT (`dokkaebi_redlight`)
      // Full Rebuild: CanvasTexture Searchlight Sweep + Variable Speed + Interactive "땡!!" Tag!
      // =========================================================================
      buildDokkaebiRedLightMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        var START_X = 122;
        var GOAL_X = 682;
        var ROAD_Y = 442;

        scene.setCharacterAnchors(84, 344, 152, 344);
        scene.vroomyContainer.setPosition(START_X, ROAD_Y).setVisible(true);
        scene.syncVroomyVariantSprite(128);
        scene.vroomy.setFlipX(true);

        var SEEKERS = [
          { name: '청도깨비', backKey: 'dokkaebi_back_clean', lookKey: 'dokkaebi_creep_clean', size: 162, beatMs: 580, warnMs: 920, redMs: 1750, isEnder: false },
          { name: '부끄유령', backKey: 'boo_ghost_back_clean', lookKey: 'boo_ghost_creep_clean', size: 158, beatMs: 500, warnMs: 820, redMs: 1850, isEnder: false },
          { name: '보라눈 그림자', backKey: 'shadow_ender_back_clean', lookKey: 'shadow_ender_clean', size: 166, beatMs: 450, warnMs: 780, redMs: 1980, isEnder: true },
          { name: '대왕 적도깨비', backKey: 'dokkaebi_king_back_clean', lookKey: 'dokkaebi_king_clean', size: 178, beatMs: 410, warnMs: 740, redMs: 2100, isEnder: false }
        ];

        var level = 1;
        var vroomyX = START_X;
        var dashBoostVel = 0;
        var isHolding = false;
        var tapDashUntil = 0;
        var hasEverMoved = false;
        var phase = 'green'; // 'green' | 'warn' | 'red' | 'caught' | 'tag_ready' | 'win'
        var phaseEnteredAt = scene.time.now;
        var chantStep = 0;
        var nextBeatAt = scene.time.now + 400;
        var currentBeatMs = 580;
        var caughtDuringRed = false;
        var lastHbAt = 0;
        var lastStepSfxAt = 0;
        var enderWarpedThisRed = false;
        var cleanedUp = false;
        var trackedTimers = [];
        function scheduleSafe(ms, fn) {
          var ev = scene.time.delayedCall(ms, function () {
            if (cleanedUp) return;
            fn();
          });
          trackedTimers.push(ev);
          return ev;
        }

        // Hanok Gate + Gold Pouch
        var hanokGate = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(GOAL_X + 44, ROAD_Y - 62, 'spooky_props_sheet', 5).setDisplaySize(172, 172).setDepth(26)
          : null;
        var goldPouch = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(GOAL_X + 44, ROAD_Y + 4, 'spooky_props_sheet', 15).setDisplaySize(76, 76).setDepth(32)
          : null;
        var goldBaseScale = goldPouch ? goldPouch.scaleX : 1;
        if (hanokGate) scene.modeContainer.add(hanokGate);
        if (goldPouch) scene.modeContainer.add(goldPouch);

        // Glowing stepping-stone trail dots on road showing clear forward direction toward the gate!
        var trailDots = [];
        for (var td = 0; td < 8; td++) {
          var tdx = START_X + 68 + td * 68;
          var dot = scene.add.circle(tdx, ROAD_Y + 26, 9, 0x4ade80, 0.72).setStrokeStyle(2.5, 0xffffff, 0.9).setDepth(25);
          scene.modeContainer.add(dot);
          trailDots.push({ dot: dot, x: tdx });
        }

        // Dark suspense vignette overlay on warn/red phases
        var suspenseTint = scene.add.rectangle(480, 270, 960, 540, 0x09051a, 0).setDepth(28);
        scene.modeContainer.add(suspenseTint);

        // CanvasTexture Red/Purple Spotlight Vision Cone (ZERO fillTriangle!)
        var coneTexKey = 'redlight_scan_cone_tex';
        if (!scene.textures.exists(coneTexKey)) {
          var cTex = scene.textures.createCanvas(coneTexKey, 760, 320);
          var cCtx = cTex.getContext();
          var cGrad = cCtx.createLinearGradient(760, 160, 20, 160);
          cGrad.addColorStop(0, 'rgba(239, 68, 68, 0.72)');
          cGrad.addColorStop(0.55, 'rgba(168, 85, 247, 0.36)');
          cGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
          cCtx.fillStyle = cGrad;
          cCtx.beginPath();
          cCtx.moveTo(760, 152);
          cCtx.lineTo(0, 18);
          cCtx.lineTo(0, 302);
          cCtx.closePath();
          cCtx.fill();
          cTex.refresh();
        }
        var scanConeSpr = scene.add.image(465, 394, coneTexKey).setDepth(31).setAlpha(0);
        scene.modeContainer.add(scanConeSpr);

        var seekerHomeX = 838;
        var seekerHomeY = 390;
        var seekerSpr = scene.add.image(seekerHomeX, seekerHomeY, SEEKERS[0].backKey)
          .setDisplaySize(SEEKERS[0].size, SEEKERS[0].size)
          .setDepth(42);
        var seekerBaseScaleX = seekerSpr.scaleX;
        var seekerBaseScaleY = seekerSpr.scaleY;
        var redBorderGfx = scene.add.graphics().setDepth(68).setVisible(false);
        redBorderGfx.lineStyle(12, 0xef4444, 0.78);
        redBorderGfx.strokeRect(6, 6, 948, 528);
        scene.modeContainer.add(seekerSpr);
        scene.foregroundFxContainer.add(redBorderGfx);

        // Glowing Cheongsachorong Silk Lantern Signal
        var signalLantern = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(480, 88, 'spooky_props_sheet', 8).setDisplaySize(112, 112).setDepth(72)
          : null;
        if (signalLantern) scene.foregroundFxContainer.add(signalLantern);

        var lvPillBg = drawRoundedCard(scene, 146, 52, 92, 42, 20, 0x1e1b4b, 0.9, 0xfacc15, 3).setDepth(72);
        var lvPillTxt = scene.add.text(146, 52, 'Lv.1', {
          fontFamily: FONT_STACK, fontSize: '19px', fontStyle: '900', color: '#FEF08A'
        }).setOrigin(0.5).setDepth(73);
        scene.foregroundFxContainer.add([lvPillBg, lvPillTxt]);

        // 5 Glowing Chant Flames ("무-궁-화-꽃-이")
        var beatNodes = [];
        var beatXs = [292, 360, 480, 600, 668];
        var beatYs = [124, 148, 168, 148, 124];
        for (var bi = 0; bi < 5; bi++) {
          var flameSpr = scene.add.image(beatXs[bi], beatYs[bi], 'dokkaebi_flame_clean')
            .setDisplaySize(48, 48)
            .setAlpha(0.22)
            .setDepth(60);
          scene.foregroundFxContainer.add(flameSpr);
          beatNodes.push({ flame: flameSpr, baseScaleX: flameSpr.scaleX, baseScaleY: flameSpr.scaleY });
        }

        // Ice Snowflake Freeze Shield + Safe Glow Bubble around Vroomy when frozen on Red Light!
        var freezeBubble = scene.add.circle(START_X, ROAD_Y - 12, 80, 0x38bdf8, 0.24)
          .setStrokeStyle(5, 0xbae6fd, 0.95)
          .setDepth(65)
          .setVisible(false);
        var freezeShieldSpr = scene.textures.exists('spooky_props_sheet')
          ? scene.add.sprite(START_X, ROAD_Y - 96, 'spooky_props_sheet', 11).setDisplaySize(86, 86).setDepth(66).setVisible(false)
          : null;
        var freezeBaseScale = freezeShieldSpr ? freezeShieldSpr.scaleX : 1;
        scene.foregroundFxContainer.add(freezeBubble);
        if (freezeShieldSpr) scene.foregroundFxContainer.add(freezeShieldSpr);

        // =====================================================================
        // TODDLER-INTUITIVE ZERO-TEXT GO / STOP CONTROL:
        //  - GREEN: Giant pulsing green GO button (TAP to hop-dash OR HOLD to sprint!)
        //  - WARN : Button turns shaking amber "손 떼! ✋"
        //  - RED  : GO button VANISHES completely! Replaced by non-clickable giant "✋ 얼음!" badge
        //           so 3-year-olds NEVER feel tempted to press a red button!
        // =====================================================================
        var goBtnWrap = scene.add.container(440, 274).setDepth(76);
        var goPulseRing = scene.add.circle(0, 0, 82, 0x4ade80, 0.25).setStrokeStyle(4, 0x86efac, 0.85);
        var goBg = drawRoundedCard(scene, 0, 0, 244, 108, 34, 0x16a34a, 0.96, 0xffffff, 4.5);
        var goCarIcon = scene.textures.exists('cars_sheet')
          ? scene.add.sprite(-62, 0, 'cars_sheet', 0).setDisplaySize(76, 76).setFlipX(true)
          : null;
        var goArrowsTxt = scene.add.text(44, -12, '▶▶', {
          fontFamily: FONT_STACK, fontSize: '30px', fontStyle: '900', color: '#FEF08A'
        }).setOrigin(0.5);
        var goSubTxt = scene.add.text(44, 24, '달려! 톡톡!', {
          fontFamily: FONT_STACK, fontSize: '19px', fontStyle: '900', color: '#FFFFFF'
        }).setOrigin(0.5);
        var goHit = scene.add.rectangle(0, 0, 260, 124, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
        goBtnWrap.add(goCarIcon ? [goPulseRing, goBg, goCarIcon, goArrowsTxt, goSubTxt, goHit] : [goPulseRing, goBg, goArrowsTxt, goSubTxt, goHit]);
        scene.foregroundFxContainer.add(goBtnWrap);

        // Non-interactive Giant STOP Badge shown ONLY during Warn/Red (so toddlers lift their hand!)
        var stopBadgeWrap = scene.add.container(440, 274).setDepth(77).setVisible(false);
        var stopBg = drawRoundedCard(scene, 0, 0, 248, 108, 34, 0xdc2626, 0.94, 0xfef08a, 4.5);
        var stopHandTxt = scene.add.text(-68, 0, '✋', {
          fontFamily: FONT_STACK, fontSize: '50px'
        }).setOrigin(0.5);
        var stopMainTxt = scene.add.text(36, -12, '손 떼고', {
          fontFamily: FONT_STACK, fontSize: '21px', fontStyle: '900', color: '#FEF08A'
        }).setOrigin(0.5);
        var stopSubTxt = scene.add.text(36, 20, '얼음!!', {
          fontFamily: FONT_STACK, fontSize: '26px', fontStyle: '900', color: '#FFFFFF'
        }).setOrigin(0.5);
        stopBadgeWrap.add([stopBg, stopHandTxt, stopMainTxt, stopSubTxt]);
        scene.foregroundFxContainer.add(stopBadgeWrap);

        // Gentle pulsing animation on the Green GO button so 3-year-olds immediately tap it!
        scene.tweens.add({
          targets: goPulseRing,
          scale: { from: 0.92, to: 1.24 },
          alpha: { from: 0.55, to: 0.05 },
          duration: 850,
          repeat: -1,
          ease: 'Sine.easeOut'
        });
        scene.tweens.add({
          targets: goArrowsTxt,
          x: { from: 38, to: 54 },
          duration: 420,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });

        // Golden "땡!! 잡았다!" Interactive Tag Target on Seeker's Back!
        var tagWrap = scene.add.container(seekerHomeX - 24, seekerHomeY - 96).setDepth(82).setVisible(false);
        var tagBg = drawRoundedCard(scene, 0, 0, 174, 64, 28, 0xf59e0b, 0.98, 0xfef08a, 4.5);
        var tagBell = scene.textures.exists('spooky_night_sheet')
          ? scene.add.sprite(-54, 0, 'spooky_night_sheet', 13).setDisplaySize(46, 46)
          : null;
        var tagTxt = scene.add.text(18, 0, '땡! 잡았다!', {
          fontFamily: FONT_STACK, fontSize: '20px', fontStyle: '900', color: '#FFFFFF'
        }).setOrigin(0.5);
        var tagHit = scene.add.rectangle(0, 0, 190, 86, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
        tagWrap.add(tagBell ? [tagBg, tagBell, tagTxt, tagHit] : [tagBg, tagTxt, tagHit]);
        scene.foregroundFxContainer.add(tagWrap);

        function getSeeker() {
          return SEEKERS[(level - 1) % SEEKERS.length];
        }

        function updateTrailDots() {
          for (var i = 0; i < trailDots.length; i++) {
            var passed = vroomyX >= trailDots[i].x - 16;
            trailDots[i].dot.setFillStyle(passed ? 0xfacc15 : (phase === 'green' ? 0x4ade80 : 0x64748b), passed ? 0.95 : (phase === 'green' ? 0.72 : 0.25));
          }
        }

        function setSignalVisual(mode) {
          if (mode === 'green') {
            if (signalLantern && signalLantern.setFrame) signalLantern.setFrame(8);
            goBtnWrap.setVisible(true).setScale(1);
            stopBadgeWrap.setVisible(false);
            redBorderGfx.setVisible(false);
            suspenseTint.setAlpha(0);
            scanConeSpr.setAlpha(0);
            freezeBubble.setVisible(false);
            if (freezeShieldSpr) freezeShieldSpr.setVisible(false);
          } else if (mode === 'warn') {
            if (signalLantern && signalLantern.setFrame) signalLantern.setFrame(9);
            goBtnWrap.setVisible(false);
            stopBg.clear();
            stopBg.fillStyle(0xd97706, 0.95);
            stopBg.fillRoundedRect(-124, -54, 248, 108, 34);
            stopBg.lineStyle(4.5, 0xfef08a, 1);
            stopBg.strokeRoundedRect(-124, -54, 248, 108, 34);
            stopMainTxt.setText('곧 돌아본다!');
            stopSubTxt.setText('손 떼요!');
            stopBadgeWrap.setVisible(true).setScale(0.85);
            scene.tweens.add({ targets: stopBadgeWrap, scale: 1.04, duration: 180, ease: 'Back.easeOut' });
            suspenseTint.setAlpha(0.26);
            scanConeSpr.setAlpha(0);
          } else if (mode === 'red') {
            if (signalLantern && signalLantern.setFrame) signalLantern.setFrame(10);
            goBtnWrap.setVisible(false);
            stopBg.clear();
            stopBg.fillStyle(0xdc2626, 0.96);
            stopBg.fillRoundedRect(-124, -54, 248, 108, 34);
            stopBg.lineStyle(4.5, 0xfef08a, 1);
            stopBg.strokeRoundedRect(-124, -54, 248, 108, 34);
            stopMainTxt.setText('손 떼고');
            stopSubTxt.setText('얼음!!');
            stopBadgeWrap.setVisible(true).setScale(1.06);
            redBorderGfx.setVisible(true);
            suspenseTint.setAlpha(0.42);
            scanConeSpr.setAlpha(0.95).setAngle(0);
            scene.tweens.add({
              targets: scanConeSpr,
              angle: { from: -6, to: 5 },
              duration: 520,
              yoyo: true,
              repeat: 1,
              ease: 'Sine.easeInOut'
            });
            freezeBubble.setPosition(vroomyX, ROAD_Y - 10).setVisible(true).setScale(0.5);
            scene.tweens.add({ targets: freezeBubble, scale: 1, duration: 200, ease: 'Back.easeOut' });
            if (freezeShieldSpr) {
              freezeShieldSpr.setPosition(vroomyX, ROAD_Y - 96).setVisible(true).setScale(freezeBaseScale * 0.2);
              scene.tweens.killTweensOf(freezeShieldSpr);
              scene.tweens.add({ targets: freezeShieldSpr, scaleX: freezeBaseScale, scaleY: freezeBaseScale, duration: 180, ease: 'Back.easeOut' });
            }
          }
          updateTrailDots();
        }

        function resetBeats() {
          for (var i = 0; i < beatNodes.length; i++) {
            beatNodes[i].flame.setAlpha(0.22).setScale(beatNodes[i].baseScaleX, beatNodes[i].baseScaleY);
          }
        }

        function enterGreenPhase() {
          var sk = getSeeker();
          phase = 'green';
          phaseEnteredAt = scene.time.now;
          chantStep = 0;
          caughtDuringRed = false;
          enderWarpedThisRed = false;
          tagWrap.setVisible(false);
          // Variable speed beats from Lv.2+ for thrilling tempo twists!
          var speedFactor = level >= 2 ? (Phaser.Math.Between(0, 2) === 0 ? 0.68 : (Phaser.Math.Between(0, 1) === 0 ? 0.88 : 1.24)) : 1.0;
          currentBeatMs = Math.round(sk.beatMs * speedFactor);
          nextBeatAt = scene.time.now + 280;

          lvPillTxt.setText('Lv.' + level);
          resetBeats();
          setSignalVisual('green');
          if (scene.textures.exists(sk.backKey)) {
            seekerSpr.setTexture(sk.backKey).setDisplaySize(sk.size, sk.size).setFlipX(false);
            seekerBaseScaleX = seekerSpr.scaleX;
            seekerBaseScaleY = seekerSpr.scaleY;
          }
          seekerSpr.setPosition(seekerHomeX, seekerHomeY).setScale(seekerBaseScaleX, seekerBaseScaleY).setAlpha(1);
          if (Audio) {
            if (!hasEverMoved) {
              Audio.speakBilingual('Tap green to go!', '초록 버튼을 톡톡 눌러 부릉이를 앞으로 보내봐!');
            } else {
              Audio.speakByKey('redlight_go');
            }
          }
        }

        function enterWarnPhase() {
          phase = 'warn';
          phaseEnteredAt = scene.time.now;
          isHolding = false;
          tapDashUntil = 0;
          setSignalVisual('warn');
          if (Audio) {
            Audio.playHeartbeat(0.95);
            Audio.speakBilingual('Hands off!', '손 떼! 곧 돌아본다!');
          }
          scene.tweens.add({
            targets: seekerSpr,
            angle: { from: -9, to: 9 },
            duration: 72,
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

          scene.tweens.add({
            targets: seekerSpr,
            scaleX: seekerBaseScaleX * 0.1,
            duration: 85,
            onComplete: function () {
              if (!seekerSpr || !seekerSpr.active || cleanedUp) return;
              if (scene.textures.exists(sk.lookKey)) {
                seekerSpr.setTexture(sk.lookKey).setDisplaySize(sk.size * 1.08, sk.size * 1.08).setFlipX(false);
                seekerBaseScaleX = seekerSpr.scaleX;
                seekerBaseScaleY = seekerSpr.scaleY;
              }
              seekerSpr.setScale(seekerBaseScaleX * 0.1, seekerBaseScaleY);
              scene.tweens.add({
                targets: seekerSpr,
                scaleX: seekerBaseScaleX,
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
          tapDashUntil = 0;
          scanConeSpr.setAlpha(0);
          freezeBubble.setVisible(false);
          if (freezeShieldSpr) freezeShieldSpr.setVisible(false);

          if (Audio) {
            Audio.playThunderBoo();
            Audio.speakBilingual('Hands off on red!', '어흥! 손가락 움직였다! 빨간불엔 손을 떼고 얼음!');
          }
          scene.cameras.main.shake(220, 0.012);
          showBilingualToast('HANDS OFF! 얼음!', '어흥! 빨간불엔 손을 떼고 멈춰야 해~ 까꿍!');

          scene.tweens.add({
            targets: stopBadgeWrap,
            angle: { from: -10, to: 10 },
            duration: 75,
            yoyo: true,
            repeat: 3,
            onComplete: function () { if (stopBadgeWrap && stopBadgeWrap.active) stopBadgeWrap.setAngle(0); }
          });

          scene.playGroundedCharacterBounce(scene.lupa);
          scene.playGroundedCharacterBounce(scene.mossi);

          var backX = Math.max(START_X, vroomyX - 68);
          scene.tweens.add({
            targets: seekerSpr,
            scaleX: seekerBaseScaleX * 1.38,
            scaleY: seekerBaseScaleY * 1.38,
            duration: 210,
            yoyo: true,
            ease: 'Back.easeOut'
          });
          scene.tweens.add({
            targets: scene.vroomyContainer,
            x: backX,
            y: ROAD_Y - 28,
            duration: 260,
            ease: 'Back.easeOut',
            onComplete: function () {
              vroomyX = backX;
              scene.vroomyContainer.setPosition(vroomyX, ROAD_Y);
              updateTrailDots();
            }
          });

          scheduleSafe(1350, function () {
            if (appState && appState.mode === 'dokkaebi_redlight') {
              enterGreenPhase();
            }
          });
        }

        function enterTagReadyPhase() {
          if (phase === 'tag_ready' || phase === 'win') return;
          phase = 'tag_ready';
          isHolding = false;
          tapDashUntil = 0;
          goBtnWrap.setVisible(false);
          stopBadgeWrap.setVisible(false);
          redBorderGfx.setVisible(false);
          suspenseTint.setAlpha(0);
          scanConeSpr.setAlpha(0);
          freezeBubble.setVisible(false);
          if (freezeShieldSpr) freezeShieldSpr.setVisible(false);
          scene.nitroFlameOuter.setVisible(false);
          scene.nitroFlameInner.setVisible(false);

          tagWrap.setVisible(true).setScale(0.2);
          scene.tweens.add({ targets: tagWrap, scale: 1, duration: 280, ease: 'Back.easeOut' });
          scene.tweens.add({ targets: tagWrap, y: seekerHomeY - 108, duration: 480, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
          if (Audio) {
            Audio.playSunChime();
            Audio.speakBilingual('Tap the Dokkaebi!', '와! 다 왔다! 황금 땡! 버튼을 톡 터치해봐!');
          }
          showBilingualToast('TAP! 땡!', '도깨비 등 황금 버튼을 톡! 눌러 잡아요!');
        }

        function completeTagVictory() {
          if (phase !== 'tag_ready') return;
          phase = 'win';
          tagWrap.setVisible(false);
          scene.tweens.killTweensOf(tagWrap);

          if (Audio) {
            Audio.playDokkaebiClub();
            Audio.playFanfare();
            Audio.speakByKey('redlight_win');
          }
          if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' }, { silent: true });
          showBilingualToast('땡! YOU WIN!!', '우와! 땡! 도깨비 잡기 대성공! 금화 폭죽!');
          scene.spawnStarburst(seekerHomeX, seekerHomeY - 30, 26);
          scene.spawnConfettiShower();

          if (goldPouch && goldPouch.active) {
            scene.tweens.killTweensOf(goldPouch);
            goldPouch.setScale(goldBaseScale);
            scene.tweens.add({ targets: goldPouch, scaleX: goldBaseScale * 1.38, scaleY: goldBaseScale * 1.38, duration: 240, yoyo: true, repeat: 2, ease: 'Back.easeOut' });
          }
          scene.tweens.add({
            targets: seekerSpr,
            angle: 360,
            y: seekerHomeY - 88,
            duration: 640,
            yoyo: true,
            ease: 'Cubic.easeOut',
            onComplete: function () { if (seekerSpr && seekerSpr.active) seekerSpr.setAngle(0); }
          });

          level += 1;
          scheduleSafe(2200, function () {
            if (appState && appState.mode === 'dokkaebi_redlight') {
              vroomyX = START_X;
              scene.vroomyContainer.setPosition(START_X, ROAD_Y);
              updateTrailDots();
              enterGreenPhase();
            }
          });
        }

        tagHit.on('pointerdown', function (p, lx, ly, ev) {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          completeTagVictory();
        });
        seekerSpr.setInteractive({ useHandCursor: true });
        seekerSpr.on('pointerdown', function (p, lx, ly, ev) {
          if (phase === 'tag_ready') {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            completeTagVictory();
          }
        });

        // Juicy Tap-to-Hop-Dash + Hold-to-Sprint handler!
        var onDown = function () {
          if (appState && appState.mode !== 'dokkaebi_redlight') return;
          if (phase === 'tag_ready' || phase === 'win' || phase === 'caught') return;
          if (phase === 'red') {
            // Generous 550ms toddler reaction grace window right after Red starts!
            if ((scene.time.now - phaseEnteredAt) > 550) {
              handleCaughtMoving();
            }
            return;
          }
          if (phase === 'green') {
            hasEverMoved = true;
            isHolding = true;
            tapDashUntil = scene.time.now + 340;
            // Smooth snappy forward boost momentum + bouncy wheelie! (Works on car tap, GO button tap, or road tap!)
            dashBoostVel = Math.max(dashBoostVel, 520);
            scene.vroomyContainer.setAngle(-7);
            scene.spawnStarburst(vroomyX - 46, ROAD_Y + 14, 7);
            scene.tweens.killTweensOf(goBtnWrap);
            goBtnWrap.setScale(1);
            scene.tweens.add({
              targets: goBtnWrap,
              scaleX: 1.12,
              scaleY: 0.88,
              duration: 95,
              yoyo: true,
              ease: 'Back.easeOut'
            });
            if (Audio) Audio.playVroom();
          }
        };
        var onUp = function () {
          isHolding = false;
        };
        goHit.on('pointerdown', function (p, lx, ly, ev) {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          onDown();
        });
        scene.input.on('pointerdown', onDown);
        scene.input.on('pointerup', onUp);
        scene.input.on('pointerupoutside', onUp);

        scene.activeSpookyTick = function (time, delta) {
          if (phase === 'win' || phase === 'caught' || phase === 'tag_ready') return;
          var dt = Math.min(0.05, (delta || 16) / 1000);
          var sk = getSeeker();
          var wantsMove = isHolding || (time < tapDashUntil) || dashBoostVel > 25;

          if (phase === 'green') {
            if (time >= nextBeatAt) {
              if (chantStep < 5) {
                var bn = beatNodes[chantStep];
                bn.flame.setAlpha(1).setScale(bn.baseScaleX * 1.24, bn.baseScaleY * 1.24);
                if (Audio) Audio.playRedLightChantStep(chantStep);
                chantStep += 1;
                nextBeatAt = time + currentBeatMs;
              } else {
                enterWarnPhase();
              }
            }
          } else if (phase === 'warn') {
            dashBoostVel = 0;
            if (time - lastHbAt > 300) {
              lastHbAt = time;
              if (Audio) Audio.playHeartbeat(1.0);
            }
            if (time - phaseEnteredAt >= sk.warnMs) {
              enterRedPhase();
            }
          } else if (phase === 'red') {
            dashBoostVel = 0;
            if (sk.isEnder && !enderWarpedThisRed && (time - phaseEnteredAt) > sk.redMs * 0.45) {
              enderWarpedThisRed = true;
              if (Audio) Audio.playEnderWarp();
              scene.spawnStarburst(seekerSpr.x, seekerSpr.y, 10);
              var peekX = Math.max(vroomyX + 145, 580);
              seekerSpr.setPosition(peekX, seekerHomeY - 12);
              scene.spawnStarburst(peekX, seekerHomeY - 12, 10);
            }

            // Generous 550ms reaction grace window for toddlers lifting their finger!
            if ((time - phaseEnteredAt) > 550 && isHolding) {
              handleCaughtMoving();
              return;
            }

            if (time - phaseEnteredAt >= sk.redMs) {
              if (Audio) Audio.playGiggle();
              showBilingualToast('GREAT FREEZE!!', '우와! 손 떼고 얼음 성공! 안 들켰어요!');
              scene.spawnStarburst(vroomyX, ROAD_Y - 40, 12);
              enterGreenPhase();
              return;
            }
          }

          if (wantsMove && phase === 'green') {
            var moveSpeed = Math.max(isHolding ? 295 : 180, dashBoostVel);
            dashBoostVel = Math.max(0, dashBoostVel - 1150 * dt);
            vroomyX = Math.min(GOAL_X, vroomyX + moveSpeed * dt);
            scene.vroomyContainer.setPosition(vroomyX, ROAD_Y - Math.min(8, moveSpeed * 0.014) + Math.sin(time * 0.042) * 4);
            scene.vroomyContainer.setAngle(Phaser.Math.Linear(scene.vroomyContainer.angle, -4, 0.25));
            scene.nitroFlameOuter.setVisible(true);
            scene.nitroFlameInner.setVisible(true);
            updateTrailDots();
            if (time - lastStepSfxAt > 230) {
              lastStepSfxAt = time;
              if (Audio) Audio.playTiptoeStep();
            }
            if (vroomyX >= GOAL_X) {
              dashBoostVel = 0;
              scene.vroomyContainer.setAngle(0);
              enterTagReadyPhase();
            }
          } else {
            dashBoostVel = 0;
            scene.vroomyContainer.setPosition(vroomyX, ROAD_Y).setAngle(0);
            scene.nitroFlameOuter.setVisible(false);
            scene.nitroFlameInner.setVisible(false);
          }
        };

        scene.spookyCleanup = function () {
          cleanedUp = true;
          trackedTimers.forEach(function (t) { if (t && t.remove) t.remove(false); });
          trackedTimers = [];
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
      // MODE 19: "도깨비 까꿍집" (`dokkaebi_magic`) — True Tip-Peek Hide-and-Seek!
      // 5->8 HD Hanok Props (Back/Front Perspective, >=140px spacing)
      // Monster behind Prop ([0] hiderSpr -> [1] propSpr), exact opaque-bounds tip peek,
      // Empty Prop Decoy Pop (도토리묵/고추/송편), Lv.2+ King Dokkaebi + Golden Club Finale!
      // =========================================================================
      buildDokkaebiMagicMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(88, 486, 872, 486);
        if (scene.lupaContainer) scene.lupaContainer.setVisible(false);
        if (scene.mossiContainer) scene.mossiContainer.setVisible(false);

        var level = 1;
        var cleanedUp = false;
        var trackedTimers = [];
        var trackedTweens = [];

        function removeFromList(list, item) {
          var idx = list.indexOf(item);
          if (idx !== -1) list.splice(idx, 1);
        }

        function scheduleSafe(ms, fn) {
          var ev = null;
          ev = scene.time.delayedCall(ms, function () {
            if (ev) removeFromList(trackedTimers, ev);
            if (cleanedUp) return;
            fn();
          });
          if (ev) trackedTimers.push(ev);
          return ev;
        }

        function addTrackedEvent(cfg) {
          var ev = null;
          var wrappedCfg = {};
          for (var k in cfg) {
            if (Object.prototype.hasOwnProperty.call(cfg, k)) wrappedCfg[k] = cfg[k];
          }
          var origCb = cfg.callback;
          var isRepeating = Boolean(cfg.loop || (typeof cfg.repeat === 'number' && cfg.repeat > 0));
          if (typeof origCb === 'function') {
            wrappedCfg.callback = function () {
              if (!isRepeating && ev) removeFromList(trackedTimers, ev);
              return origCb.apply(this, arguments);
            };
          }
          ev = scene.time.addEvent(wrappedCfg);
          if (ev) trackedTimers.push(ev);
          return ev;
        }

        function addTrackedTween(cfg) {
          var tw = null;
          var wrappedCfg = {};
          for (var k in cfg) {
            if (Object.prototype.hasOwnProperty.call(cfg, k)) wrappedCfg[k] = cfg[k];
          }
          var origOnComplete = cfg.onComplete;
          var origOnStop = cfg.onStop;
          wrappedCfg.onComplete = function () {
            if (tw) removeFromList(trackedTweens, tw);
            if (typeof origOnComplete === 'function') {
              return origOnComplete.apply(this, arguments);
            }
          };
          wrappedCfg.onStop = function () {
            if (tw) removeFromList(trackedTweens, tw);
            if (typeof origOnStop === 'function') {
              return origOnStop.apply(this, arguments);
            }
          };
          tw = scene.tweens.add(wrappedCfg);
          if (tw) trackedTweens.push(tw);
          return tw;
        }

        function clearTimersAndTweens() {
          var timersToClear = trackedTimers.slice();
          trackedTimers = [];
          timersToClear.forEach(function (t) {
            if (t && t.remove) t.remove(false);
          });
          var tweensToClear = trackedTweens.slice();
          trackedTweens = [];
          tweensToClear.forEach(function (tw) {
            if (tw && tw.stop) {
              try { tw.stop(); } catch (e) {}
            }
          });
        }

        function cancelSpeechSafe() {
          if (typeof window !== 'undefined' && window.speechSynthesis) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
          }
        }

        function speakKoOnly(koText) {
          if (Audio && Audio.speakBilingual) {
            Audio.speakBilingual('', koText, { priority: true });
          }
        }

        function createTexObj(x, y, texKey, frameOrNull, sizePx, depth) {
          var obj;
          if (frameOrNull !== null && frameOrNull !== undefined && scene.textures.exists(texKey)) {
            obj = scene.add.sprite(x, y, texKey, frameOrNull);
          } else {
            obj = scene.add.image(x, y, texKey);
          }
          obj.setDisplaySize(sizePx, sizePx);
          if (typeof depth === 'number') obj.setDepth(depth);
          obj._baseScaleX = obj.scaleX;
          obj._baseScaleY = obj.scaleY;
          return obj;
        }

        // Exact measured opaque body bounds of all 8 HD props (closed_door replaces open-arch tile_gate!)
        var ALL_SLOTS = [
          {
            id: 'wardrobe', name: '장롱', sheet: 'spooky_props_sheet', frame: 4,
            x: 138, y: 256, size: 164, depth: 24, isBig: true, sideY: -0.04,
            allowedDirs: ['top', 'right'],
            bounds: { l: 0.14, r: 0.86, t: 0.06, b: 0.93 }
          },
          {
            id: 'folding_screen', name: '병풍', sheet: 'spooky_props_sheet', frame: 2,
            x: 368, y: 244, size: 162, depth: 22, isBig: true, sideY: -0.04,
            allowedDirs: ['top', 'left', 'right'],
            bounds: { l: 0.06, r: 0.93, t: 0.11, b: 0.89 }
          },
          {
            id: 'closed_door', name: '나무문', sheet: 'spooky_night_sheet', frame: 8,
            x: 594, y: 244, size: 162, depth: 22, isBig: true, sideY: -0.04,
            // 100% opaque closed arched wooden door (zero doorway leg leak!)
            allowedDirs: ['top', 'left', 'right'],
            bounds: { l: 0.18, r: 0.82, t: 0.06, b: 0.94 }
          },
          {
            id: 'jangdok', name: '장독대', sheet: 'spooky_props_sheet', frame: 0,
            x: 822, y: 256, size: 156, depth: 24, isBig: false, sideY: -0.04,
            allowedDirs: ['top', 'left'],
            bounds: { l: 0.14, r: 0.86, t: 0.08, b: 0.92 }
          },
          {
            id: 'stump', name: '나무 그루터기', sheet: 'spooky_props_sheet', frame: 3,
            x: 170, y: 408, size: 176, depth: 37, isBig: false, sideY: -0.04,
            allowedDirs: ['top', 'right'],
            bounds: { l: 0.14, r: 0.86, t: 0.11, b: 0.91 }
          },
          {
            id: 'treasure_chest', name: '보물 궤짝', sheet: 'spooky_props_sheet', frame: 1,
            x: 378, y: 416, size: 174, depth: 38, isBig: false, sideY: -0.04,
            allowedDirs: ['top', 'left', 'right'],
            bounds: { l: 0.07, r: 0.93, t: 0.15, b: 0.84 }
          },
          {
            id: 'cauldron', name: '마녀 가마솥', sheet: 'spooky_night_sheet', frame: 12,
            x: 586, y: 416, size: 174, depth: 38, isBig: false, sideY: 0.15,
            allowedDirs: ['top', 'left', 'right'],
            bounds: { l: 0.16, r: 0.84, t: 0.36, b: 0.94 }
          },
          {
            id: 'sarcophagus', name: '고대 석함', sheet: 'spooky_night_sheet', frame: 11,
            x: 794, y: 408, size: 184, depth: 37, isBig: false, sideY: -0.04,
            allowedDirs: ['top', 'left'],
            bounds: { l: 0.09, r: 0.91, t: 0.16, b: 0.86 }
          }
        ];

        // Pixel-alpha calibrated shifts [Lv.1(84%), Lv.2(87%), Lv.3(89%), Lv.4+(90.5%)]
        // Verified across all valid (prop, monster, dir) combos with zero complete-hide!
        var TIP_PEEK_SHIFTS = {
          wardrobe: {
            dokkaebi_blue: { top: [44, 41, 40, 39], right: [42, 40, 39, 38] },
            boo_ghost: { top: [43, 41, 39, 37], right: [42, 39, 37, 36] },
            shadow_ender: { top: [40, 38, 36, 34], right: [45, 44, 43, 43] },
            pumpkin_ghost: { top: [47, 44, 43, 41], right: [37, 34, 33, 31] },
            purple_spider: { top: [52, 49, 48, 47], right: [36, 34, 33, 32] },
            midnight_bat: { top: [58, 56, 55, 54], right: [37, 35, 33, 32] },
            dokkaebi_king: { top: [47, 45, 43, 42], right: [42, 40, 39, 38] }
          },
          folding_screen: {
            dokkaebi_blue: { top: [33, 30, 29, 27], left: [51, 49, 47, 46], right: [54, 52, 51, 50] },
            boo_ghost: { top: [32, 30, 28, 26], left: [43, 41, 40, 39], right: [54, 51, 49, 48] },
            shadow_ender: { top: [27, 24, 23, 21], left: [57, 56, 55, 55], right: [57, 56, 55, 55] },
            pumpkin_ghost: { top: [36, 34, 32, 30], left: [48, 46, 44, 43], right: [49, 47, 45, 43] },
            purple_spider: { top: [40, 37, 36, 34], left: [48, 46, 45, 44], right: [48, 46, 45, 44] },
            midnight_bat: { top: [45, 44, 42, 41], left: [49, 47, 46, 44], right: [49, 47, 46, 44] },
            dokkaebi_king: { top: [36, 33, 31, 29], left: [54, 52, 50, 49], right: [54, 52, 51, 50] }
          },
          closed_door: {
            dokkaebi_blue: { top: [43, 41, 39, 38], left: [31, 28, 27, 25], right: [33, 31, 30, 29] },
            boo_ghost: { top: [41, 38, 37, 35], left: [23, 21, 19, 18], right: [33, 30, 29, 27] },
            shadow_ender: { top: [41, 39, 37, 36], left: [36, 35, 34, 34], right: [36, 35, 34, 33] },
            pumpkin_ghost: { top: [44, 42, 41, 40], left: [28, 26, 24, 23], right: [28, 26, 24, 23] },
            purple_spider: { top: [49, 47, 47, 46], left: [28, 26, 25, 24], right: [28, 26, 25, 24] },
            midnight_bat: { top: [54, 53, 52, 51], left: [29, 27, 26, 24], right: [29, 27, 26, 24] },
            dokkaebi_king: { top: [46, 44, 42, 41], left: [32, 30, 29, 27], right: [33, 31, 30, 29] }
          },
          jangdok: {
            dokkaebi_blue: { top: [43, 40, 39, 37], left: [34, 32, 30, 29] },
            boo_ghost: { top: [41, 38, 37, 35], left: [27, 25, 24, 22] },
            shadow_ender: { top: [39, 37, 35, 34], left: [39, 38, 37, 35] },
            pumpkin_ghost: { top: [44, 42, 40, 39], left: [32, 30, 29, 28] },
            purple_spider: { top: [49, 47, 46, 45], left: [33, 31, 29, 29] },
            midnight_bat: { top: [55, 54, 53, 52], left: [35, 33, 31, 30] }
          },
          stump: {
            dokkaebi_blue: { top: [43, 41, 39, 37], right: [33, 30, 28, 26] },
            boo_ghost: { top: [42, 39, 37, 35], right: [33, 29, 26, 24] },
            shadow_ender: { top: [40, 37, 35, 34], right: [36, 33, 31, 30] },
            pumpkin_ghost: { top: [46, 43, 42, 40], right: [26, 23, 21, 19] },
            purple_spider: { top: [51, 48, 46, 45], right: [25, 22, 20, 19] },
            midnight_bat: { top: [58, 55, 54, 53], right: [26, 21, 19, 18] }
          },
          treasure_chest: {
            dokkaebi_blue: { top: [33, 30, 28, 27], left: [51, 49, 47, 45], right: [54, 52, 51, 50] },
            boo_ghost: { top: [31, 28, 26, 25], left: [43, 40, 39, 38], right: [54, 51, 49, 48] },
            shadow_ender: { top: [28, 25, 23, 22], left: [56, 55, 54, 53], right: [57, 56, 55, 54] },
            pumpkin_ghost: { top: [35, 33, 31, 30], left: [49, 46, 44, 43], right: [49, 46, 45, 44] },
            purple_spider: { top: [40, 38, 36, 35], left: [50, 47, 45, 44], right: [50, 48, 46, 44] },
            midnight_bat: { top: [47, 45, 43, 42], left: [50, 48, 46, 44], right: [51, 48, 46, 44] }
          },
          cauldron: {
            dokkaebi_blue: { top: [17, 13, 9, 7], left: [39, 37, 36, 35], right: [39, 37, 36, 34] },
            boo_ghost: { top: [15, 11, 8, 6], left: [27, 24, 22, 21], right: [42, 39, 38, 37] },
            shadow_ender: { top: [11, 8, 6, 5], left: [47, 45, 44, 43], right: [46, 45, 44, 43] },
            pumpkin_ghost: { top: [16, 13, 11, 10], left: [37, 34, 32, 31], right: [35, 33, 31, 30] },
            purple_spider: { top: [22, 19, 17, 16], left: [35, 32, 30, 29], right: [34, 32, 30, 28] },
            midnight_bat: { top: [29, 27, 26, 25], left: [38, 35, 32, 31], right: [38, 34, 32, 30] }
          },
          sarcophagus: {
            dokkaebi_blue: { top: [34, 31, 29, 27], left: [51, 49, 47, 46] },
            boo_ghost: { top: [33, 30, 28, 26], left: [42, 39, 38, 37] },
            shadow_ender: { top: [29, 26, 24, 23], left: [58, 56, 55, 54] },
            pumpkin_ghost: { top: [36, 33, 31, 30], left: [50, 48, 47, 45] },
            purple_spider: { top: [41, 39, 38, 36], left: [52, 50, 48, 46] },
            midnight_bat: { top: [48, 47, 45, 44], left: [53, 50, 47, 45] }
          }
        };

        // Exact measured opaque bounds of hiding monsters (ZERO frame 6!)
        var HIDER_POOL = [
          {
            id: 'dokkaebi_blue', name: '청도깨비', key: 'dokkaebi_creep_clean',
            shyKey: 'dokkaebi_shy_clean', bounds: { l: 0.15, r: 0.85, t: 0.06, b: 0.94 }
          },
          {
            id: 'boo_ghost', name: '부끄유령', key: 'boo_ghost_creep_clean',
            shyKey: 'boo_ghost_shy_clean', bounds: { l: 0.10, r: 0.90, t: 0.06, b: 0.94 }
          },
          {
            id: 'shadow_ender', name: '보라눈 그림자', key: 'shadow_ender_clean',
            shyKey: 'shadow_ender_clean', bounds: { l: 0.30, r: 0.70, t: 0.06, b: 0.94 }
          },
          {
            id: 'pumpkin_ghost', name: '호박유령', sheet: 'spooky_night_sheet', frame: 2,
            bounds: { l: 0.13, r: 0.86, t: 0.05, b: 0.94 }
          },
          {
            id: 'purple_spider', name: '거미', sheet: 'spooky_night_sheet', frame: 0,
            bounds: { l: 0.05, r: 0.94, t: 0.16, b: 0.84 }
          },
          {
            id: 'midnight_bat', name: '박쥐', sheet: 'spooky_night_sheet', frame: 1,
            bounds: { l: 0.05, r: 0.94, t: 0.23, b: 0.77 }
          }
        ];

        var KING_HIDER = {
          id: 'dokkaebi_king', name: '대왕 적도깨비', key: 'dokkaebi_king_clean',
          shyKey: 'dokkaebi_king_clean', isKing: true,
          bounds: { l: 0.19, r: 0.80, t: 0.06, b: 0.94 }
        };

        var DECOY_PROPS = [
          { frame: 12, name: '도토리묵' },
          { frame: 13, name: '매운 고추' },
          { frame: 14, name: '송편' }
        ];

        function getLevelSlotIndices(lv) {
          if (lv === 1) return [0, 1, 2, 5, 6];             // 5 props
          if (lv === 2) return [0, 1, 2, 3, 5, 6];          // 6 props
          if (lv === 3) return [0, 1, 2, 3, 4, 5, 6];       // 7 props
          return [0, 1, 2, 3, 4, 5, 6, 7];                  // 8 props
        }

        function getLevelPeekProfile(lv) {
          // Proportional tip reveal scaled strictly harder Lv.1 -> Lv.4+ (min 10px clamp on fallback)
          if (lv === 1) return { tipRatio: 0.22, swayPx: 6 };
          if (lv === 2) return { tipRatio: 0.18, swayPx: 5 };
          if (lv === 3) return { tipRatio: 0.14, swayPx: 4 };
          return { tipRatio: 0.11, swayPx: 4 };
        }

        var vignetteKey = 'hanok_peek_vignette';
        if (!scene.textures.exists(vignetteKey)) {
          var vt = scene.textures.createCanvas(vignetteKey, 960, 540);
          var vc = vt.getContext();
          if (vc) {
            var vg = vc.createRadialGradient(480, 260, 180, 480, 260, 560);
            vg.addColorStop(0, 'rgba(10, 8, 28, 0.02)');
            vg.addColorStop(1, 'rgba(4, 2, 14, 0.52)');
            vc.fillStyle = vg;
            vc.fillRect(0, 0, 960, 540);
            vt.refresh();
          }
        }

        function spawnGoldCoinShower(cx, cy, count) {
          for (var ci = 0; ci < count; ci++) {
            var coin = scene.textures.exists('spooky_props_sheet')
              ? createTexObj(cx, cy, 'spooky_props_sheet', 15, 50, 76)
              : createTexObj(cx, cy, 'dokkaebi_flame_clean', null, 44, 76);
            scene.foregroundFxContainer.add(coin);
            var ang = -Math.PI * 0.92 + (Math.PI * 0.84 * ci) / Math.max(1, count - 1);
            (function (cObj) {
              addTrackedTween({
                targets: cObj,
                x: cx + Math.cos(ang) * Phaser.Math.Between(125, 250),
                y: cy + Math.sin(ang) * Phaser.Math.Between(95, 195),
                angle: Phaser.Math.Between(-240, 240),
                alpha: { from: 1, to: 0 },
                duration: 820,
                ease: 'Cubic.easeOut',
                onComplete: function () {
                  if (cObj && cObj.active) cObj.destroy();
                }
              });
            })(coin);
          }
        }

        function startBooHouseRound() {
          clearTimersAndTweens();
          cancelSpeechSafe();
          scene.modeContainer.removeAll(true);
          scene.foregroundFxContainer.removeAll(true);
          scene.activeSpookyTick = null;

          var slotIndices = getLevelSlotIndices(level);
          var hasKingFinale = level >= 2;
          var regularGoal = level === 1 ? 3 : (level <= 3 ? 4 : 5);
          var totalGoal = regularGoal + (hasKingFinale ? 1 : 0);
          var clearedCount = 0;
          var busy = true;
          var roundCleared = false;
          var lastHiddenIdx = -1;
          var currentHiderIdx = -1;
          var currentHiderDef = null;
          var currentPeekDir = 'top';
          var currentPeekVec = { dx: 0, dy: -1, baseX: 0, baseY: 0 };
          var peekLoopTween = null;
          var idleHintTimer = null;
          var lastMissVoiceAt = 0;
          var peekProfile = getLevelPeekProfile(level);
          var slots = [];

          // Subtle room vignette (under props) + blackout blink overlay (added last!)
          var vigImg = scene.add.image(480, 270, vignetteKey).setDepth(12);
          scene.modeContainer.add(vigImg);
          var blackoutRect = scene.add.rectangle(480, 270, 960, 540, 0x020108, 0).setDepth(86);

          // Top HUD Pill (y <= 78 clearance guaranteed!)
          var hudW = Math.max(330, 178 + totalGoal * 42);
          var hudBg = drawRoundedCard(scene, 480, 40, hudW, 50, 24, 0x1e1b4b, 0.94, 0xfbbf24, 3).setDepth(78);
          var lvTxt = scene.add.text(480 - hudW / 2 + 52, 40, 'Lv.' + level, {
            fontFamily: FONT_STACK, fontSize: '20px', fontStyle: '900', color: '#FEF08A'
          }).setOrigin(0.5).setDepth(79);
          var propCountTxt = scene.add.text(480 + hudW / 2 - 52, 40, '0/' + totalGoal, {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: '900', color: '#FFFFFF'
          }).setOrigin(0.5).setDepth(79);
          scene.foregroundFxContainer.add([hudBg, lvTxt, propCountTxt]);

          var slotBadges = [];
          var badgeStartX = 480 - ((totalGoal - 1) * 38) / 2;
          for (var bi = 0; bi < totalGoal; bi++) {
            var bx = badgeStartX + bi * 38;
            var isBossSlot = hasKingFinale && bi === totalGoal - 1;
            var plate = scene.add.circle(bx, 40, 15, 0x334155, 0.95)
              .setStrokeStyle(2.5, isBossSlot ? 0xf87171 : 0x64748b, 1)
              .setDepth(79);
            var bIcon = isBossSlot && scene.textures.exists('dokkaebi_king_clean')
              ? createTexObj(bx, 40, 'dokkaebi_king_clean', null, 24, 80)
              : createTexObj(bx, 40, 'dokkaebi_flame_clean', null, 22, 80);
            bIcon.setAlpha(isBossSlot ? 0.55 : 0.25);
            scene.foregroundFxContainer.add([plate, bIcon]);
            slotBadges.push({ plate: plate, icon: bIcon });
          }

          function updateHud(litIdx) {
            propCountTxt.setText(clearedCount + '/' + totalGoal);
            var sb = slotBadges[litIdx];
            if (!sb) return;
            sb.plate.setFillStyle(0xfbbf24, 1).setStrokeStyle(2.5, 0xffffff, 1);
            if (scene.textures.exists('spooky_props_sheet')) {
              sb.icon.setTexture('spooky_props_sheet', 15).setDisplaySize(24, 24);
              sb.icon._baseScaleX = sb.icon.scaleX;
              sb.icon._baseScaleY = sb.icon.scaleY;
            }
            sb.icon.setAlpha(1).setScale(sb.icon._baseScaleX * 0.35, sb.icon._baseScaleY * 0.35);
            addTrackedTween({
              targets: sb.icon,
              scaleX: sb.icon._baseScaleX * 1.28,
              scaleY: sb.icon._baseScaleY * 1.28,
              duration: 240,
              ease: 'Back.easeOut',
              onComplete: function () {
                if (sb.icon && sb.icon.active) {
                  addTrackedTween({
                    targets: sb.icon,
                    scaleX: sb.icon._baseScaleX,
                    scaleY: sb.icon._baseScaleY,
                    duration: 180
                  });
                }
              }
            });
          }

          function stopPeekAndIdle() {
            if (peekLoopTween) {
              try { peekLoopTween.stop(); } catch (e) {}
              removeFromList(trackedTweens, peekLoopTween);
              peekLoopTween = null;
            }
            if (idleHintTimer) {
              idleHintTimer.remove(false);
              removeFromList(trackedTimers, idleHintTimer);
              idleHintTimer = null;
            }
          }

          function buildSlotContainer(sd, slotArrIdx) {
            var wrap = scene.add.container(sd.x, sd.y).setDepth(sd.depth);

            // [0] Hidden monster BEHIND prop (strictly index 0!)
            var hiderSpr = createTexObj(0, 0, 'dokkaebi_creep_clean', null, Math.round(sd.size * 0.66));
            hiderSpr.setVisible(false);

            // [1] Opaque HD prop IN FRONT (covers 82-90% of monster!)
            var propSpr = createTexObj(0, 0, sd.sheet, sd.frame, sd.size);

            // [2] Empty-prop decoy pop item (도토리묵/매운고추/송편 — hidden until miss tap)
            var decoySpr = createTexObj(0, 0, 'spooky_props_sheet', 12, 74);
            decoySpr.setVisible(false).setAlpha(0);

            // [3] Giant toddler-friendly hit area
            var hitR = Math.round(sd.size * 0.48);
            var hit = scene.add.circle(0, 0, hitR, 0xffffff, 0.001).setInteractive({ useHandCursor: true });

            wrap.add([hiderSpr, propSpr, decoySpr, hit]);
            scene.modeContainer.add(wrap);

            var slotObj = {
              def: sd,
              idx: slotArrIdx,
              wrap: wrap,
              hiderSpr: hiderSpr,
              propSpr: propSpr,
              decoySpr: decoySpr,
              hit: hit,
              decoyBusy: false
            };

            hit.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (cleanedUp || roundCleared || busy) return;
              handleSlotTap(slotObj);
            });

            return slotObj;
          }

          slotIndices.forEach(function (globalIdx, arrIdx) {
            slots.push(buildSlotContainer(ALL_SLOTS[globalIdx], arrIdx));
          });
          if (scene.modeContainer && scene.modeContainer.sort) {
            scene.modeContainer.sort('depth');
          }

          // Keep blackoutRect strictly on top of all HUD/slots
          scene.foregroundFxContainer.add(blackoutRect);

          function applyMonsterTexture(spr, mDef, sizePx, useShy) {
            if (mDef.key && scene.textures.exists(mDef.key)) {
              var texKey = (useShy && mDef.shyKey && scene.textures.exists(mDef.shyKey)) ? mDef.shyKey : mDef.key;
              spr.setTexture(texKey);
            } else {
              spr.setTexture(mDef.sheet, mDef.frame);
            }
            spr.setDisplaySize(sizePx, sizePx);
            spr._baseScaleX = spr.scaleX;
            spr._baseScaleY = spr.scaleY;
          }

          function computeTipPeekPlacement(slotDef, mDef, dir, prof, lv) {
            var hSize = Math.round(slotDef.size * (mDef.isKing ? 0.72 : 0.66));
            var sideYOffset = slotDef.size * (typeof slotDef.sideY === 'number' ? slotDef.sideY : -0.04);
            var lvIdx = Math.min(3, Math.max(0, (lv || 1) - 1));
            var calibratedShift = (
              TIP_PEEK_SHIFTS[slotDef.id] &&
              TIP_PEEK_SHIFTS[slotDef.id][mDef.id] &&
              TIP_PEEK_SHIFTS[slotDef.id][mDef.id][dir]
            ) ? TIP_PEEK_SHIFTS[slotDef.id][mDef.id][dir][lvIdx] : null;

            if (typeof calibratedShift === 'number') {
              if (dir === 'left') {
                return { hSize: hSize, x: -calibratedShift, y: sideYOffset, angle: -18, dx: -1, dy: 0 };
              }
              if (dir === 'right') {
                return { hSize: hSize, x: calibratedShift, y: sideYOffset, angle: 18, dx: 1, dy: 0 };
              }
              return { hSize: hSize, x: 0, y: -calibratedShift, angle: 0, dx: 0, dy: -1 };
            }

            // Proportional fallback (clamped >= 10px)
            var pb = slotDef.bounds;
            var mb = mDef.bounds;
            var mOpW = (mb.r - mb.l) * hSize;
            var mOpH = (mb.b - mb.t) * hSize;
            var span = dir === 'top' ? mOpH : mOpW;
            var tipAmt = Math.max(10, Math.round(span * prof.tipRatio));

            var propTop = (0.5 - pb.t) * slotDef.size;
            var propLeft = (0.5 - pb.l) * slotDef.size;
            var propRight = (pb.r - 0.5) * slotDef.size;

            var mTop = (0.5 - mb.t) * hSize;
            var mLeft = (0.5 - mb.l) * hSize;
            var mRight = (mb.r - 0.5) * hSize;

            if (dir === 'left') {
              return { hSize: hSize, x: -(propLeft + tipAmt - mLeft), y: sideYOffset, angle: -18, dx: -1, dy: 0 };
            }
            if (dir === 'right') {
              return { hSize: hSize, x: propRight + tipAmt - mRight, y: sideYOffset, angle: 18, dx: 1, dy: 0 };
            }
            return { hSize: hSize, x: 0, y: -(propTop + tipAmt - mTop), angle: 0, dx: 0, dy: -1 };
          }

          function startLivingPeekLoop(slotObj) {
            stopPeekAndIdle();
            var hs = slotObj.hiderSpr;
            var pv = currentPeekVec;
            var sway = peekProfile.swayPx + 2;
            peekLoopTween = addTrackedTween({
              targets: hs,
              x: pv.baseX + pv.dx * sway,
              y: pv.baseY + pv.dy * sway,
              duration: Phaser.Math.Between(1400, 2100),
              yoyo: true,
              repeat: -1,
              ease: 'Sine.easeInOut'
            });

            // 6.5s gentle No-Fail hint nudge
            idleHintTimer = scheduleSafe(6500, function () {
              if (cleanedUp || roundCleared || busy) return;
              nudgeTrueHiderHint(14, true);
            });
          }

          function nudgeTrueHiderHint(extraPx, speakHint) {
            if (cleanedUp || roundCleared || currentHiderIdx < 0) return;
            var so = slots[currentHiderIdx];
            if (!so || !so.hiderSpr || !so.hiderSpr.active) return;
            if (peekLoopTween) {
              try { peekLoopTween.stop(); } catch (e) {}
              removeFromList(trackedTweens, peekLoopTween);
              peekLoopTween = null;
            }
            var pv = currentPeekVec;
            scene.tweens.killTweensOf(so.hiderSpr);
            so.hiderSpr.setPosition(pv.baseX, pv.baseY);
            if (speakHint) {
              speakKoOnly('히히~ 여기 숨어있지롱! 잘 찾아봐!');
            }
            addTrackedTween({
              targets: so.hiderSpr,
              x: pv.baseX + pv.dx * extraPx,
              y: pv.baseY + pv.dy * extraPx,
              duration: 240,
              yoyo: true,
              repeat: 1,
              ease: 'Sine.easeInOut',
              onComplete: function () {
                if (!cleanedUp && !roundCleared && !busy && currentHiderIdx === so.idx) {
                  startLivingPeekLoop(so);
                }
              }
            });
          }

          function resetAllPropsVisual() {
            slots.forEach(function (so) {
              scene.tweens.killTweensOf(so.hiderSpr);
              scene.tweens.killTweensOf(so.propSpr);
              scene.tweens.killTweensOf(so.decoySpr);
              so.hiderSpr.setVisible(false).setAngle(0).setPosition(0, 0).clearTint();
              so.propSpr.setAngle(0).setPosition(0, 0).setScale(so.propSpr._baseScaleX, so.propSpr._baseScaleY);
              so.decoySpr.setVisible(false).setAlpha(0).setPosition(0, 0);
              so.decoyBusy = false;
            });
          }

          function hideNextMonster() {
            if (cleanedUp || roundCleared) return;
            busy = true;
            stopPeekAndIdle();
            resetAllPropsVisual();

            var isKingTurn = hasKingFinale && clearedCount >= regularGoal;
            currentHiderDef = isKingTurn
              ? KING_HIDER
              : HIDER_POOL[Phaser.Math.Between(0, HIDER_POOL.length - 1)];

            // Choose a DIFFERENT prop slot from previous turn (King prefers big wardrobe/folding_screen/tile_gate!)
            var candidateIdxs = slots.map(function (so) { return so.idx; }).filter(function (idx) {
              if (slots.length > 1 && idx === lastHiddenIdx) return false;
              if (isKingTurn && !slots[idx].def.isBig) return false;
              return true;
            });
            if (candidateIdxs.length === 0) {
              candidateIdxs = slots.map(function (so) { return so.idx; });
            }
            currentHiderIdx = candidateIdxs[Phaser.Math.Between(0, candidateIdxs.length - 1)];
            lastHiddenIdx = currentHiderIdx;

            var targetSlot = slots[currentHiderIdx];
            var dirs = targetSlot.def.allowedDirs || ['top', 'left', 'right'];
            var peekDir = dirs[Phaser.Math.Between(0, dirs.length - 1)];
            currentPeekDir = peekDir;

            var placement = computeTipPeekPlacement(targetSlot.def, currentHiderDef, peekDir, peekProfile, level);
            currentPeekVec = {
              dx: placement.dx,
              dy: placement.dy,
              baseX: placement.x,
              baseY: placement.y
            };

            applyMonsterTexture(targetSlot.hiderSpr, currentHiderDef, placement.hSize, false);
            targetSlot.hiderSpr
              .setPosition(placement.x, placement.y)
              .setAngle(placement.angle)
              .setAlpha(1)
              .setVisible(true);

            // Soft non-flashing veil while monster secretly moves into place
            if (scene.foregroundFxContainer && scene.foregroundFxContainer.bringToTop) {
              scene.foregroundFxContainer.bringToTop(blackoutRect);
            }
            addTrackedTween({ targets: blackoutRect, alpha: 0.48, duration: 140 });
            speakKoOnly(isKingTurn
              ? '우르릉! 대왕 도깨비가 어디 숨었을까?'
              : '꼭꼭 숨어라~ 어디 숨었을까?');
            showBilingualToast(isKingTurn ? 'BOSS HIDE!' : 'HIDE & SEEK!', isKingTurn ? '대왕 도깨비가 어디 숨었을까?' : '꼭꼭 숨어라~ 끝트머리를 찾아봐!');

            scheduleSafe(260, function () {
              if (cleanedUp || roundCleared) return;
              addTrackedTween({
                targets: blackoutRect,
                alpha: 0,
                duration: 280,
                onComplete: function () {
                  if (cleanedUp || roundCleared) return;
                  busy = false;
                  startLivingPeekLoop(targetSlot);
                }
              });
            });
          }

          function handleFoundHider(slotObj) {
            busy = true;
            stopPeekAndIdle();
            var mDef = currentHiderDef;
            var tiltSign = currentPeekDir === 'left' ? 1 : -1;

            // Creak door + prop swings aside!
            if (Audio) Audio.playCreakDoor();
            addTrackedTween({
              targets: slotObj.propSpr,
              x: tiltSign * 38,
              angle: tiltSign * 22,
              scaleX: slotObj.propSpr._baseScaleX * 0.94,
              scaleY: slotObj.propSpr._baseScaleY * 1.05,
              duration: 260,
              ease: 'Back.easeOut'
            });

            // Hide slot's behind-prop sprite & pop HUGE shy/surprised sprite on TOP layer!
            slotObj.hiderSpr.setVisible(false);
            var popSize = mDef.isKing ? 268 : 228;
            var popSpr = createTexObj(slotObj.def.x, slotObj.def.y, 'dokkaebi_creep_clean', null, popSize, 68);
            applyMonsterTexture(popSpr, mDef, popSize, true);
            popSpr.setScale(popSpr._baseScaleX * 0.35, popSpr._baseScaleY * 0.35);
            scene.foregroundFxContainer.add(popSpr);

            if (Audio) {
              Audio.playGiggle();
              if (mDef.isKing) Audio.playHeavyStomp();
              else Audio.playJumpScareSting();
            }
            scene.cameras.main.shake(mDef.isKing ? 260 : 180, mDef.isKing ? 0.016 : 0.011);
            scene.spawnStarburst(slotObj.def.x, slotObj.def.y, mDef.isKing ? 26 : 18);
            spawnGoldCoinShower(slotObj.def.x, slotObj.def.y - 10, mDef.isKing ? 10 : 6);
            if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'mossi' }, { silent: true });

            addTrackedTween({
              targets: popSpr,
              x: 480,
              y: 262,
              scaleX: popSpr._baseScaleX * 1.12,
              scaleY: popSpr._baseScaleY * 1.12,
              duration: 300,
              ease: 'Back.easeOut',
              onComplete: function () {
                if (cleanedUp || roundCleared) {
                  if (popSpr && popSpr.active) popSpr.destroy();
                  return;
                }
                addTrackedTween({
                  targets: popSpr,
                  angle: { from: -8, to: 8 },
                  duration: 240,
                  yoyo: true,
                  repeat: 2
                });
              }
            });

            if (mDef.isKing) {
              speakKoOnly('으악! 들켰다! 대왕 도깨비다! 황금 방망이로 뚝딱 해봐!');
              showBilingualToast('FOUND KING!!', '으악! 들켰다! 황금 방망이로 뚝딱!');
              clearedCount += 1;
              updateHud(clearedCount - 1);
              scheduleSafe(1600, function () {
                if (cleanedUp || roundCleared) {
                  if (popSpr && popSpr.active) popSpr.destroy();
                  return;
                }
                showGoldenClubFinale(popSpr);
              });
              return;
            }

            speakKoOnly('으악! 들켰다! 까꿍! 어떻게 찾았지? 히히!');
            showBilingualToast('FOUND!!', '으악! 들켰다! 까꿍! ' + mDef.name + '!');
            clearedCount += 1;
            updateHud(clearedCount - 1);

            scheduleSafe(2600, function () {
              if (cleanedUp || roundCleared) {
                if (popSpr && popSpr.active) popSpr.destroy();
                return;
              }
              addTrackedTween({
                targets: popSpr,
                scaleX: popSpr._baseScaleX * 0.16,
                scaleY: popSpr._baseScaleY * 0.16,
                alpha: 0,
                angle: 360,
                duration: 320,
                ease: 'Cubic.easeIn',
                onComplete: function () {
                  if (popSpr && popSpr.active) popSpr.destroy();
                  if (clearedCount >= totalGoal) {
                    triggerRoundComplete();
                  } else {
                    hideNextMonster();
                  }
                }
              });
            });
          }

          function handleEmptyPropMiss(slotObj) {
            if (slotObj.decoyBusy) return;
            slotObj.decoyBusy = true;
            if (Audio) Audio.playPop();

            // Prop wobbles ("덜컹!")
            scene.tweens.killTweensOf(slotObj.propSpr);
            slotObj.propSpr.setAngle(0);
            addTrackedTween({
              targets: slotObj.propSpr,
              angle: { from: -9, to: 9 },
              duration: 95,
              yoyo: true,
              repeat: 2,
              onComplete: function () {
                if (slotObj.propSpr && slotObj.propSpr.active) slotObj.propSpr.setAngle(0);
              }
            });

            // Pop random decoy Hanok food prop (도토리묵 12 / 매운 고추 13 / 송편 14)
            var decoy = DECOY_PROPS[Phaser.Math.Between(0, DECOY_PROPS.length - 1)];
            scene.tweens.killTweensOf(slotObj.decoySpr);
            if (scene.textures.exists('spooky_props_sheet')) {
              slotObj.decoySpr.setTexture('spooky_props_sheet', decoy.frame).setDisplaySize(74, 74);
              slotObj.decoySpr._baseScaleX = slotObj.decoySpr.scaleX;
              slotObj.decoySpr._baseScaleY = slotObj.decoySpr.scaleY;
            }
            slotObj.decoySpr
              .setPosition(0, -18)
              .setVisible(true)
              .setAlpha(1)
              .setScale(slotObj.decoySpr._baseScaleX * 0.35, slotObj.decoySpr._baseScaleY * 0.35);

            addTrackedTween({
              targets: slotObj.decoySpr,
              y: -slotObj.def.size * 0.56,
              scaleX: slotObj.decoySpr._baseScaleX * 1.15,
              scaleY: slotObj.decoySpr._baseScaleY * 1.15,
              duration: 240,
              ease: 'Back.easeOut',
              onComplete: function () {
                scheduleSafe(750, function () {
                  if (!slotObj.decoySpr || !slotObj.decoySpr.active) {
                    slotObj.decoyBusy = false;
                    return;
                  }
                  addTrackedTween({
                    targets: slotObj.decoySpr,
                    y: -14,
                    alpha: 0,
                    scaleX: slotObj.decoySpr._baseScaleX * 0.4,
                    scaleY: slotObj.decoySpr._baseScaleY * 0.4,
                    duration: 200,
                    onComplete: function () {
                      if (slotObj.decoySpr && slotObj.decoySpr.active) slotObj.decoySpr.setVisible(false);
                      slotObj.decoyBusy = false;
                    }
                  });
                });
              }
            });

            // 900ms voice cooldown on empty taps
            var nowMs = Date.now();
            if (nowMs - lastMissVoiceAt >= 900) {
              lastMissVoiceAt = nowMs;
              speakKoOnly('어? 여긴 없네! 다른 데를 잘 살펴봐!');
            }
            showBilingualToast('EMPTY!', '어? ' + decoy.name + '만 있네! 여긴 없어요!');

            // True hider peeks 10px extra as subtle visual nudge!
            nudgeTrueHiderHint(10, false);
          }

          function handleSlotTap(slotObj) {
            if (slotObj.idx === currentHiderIdx) {
              handleFoundHider(slotObj);
            } else {
              handleEmptyPropMiss(slotObj);
            }
          }

          function showGoldenClubFinale(kingPopSpr) {
            if (roundCleared) return;
            var bonksLeft = 3;
            var clubWrap = scene.add.container(480, 392).setDepth(78).setScale(0.2);
            var clubBg = drawRoundedCard(scene, 0, 0, 294, 108, 28, 0xd97706, 0.96, 0xfef08a, 4.5);
            var clubIcon = scene.textures.exists('spooky_props_sheet')
              ? createTexObj(-84, 0, 'spooky_props_sheet', 6, 82, 79)
              : null;
            var clubTxt = scene.add.text(38, 0, '뚝딱! (3)', {
              fontFamily: FONT_STACK, fontSize: '28px', fontStyle: '900', color: '#FFFFFF',
              stroke: '#78350f', strokeThickness: 4
            }).setOrigin(0.5);
            var clubHit = scene.add.rectangle(0, 0, 314, 126, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
            clubWrap.add(clubIcon ? [clubBg, clubIcon, clubTxt, clubHit] : [clubBg, clubTxt, clubHit]);
            scene.foregroundFxContainer.add(clubWrap);

            addTrackedTween({
              targets: clubWrap,
              scaleX: 1,
              scaleY: 1,
              duration: 280,
              ease: 'Back.easeOut'
            });

            clubHit.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (cleanedUp || roundCleared || bonksLeft <= 0) return;
              bonksLeft -= 1;
              if (Audio) {
                Audio.playDokkaebiClub();
                Audio.playHeavyStomp();
              }
              scene.cameras.main.shake(170, 0.013);
              scene.spawnStarburst(480, 260, 22);
              if (clubIcon) {
                scene.tweens.killTweensOf(clubIcon);
                clubIcon.setAngle(-28);
                addTrackedTween({
                  targets: clubIcon,
                  angle: 20,
                  duration: 140,
                  yoyo: true,
                  onComplete: function () {
                    if (clubIcon && clubIcon.active) clubIcon.setAngle(0);
                  }
                });
              }
              if (kingPopSpr && kingPopSpr.active) {
                scene.tweens.killTweensOf(kingPopSpr);
                kingPopSpr.setScale(kingPopSpr._baseScaleX * 1.24, kingPopSpr._baseScaleY * 0.80);
                addTrackedTween({
                  targets: kingPopSpr,
                  scaleX: kingPopSpr._baseScaleX,
                  scaleY: kingPopSpr._baseScaleY,
                  duration: 160,
                  ease: 'Back.easeOut'
                });
              }

              if (bonksLeft > 0) {
                clubTxt.setText('뚝딱! (' + bonksLeft + ')');
              } else {
                roundCleared = true;
                clubHit.disableInteractive();
                clubWrap.setVisible(false);
                if (kingPopSpr && kingPopSpr.active) {
                  addTrackedTween({
                    targets: kingPopSpr,
                    y: -90,
                    angle: 540,
                    scaleX: kingPopSpr._baseScaleX * 0.16,
                    scaleY: kingPopSpr._baseScaleY * 0.16,
                    alpha: 0,
                    duration: 520,
                    ease: 'Cubic.easeIn',
                    onComplete: function () {
                      if (kingPopSpr && kingPopSpr.active) kingPopSpr.destroy();
                    }
                  });
                }
                if (Audio) {
                  Audio.playDokkaebiClub();
                  Audio.playFanfare();
                }
                speakKoOnly('금 나와라 뚝딱! 우와, 보물이 와르르 쏟아진다!');
                showBilingualToast('TREASURE!!', '금 나와라 뚝딱! Lv.' + level + ' 대성공!');
                spawnGoldCoinShower(480, 260, 14);
                scene.spawnConfettiShower();
                scene.spawnStarburst(480, 260, 28);
                level += 1;
                scheduleSafe(3100, function () {
                  if (cleanedUp) return;
                  if (appState && appState.mode === 'dokkaebi_magic') {
                    startBooHouseRound();
                  }
                });
              }
            });
          }

          function triggerRoundComplete() {
            if (roundCleared) return;
            roundCleared = true;
            if (Audio) Audio.playFanfare();
            speakKoOnly('우와! 꼭꼭 숨은 도깨비를 모두 찾았어! 최고야!');
            showBilingualToast('GREAT JOB!!', '우와! Lv.' + level + ' 숨바꼭질 대성공!');
            spawnGoldCoinShower(480, 260, 12);
            scene.spawnConfettiShower();
            scene.spawnStarburst(480, 260, 26);
            level += 1;
            scheduleSafe(3000, function () {
              if (cleanedUp) return;
              if (appState && appState.mode === 'dokkaebi_magic') {
                startBooHouseRound();
              }
            });
          }

          scene.spookyCleanup = function () {
            cleanedUp = true;
            stopPeekAndIdle();
            clearTimersAndTweens();
            cancelSpeechSafe();
            scene.activeSpookyTick = null;
            slots.forEach(function (so) {
              if (so.hit && so.hit.removeAllListeners) so.hit.removeAllListeners('pointerdown');
            });
            if (scene.lupaContainer) scene.lupaContainer.setVisible(true);
            if (scene.mossiContainer) scene.mossiContainer.setVisible(true);
          };

          hideNextMonster();
        }

        startBooHouseRound();
      },

      // =========================================================================
      // MODE 20: "똑똑! 누구세요? (엄마 vs 귀신 목소리 맞추기)" (`spooky_door_watch`)
      // 4-Phase Voice Deduction: knocking -> listening -> choosing -> reveal
      // Korean-ONLY modulated voice (cachedKoVoice), Lv.1->4+ escalation,
      // Lv.3+ King Dokkaebi 3-tap lock finale, 100% No-Fail & Zero Slop!
      // =========================================================================
      buildSpookyDoorWatchMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(88, 486, 872, 486);
        if (scene.lupaContainer) scene.lupaContainer.setVisible(false);
        if (scene.mossiContainer) scene.mossiContainer.setVisible(false);

        var level = 1;
        var cleanedUp = false;
        var trackedTimers = [];
        var trackedTweens = [];

        function removeFromList(list, item) {
          var idx = list.indexOf(item);
          if (idx !== -1) list.splice(idx, 1);
        }

        function scheduleSafe(ms, fn) {
          var ev = null;
          ev = scene.time.delayedCall(ms, function () {
            if (ev) removeFromList(trackedTimers, ev);
            if (cleanedUp) return;
            fn();
          });
          if (ev) trackedTimers.push(ev);
          return ev;
        }

        function addTrackedEvent(cfg) {
          var ev = null;
          var wrappedCfg = {};
          for (var k in cfg) {
            if (Object.prototype.hasOwnProperty.call(cfg, k)) wrappedCfg[k] = cfg[k];
          }
          var origCb = cfg.callback;
          var isRepeating = Boolean(cfg.loop || (typeof cfg.repeat === 'number' && cfg.repeat > 0));
          if (typeof origCb === 'function') {
            wrappedCfg.callback = function () {
              if (!isRepeating && ev) removeFromList(trackedTimers, ev);
              return origCb.apply(this, arguments);
            };
          }
          ev = scene.time.addEvent(wrappedCfg);
          if (ev) trackedTimers.push(ev);
          return ev;
        }

        function addTrackedTween(cfg) {
          var tw = null;
          var wrappedCfg = {};
          for (var k in cfg) {
            if (Object.prototype.hasOwnProperty.call(cfg, k)) wrappedCfg[k] = cfg[k];
          }
          var origOnComplete = cfg.onComplete;
          var origOnStop = cfg.onStop;
          wrappedCfg.onComplete = function () {
            if (tw) removeFromList(trackedTweens, tw);
            if (typeof origOnComplete === 'function') {
              return origOnComplete.apply(this, arguments);
            }
          };
          wrappedCfg.onStop = function () {
            if (tw) removeFromList(trackedTweens, tw);
            if (typeof origOnStop === 'function') {
              return origOnStop.apply(this, arguments);
            }
          };
          tw = scene.tweens.add(wrappedCfg);
          if (tw) trackedTweens.push(tw);
          return tw;
        }

        function clearTimersAndTweens() {
          var timersToClear = trackedTimers.slice();
          trackedTimers = [];
          timersToClear.forEach(function (t) {
            if (t && t.remove) t.remove(false);
          });
          var tweensToClear = trackedTweens.slice();
          trackedTweens = [];
          tweensToClear.forEach(function (tw) {
            if (tw && tw.stop) {
              try { tw.stop(); } catch (e) {}
            }
          });
        }

        function cancelSpeechSafe() {
          if (typeof window !== 'undefined' && window.speechSynthesis) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
          }
        }

        // Dedicated soft radial/linear crack glow texture (zero harsh rectangle blocks!)
        var crackTexKey = 'attic_door_crack_glow_tex';
        function ensureCrackGlowTexture() {
          if (scene.textures.exists(crackTexKey)) return;
          var tex = scene.textures.createCanvas(crackTexKey, 240, 120);
          var c = tex.getContext();
          if (!c) return;
          var grad = c.createRadialGradient(120, 74, 6, 120, 74, 112);
          grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
          grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.72)');
          grad.addColorStop(0.75, 'rgba(255, 255, 255, 0.22)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          c.fillStyle = grad;
          c.fillRect(0, 0, 240, 120);
          tex.refresh();
        }
        ensureCrackGlowTexture();

        var GOOD_VISITORS = [
          {
            id: 'mom_candy',
            isGhost: false,
            name: '엄마',
            revealType: 'candy_lupa',
            line: '엄마야~ 문 열어줘~ 맛있는 간식 사왔어!',
            winLine: '우와! 엄마 왔다! 맛있는 사탕 바구니도 가져왔어! 잘 맞췄어!',
            wrongLockLine: '어이쿠~ 나 진짜 엄마야! 다시 한번 문 열어줄래? 호호!'
          },
          {
            id: 'mom_hug',
            isGhost: false,
            name: '엄마',
            revealType: 'lupa_mossi',
            line: '우리 아기, 엄마 왔어~ 문 열어줄래?',
            winLine: '우와! 엄마 왔다! 우리 아기 귀가 정말 밝구나! 최고야!',
            wrongLockLine: '어이쿠~ 나 진짜 엄마야! 다시 한번 문 열어줄래? 호호!'
          },
          {
            id: 'lupa_visit',
            isGhost: false,
            name: '루파',
            revealType: 'lupa_clean',
            line: '안녕! 나 루파야~ 같이 놀자! 문 열어줘!',
            winLine: '우와! 루파 친구 왔다! 잘 맞췄어! 신나게 놀자!',
            wrongLockLine: '어이쿠~ 나 진짜 루파야! 다시 한번 문 열어줄래? 호호!'
          },
          {
            id: 'mossi_visit',
            isGhost: false,
            name: '모시',
            revealType: 'mossi_clean',
            line: '멍멍! 나 모시야~ 문 열어줘!',
            winLine: '멍멍! 모시 친구 왔다! 잘 맞췄어! 꺄르르!',
            wrongLockLine: '어이쿠~ 멍멍! 나 진짜 모시야! 다시 한번 문 열어줄래? 호호!'
          }
        ];

        var GHOST_VISITORS = [
          {
            id: 'dokkaebi_blue',
            isGhost: true,
            isKing: false,
            key: 'dokkaebi_creep_clean',
            name: '청도깨비',
            line: '으흐흐... 나 엄마야... 문 열어줘어어...'
          },
          {
            id: 'boo_ghost',
            isGhost: true,
            isKing: false,
            key: 'boo_ghost_creep_clean',
            name: '부끄유령',
            line: '히히히... 귀신 아니야... 문 좀 열어봐아아...'
          },
          {
            id: 'pumpkin_ghost',
            isGhost: true,
            isKing: false,
            sheet: 'spooky_night_sheet',
            frame: 2,
            name: '호박유령',
            line: '어흥... 아니 엄마야... 빨리 열어줘어어...'
          },
          {
            id: 'shadow_ender',
            isGhost: true,
            isKing: false,
            key: 'shadow_ender_clean',
            name: '보라눈 그림자',
            line: '크흐흐... 나 엄마 왔다... 문 열어어어...'
          },
          {
            id: 'spider_ghost',
            isGhost: true,
            isKing: false,
            sheet: 'spooky_night_sheet',
            frame: 0,
            name: '왕거미',
            line: '스르륵... 엄마가 사탕 사왔어... 꼼지락 문 열어줘어...'
          },
          {
            id: 'bat_ghost',
            isGhost: true,
            isKing: false,
            sheet: 'spooky_night_sheet',
            frame: 1,
            name: '한밤중 박쥐',
            line: '파닥파닥... 엄마 목소리 맞지...? 문 열어어...'
          },
          {
            id: 'skeleton_ghost',
            isGhost: true,
            isKing: false,
            sheet: 'spooky_night_sheet',
            frame: 3,
            name: '달그락 해골',
            line: '달그락달그락... 어이쿠 뼈가! 나 엄마야아... 열어줘!'
          },
          {
            id: 'mummy_ghost',
            isGhost: true,
            isKing: false,
            sheet: 'spooky_night_sheet',
            frame: 4,
            name: '붕대 꼬마미라',
            line: '으음... 붕대 칭칭 엄마야... 문 좀 살짝 열어봐...'
          },
          {
            id: 'skeleton_king_ghost',
            isGhost: true,
            isKing: false,
            sheet: 'spooky_night_sheet',
            frame: 5,
            name: '해골대왕',
            line: '우하하... 아니 호호호! 엄마 왔다... 문 열어라아...'
          },
          {
            id: 'red_flame_ghost',
            isGhost: true,
            isKing: false,
            sheet: 'dokkaebi_more_sheet',
            frame: 6,
            name: '붉은 도깨비불',
            line: '화르륵... 히히 엄마가 뜨끈한 호빵 가져왔어... 열어줘!'
          }
        ];

        var KING_VISITOR = {
          id: 'dokkaebi_king',
          isGhost: true,
          isKing: true,
          key: 'dokkaebi_king_clean',
          name: '대왕 적도깨비',
          line: '엄마 왔다... 어흥!! 아니 엄마야! 열어줘어어!'
        };

        var usedGoodIds = [];
        var usedGhostIds = [];
        var lastVisitorId = null;

        function shuffleArray(arr) {
          var copy = arr.slice();
          for (var i = copy.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = copy[i];
            copy[i] = copy[j];
            copy[j] = tmp;
          }
          return copy;
        }

        function pickFreshFromDeck(pool, usedIds, excludeId) {
          var available = pool.filter(function (v) {
            return usedIds.indexOf(v.id) === -1 && v.id !== excludeId;
          });
          if (available.length === 0) {
            usedIds.length = 0;
            available = pool.filter(function (v) { return v.id !== excludeId; });
          }
          if (available.length === 0) available = pool.slice();
          var chosen = available[Math.floor(Math.random() * available.length)];
          if (usedIds.indexOf(chosen.id) === -1) usedIds.push(chosen.id);
          lastVisitorId = chosen.id;
          return chosen;
        }

        function buildRoundQueue(lv) {
          var count = lv === 1 ? 3 : 4;
          var list = [];
          var localUsed = {};

          function takeFresh(isGhost) {
            var pool = isGhost ? GHOST_VISITORS : GOOD_VISITORS;
            var used = isGhost ? usedGhostIds : usedGoodIds;
            for (var tries = 0; tries < 6; tries++) {
              var cand = pickFreshFromDeck(pool, used, lastVisitorId);
              if (!localUsed[cand.id]) {
                localUsed[cand.id] = true;
                return cand;
              }
            }
            return pickFreshFromDeck(pool, used, lastVisitorId);
          }

          if (lv >= 3) {
            list.push(takeFresh(false));
            list.push(takeFresh(true));
            list.push(takeFresh(Math.random() < 0.5));
            list = shuffleArray(list);
            list.push(KING_VISITOR);
            lastVisitorId = KING_VISITOR.id;
            return list;
          }

          if (count === 3) {
            list.push(takeFresh(false));
            list.push(takeFresh(true));
            list.push(takeFresh(Math.random() < 0.55));
          } else {
            list.push(takeFresh(false));
            list.push(takeFresh(false));
            list.push(takeFresh(true));
            list.push(takeFresh(true));
          }
          return shuffleArray(list);
        }

        function createTextureObj(x, y, texKey, frameOrNull, w, h, depth) {
          var obj;
          if (frameOrNull !== null && frameOrNull !== undefined && scene.textures.exists(texKey)) {
            obj = scene.add.sprite(x, y, texKey, frameOrNull);
          } else {
            obj = scene.add.image(x, y, texKey);
          }
          obj.setDisplaySize(w, h);
          obj.setDepth(depth || 35);
          obj._baseScaleX = obj.scaleX;
          obj._baseScaleY = obj.scaleY;
          return obj;
        }

        function startDoorWatchRound() {
          clearTimersAndTweens();
          cancelSpeechSafe();
          scene.modeContainer.removeAll(true);
          scene.foregroundFxContainer.removeAll(true);
          scene.activeSpookyTick = null;

          var queue = buildRoundQueue(level);
          var totalVisitors = queue.length;
          var currentIdx = 0;
          var clearedCount = 0;
          var phase = 'knocking';
          var roundCleared = false;
          var actionLocked = false;
          var kingFinaleActive = false;
          var kingTapsLeft = 0;
          var lastReplayAt = 0;
          var knockReminderTimer = null;
          var wispTimer = null;
          var activeVisitorObjs = [];
          var windowSilObj = null;

          // Subtle warm dawn overlay brightening as visitors are matched
          var dawnTint = scene.add.rectangle(480, 270, 960, 540, 0xfef08a, 0).setDepth(14);
          // Fullscreen flash/blackout overlay (added to foregroundFxContainer AFTER all HUD/buttons for top Z-order!)
          var blackoutRect = scene.add.rectangle(480, 270, 960, 540, 0x020108, 0).setDepth(82);
          scene.modeContainer.add(dawnTint);

          // Door crack light glow at exact threshold of bg_spooky_attic arched door (x:480, y:342)
          var crackGlow = createTextureObj(480, 326, crackTexKey, null, 210, 98, 22);
          crackGlow.setAlpha(0);
          var doorFlood = createTextureObj(480, 276, crackTexKey, null, 300, 240, 23);
          doorFlood.setAlpha(0);
          scene.modeContainer.add([crackGlow, doorFlood]);

          // Subtle knock ripple rings on center wooden door (UI cue only)
          var knockRing = scene.add.graphics().setDepth(32);
          scene.modeContainer.add(knockRing);

          // Top HUD: Lv.N + Visitor Progress Slots (3~4 golden bells/stars)
          var hudW = totalVisitors === 4 ? 364 : 316;
          var hudBg = drawRoundedCard(scene, 480, 44, hudW, 54, 24, 0x1e1b4b, 0.92, 0xfacc15, 3).setDepth(74);
          var lvTxt = scene.add.text(480 - hudW / 2 + 54, 44, 'Lv.' + level, {
            fontFamily: FONT_STACK, fontSize: '21px', fontStyle: '900', color: '#FEF08A'
          }).setOrigin(0.5).setDepth(75);
          scene.foregroundFxContainer.add([hudBg, lvTxt]);

          var slotIcons = [];
          var slotStartX = 480 - ((totalVisitors - 1) * 58) / 2 + 34;
          for (var sIdx = 0; sIdx < totalVisitors; sIdx++) {
            var sx = slotStartX + sIdx * 58;
            var slotPlate = scene.add.circle(sx, 44, 21, 0x334155, 0.95).setStrokeStyle(3, 0x64748b, 1).setDepth(75);
            var isKingSlot = level >= 3 && sIdx === totalVisitors - 1;
            var slotIcon = isKingSlot && scene.textures.exists('dokkaebi_king_clean')
              ? createTextureObj(sx, 44, 'dokkaebi_king_clean', null, 34, 34, 76)
              : createTextureObj(sx, 44, 'spooky_night_sheet', 13, 30, 30, 76);
            slotIcon.setAlpha(isKingSlot ? 0.55 : 0.28);
            scene.foregroundFxContainer.add([slotPlate, slotIcon]);
            slotIcons.push({ plate: slotPlate, icon: slotIcon, x: sx, y: 44, isKingSlot: isKingSlot });
          }

          function lightUpSlot(idx) {
            var sl = slotIcons[idx];
            if (!sl) return;
            sl.plate.setFillStyle(0xfbbf24, 1).setStrokeStyle(3, 0xffffff, 1);
            if (scene.textures.exists('spooky_night_sheet')) {
              sl.icon.setTexture('spooky_night_sheet', 13).setDisplaySize(32, 32);
              sl.icon._baseScaleX = sl.icon.scaleX;
              sl.icon._baseScaleY = sl.icon.scaleY;
            }
            sl.icon.setAlpha(1);
            sl.icon.setScale(sl.icon._baseScaleX * 0.35, sl.icon._baseScaleY * 0.35);
            addTrackedTween({
              targets: sl.icon,
              scaleX: sl.icon._baseScaleX * 1.24,
              scaleY: sl.icon._baseScaleY * 1.24,
              duration: 240,
              ease: 'Back.easeOut',
              onComplete: function () {
                if (sl.icon && sl.icon.active) {
                  addTrackedTween({
                    targets: sl.icon,
                    scaleX: sl.icon._baseScaleX,
                    scaleY: sl.icon._baseScaleY,
                    duration: 180
                  });
                }
              }
            });
            dawnTint.setAlpha(((idx + 1) / Math.max(1, totalVisitors)) * 0.16);
          }

          // Center Door Giant Hit Area (tapping anywhere on the arched door works in knocking/king finale!)
          var doorHit = scene.add.rectangle(480, 270, 200, 240, 0xffffff, 0.001)
            .setDepth(58)
            .setInteractive({ useHandCursor: true });
          scene.modeContainer.add(doorHit);

          // Phase 1 Button: "👂 누구세요?" golden speech bubble button
          var knockBtn = scene.add.container(480, 266).setDepth(70).setVisible(false);
          var knockCard = drawRoundedCard(scene, 0, 0, 226, 86, 30, 0xfbbf24, 0.98, 0xffffff, 4);
          var knockGloss = scene.add.graphics();
          knockGloss.fillStyle(0xffffff, 0.28);
          knockGloss.fillRoundedRect(-96, -34, 192, 20, 10);
          var knockTxt = scene.add.text(0, 1, '👂 누구세요?', {
            fontFamily: FONT_STACK, fontSize: '28px', fontStyle: '900', color: '#451a03',
            stroke: '#FEF9C3', strokeThickness: 3
          }).setOrigin(0.5);
          var knockHit = scene.add.rectangle(0, 0, 246, 106, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          knockBtn.add([knockCard, knockGloss, knockTxt, knockHit]);
          scene.foregroundFxContainer.add(knockBtn);

          // Phase 2/3 Button: "🔊 다시 듣기" replay voice button on center door
          var replayBtn = scene.add.container(480, 268).setDepth(70).setVisible(false);
          var replayCard = drawRoundedCard(scene, 0, 0, 210, 76, 26, 0x3b82f6, 0.96, 0xfef08a, 4);
          var replayGloss = scene.add.graphics();
          replayGloss.fillStyle(0xffffff, 0.25);
          replayGloss.fillRoundedRect(-90, -30, 180, 18, 9);
          var replayTxt = scene.add.text(0, 1, '🔊 다시 듣기', {
            fontFamily: FONT_STACK, fontSize: '24px', fontStyle: '900', color: '#FFFFFF',
            stroke: '#1E3A8A', strokeThickness: 3
          }).setOrigin(0.5);
          var replayHit = scene.add.rectangle(0, 0, 232, 96, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          replayBtn.add([replayCard, replayGloss, replayTxt, replayHit]);
          scene.foregroundFxContainer.add(replayBtn);

          // Phase 3 Choice Button LEFT: "🚪 문 열기!" (Mom & Friends) — x:245, y:428, 250x112
          var openBtn = scene.add.container(245, 428).setDepth(72).setVisible(false);
          var openCard = drawRoundedCard(scene, 0, 0, 250, 112, 28, 0x16a34a, 0.98, 0xf9a8d4, 5);
          var openGloss = scene.add.graphics();
          openGloss.fillStyle(0xffffff, 0.24);
          openGloss.fillRoundedRect(-112, -47, 224, 24, 12);
          var openIcon = createTextureObj(-76, 0, 'lupa_clean', null, 60, 60, 73);
          var openTxt = scene.add.text(28, 1, '🚪 문 열기!', {
            fontFamily: FONT_STACK, fontSize: '26px', fontStyle: '900', color: '#FFFFFF',
            stroke: '#064E3B', strokeThickness: 4
          }).setOrigin(0.5);
          var openHit = scene.add.rectangle(0, 0, 268, 126, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          openBtn.add([openCard, openGloss, openIcon, openTxt, openHit]);
          scene.foregroundFxContainer.add(openBtn);

          // Phase 3 Choice Button RIGHT: "🔒 쾅! 안 열어!" (Ghost Shield) — x:715, y:428, 250x112
          var lockBtn = scene.add.container(715, 428).setDepth(72).setVisible(false);
          var lockCard = drawRoundedCard(scene, 0, 0, 250, 112, 28, 0xdc2626, 0.98, 0xfacc15, 5);
          var lockGloss = scene.add.graphics();
          lockGloss.fillStyle(0xffffff, 0.22);
          lockGloss.fillRoundedRect(-112, -47, 224, 24, 12);
          var lockIcon = createTextureObj(-82, 0, 'spooky_night_sheet', 13, 60, 60, 73);
          var lockTxt = scene.add.text(28, 1, '🔒 쾅! 안 열어!', {
            fontFamily: FONT_STACK, fontSize: '22px', fontStyle: '900', color: '#FEF08A',
            stroke: '#7F1D1D', strokeThickness: 4
          }).setOrigin(0.5);
          var lockHit = scene.add.rectangle(0, 0, 268, 126, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          lockBtn.add([lockCard, lockGloss, lockIcon, lockTxt, lockHit]);
          scene.foregroundFxContainer.add(lockBtn);

          // Lv.3+ King Dokkaebi 3-Tap Lock Shield Button
          var kingLockBtn = scene.add.container(480, 270).setDepth(76).setVisible(false);
          var kingLockCard = drawRoundedCard(scene, 0, 0, 256, 98, 30, 0xef4444, 0.98, 0xfacc15, 5);
          var kingLockIcon = createTextureObj(-84, 0, 'spooky_night_sheet', 13, 56, 56, 77);
          var kingLockTxt = scene.add.text(28, 0, '🔒 쾅! (3)', {
            fontFamily: FONT_STACK, fontSize: '25px', fontStyle: '900', color: '#FEF08A',
            stroke: '#450A0A', strokeThickness: 4
          }).setOrigin(0.5);
          var kingLockHit = scene.add.rectangle(0, 0, 286, 130, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          kingLockBtn.add([kingLockCard, kingLockIcon, kingLockTxt, kingLockHit]);
          scene.foregroundFxContainer.add(kingLockBtn);
          // Keep blackoutRect strictly above all HUD & buttons!
          scene.foregroundFxContainer.add(blackoutRect);

          function clearActiveVisitorObjs() {
            activeVisitorObjs.forEach(function (obj) {
              if (obj) {
                scene.tweens.killTweensOf(obj);
                if (obj.active) obj.destroy();
              }
            });
            activeVisitorObjs = [];
            if (windowSilObj) {
              scene.tweens.killTweensOf(windowSilObj);
              if (windowSilObj.active) windowSilObj.destroy();
              windowSilObj = null;
            }
            if (wispTimer) {
              wispTimer.remove(false);
              wispTimer = null;
            }
          }

          function stopKnockReminder() {
            if (knockReminderTimer) {
              knockReminderTimer.remove(false);
              knockReminderTimer = null;
            }
          }

          function hideAllActionButtons() {
            [knockBtn, replayBtn, openBtn, lockBtn, kingLockBtn].forEach(function (b) {
              scene.tweens.killTweensOf(b);
              b.setVisible(false).setScale(1, 1);
            });
          }

          function playDoorKnockFx() {
            if (Audio && Audio.playDoorKnock) Audio.playDoorKnock();
            var delays = [0, 240, 480];
            delays.forEach(function (d) {
              scheduleSafe(d, function () {
                if (phase !== 'knocking' || cleanedUp) return;
                crackGlow.setTint(0xfde047).setAlpha(0.75);
                addTrackedTween({
                  targets: crackGlow,
                  alpha: 0.25,
                  duration: 180
                });
                var pulse = { r: 22, a: 0.9 };
                var ringTw = addTrackedTween({
                  targets: pulse,
                  r: 86,
                  a: 0,
                  duration: 210,
                  onUpdate: function () {
                    if (cleanedUp || !knockRing || !knockRing.active) return;
                    knockRing.clear();
                    knockRing.lineStyle(5, 0xfef08a, pulse.a);
                    knockRing.strokeCircle(480, 268, pulse.r);
                  },
                  onComplete: function () {
                    if (knockRing && knockRing.active) knockRing.clear();
                  }
                });
                void ringTw;
                scene.cameras.main.shake(65, 0.004);
              });
            });
          }

          function showCrackHint(visitor, boostAlpha) {
            scene.tweens.killTweensOf(crackGlow);
            var baseHintAlpha = level === 1 ? 0.85 : (level === 2 ? 0.50 : 0.24);
            var finalAlpha = Math.min(0.95, baseHintAlpha + (boostAlpha || 0));
            if (visitor.isGhost) {
              crackGlow.setTint(0x8b5cf6).setAlpha(finalAlpha);
              addTrackedTween({
                targets: crackGlow,
                alpha: Math.max(0.08, finalAlpha * 0.45),
                duration: 680,
                yoyo: true,
                repeat: -1
              });
              // Faint drifting dokkaebi flame mist from door threshold
              if (wispTimer) { wispTimer.remove(false); wispTimer = null; }
              var wispAlpha = level === 1 ? 0.70 : (level === 2 ? 0.40 : 0.18);
              wispTimer = addTrackedEvent({
                delay: level === 1 ? 460 : (level === 2 ? 680 : 980),
                loop: true,
                callback: function () {
                  if (cleanedUp || (phase !== 'listening' && phase !== 'choosing')) return;
                  if (!scene.textures.exists('dokkaebi_flame_clean')) return;
                  var wx = 446 + Math.random() * 68;
                  var wisp = createTextureObj(wx, 344, 'dokkaebi_flame_clean', null, 34, 42, 26);
                  wisp.setTint(Math.random() < 0.55 ? 0x4ade80 : 0xc084fc).setAlpha(wispAlpha);
                  scene.modeContainer.add(wisp);
                  addTrackedTween({
                    targets: wisp,
                    y: 288 - Math.random() * 24,
                    x: wx + (Math.random() - 0.5) * 34,
                    alpha: 0,
                    scaleX: wisp._baseScaleX * 1.25,
                    scaleY: wisp._baseScaleY * 1.25,
                    duration: 920,
                    onComplete: function () {
                      if (wisp && wisp.active) wisp.destroy();
                    }
                  });
                }
              });
            } else {
              crackGlow.setTint(0xfbbf24).setAlpha(finalAlpha);
              addTrackedTween({
                targets: crackGlow,
                alpha: Math.min(1, finalAlpha * 0.65),
                duration: 820,
                yoyo: true,
                repeat: -1
              });
            }
          }

          function playWindowSilhouettePass(visitor) {
            if (level >= 3 || !visitor.isGhost) return;
            if (windowSilObj) {
              scene.tweens.killTweensOf(windowSilObj);
              if (windowSilObj.active) windowSilObj.destroy();
              windowSilObj = null;
            }
            var sil = visitor.key && scene.textures.exists(visitor.key)
              ? createTextureObj(110, 255, visitor.key, null, 88, 88, 18)
              : createTextureObj(110, 255, visitor.sheet, visitor.frame, 88, 88, 18);
            sil.setTint(0x05030d).setAlpha(level === 1 ? 0.72 : 0.45);
            scene.modeContainer.add(sil);
            windowSilObj = sil;
            addTrackedTween({
              targets: sil,
              x: 202,
              y: 248,
              alpha: 0,
              duration: level === 1 ? 1650 : 1250,
              ease: 'Sine.easeInOut',
              onComplete: function () {
                if (sil && sil.active) sil.destroy();
                if (windowSilObj === sil) windowSilObj = null;
              }
            });
          }

          function showGoldenBellShieldFlash(x, y) {
            if (!scene.textures.exists('spooky_night_sheet')) return;
            var bell = createTextureObj(x, y, 'spooky_night_sheet', 13, 128, 128, 78);
            bell.setScale(bell._baseScaleX * 0.35, bell._baseScaleY * 0.35);
            scene.foregroundFxContainer.add(bell);
            addTrackedTween({
              targets: bell,
              scaleX: bell._baseScaleX * 1.28,
              scaleY: bell._baseScaleY * 1.28,
              y: y - 34,
              alpha: { from: 1, to: 0 },
              duration: 540,
              ease: 'Back.easeOut',
              onComplete: function () {
                if (bell && bell.active) bell.destroy();
              }
            });
          }

          function speakCurrentVisitor(visitor) {
            if (Audio && Audio.speakVisitorVoice) {
              Audio.speakVisitorVoice(visitor.line, visitor.isGhost, level);
            }
          }

          function startKnockingPhase() {
            if (cleanedUp || roundCleared) return;
            clearActiveVisitorObjs();
            stopKnockReminder();
            hideAllActionButtons();
            phase = 'knocking';
            actionLocked = false;
            kingFinaleActive = false;
            doorFlood.setAlpha(0);

            playDoorKnockFx();
            knockBtn.setVisible(true).setScale(0.35, 0.35);
            addTrackedTween({
              targets: knockBtn,
              scaleX: 1,
              scaleY: 1,
              duration: 280,
              ease: 'Back.easeOut',
              onComplete: function () {
                if (phase !== 'knocking' || cleanedUp) return;
                addTrackedTween({
                  targets: knockBtn,
                  scaleX: 1.08,
                  scaleY: 0.94,
                  duration: 460,
                  yoyo: true,
                  repeat: -1,
                  ease: 'Sine.easeInOut'
                });
              }
            });

            showBilingualToast('KNOCK KNOCK!', '똑똑똑! 누구세요? 문을 톡 눌러보세요!');

            // Gentle periodic re-knock reminder if toddler pauses
            knockReminderTimer = addTrackedEvent({
              delay: 5200,
              loop: true,
              callback: function () {
                if (cleanedUp || phase !== 'knocking') return;
                playDoorKnockFx();
              }
            });
          }

          function startListeningPhase() {
            if (cleanedUp || roundCleared || phase !== 'knocking' || actionLocked) return;
            actionLocked = true;
            stopKnockReminder();
            scene.tweens.killTweensOf(knockBtn);
            knockBtn.setVisible(false);
            phase = 'listening';

            if (Audio && Audio.speakVisitorVoice) {
              Audio.speakVisitorVoice('누구세요?', false, 1);
            }
            showBilingualToast('WHO IS IT?', '누구세요~? 귀를 쫑긋! 잘 들어봐요!');

            var visitor = queue[currentIdx];
            scheduleSafe(950, function () {
              if (cleanedUp || roundCleared) return;
              showCrackHint(visitor, 0);
              playWindowSilhouettePass(visitor);
              speakCurrentVisitor(visitor);

              replayBtn.setVisible(true).setScale(0.4, 0.4);
              addTrackedTween({
                targets: replayBtn,
                scaleX: 1,
                scaleY: 1,
                duration: 260,
                ease: 'Back.easeOut'
              });

              showBilingualToast('LISTEN!', '문 너머 목소리는 엄마일까? 귀신일까?');

              scheduleSafe(1050, function () {
                if (cleanedUp || roundCleared) return;
                startChoosingPhase();
              });
            });
          }

          function startChoosingPhase(boostHint) {
            if (cleanedUp || roundCleared) return;
            phase = 'choosing';
            actionLocked = false;

            if (boostHint) {
              showCrackHint(queue[currentIdx], 0.35);
            }

            replayBtn.setVisible(true).setScale(1, 1);
            openBtn.setVisible(true).setScale(0.3, 0.3);
            lockBtn.setVisible(true).setScale(0.3, 0.3);

            addTrackedTween({
              targets: openBtn,
              scaleX: 1,
              scaleY: 1,
              duration: 300,
              ease: 'Back.easeOut'
            });
            addTrackedTween({
              targets: lockBtn,
              scaleX: 1,
              scaleY: 1,
              duration: 300,
              delay: 80,
              ease: 'Back.easeOut'
            });
          }

          function spawnGoodRevealSprites(visitor) {
            if (visitor.revealType === 'candy_lupa') {
              var chest = createTextureObj(432, 326, 'spooky_night_sheet', 15, 134, 134, 44);
              var lupa = createTextureObj(534, 322, 'lupa_clean', null, 128, 128, 45);
              scene.modeContainer.add([chest, lupa]);
              activeVisitorObjs.push(chest, lupa);
              return [chest, lupa];
            }
            if (visitor.revealType === 'lupa_mossi') {
              var l2 = createTextureObj(428, 322, 'lupa_clean', null, 132, 132, 44);
              var m2 = createTextureObj(534, 324, 'mossi_clean', null, 126, 126, 45);
              scene.modeContainer.add([l2, m2]);
              activeVisitorObjs.push(l2, m2);
              return [l2, m2];
            }
            var singleKey = visitor.revealType === 'mossi_clean' ? 'mossi_clean' : 'lupa_clean';
            var friend = createTextureObj(480, 318, singleKey, null, 156, 156, 45);
            scene.modeContainer.add(friend);
            activeVisitorObjs.push(friend);
            return [friend];
          }

          function finishVisitorSuccess() {
            clearedCount += 1;
            lightUpSlot(currentIdx);
            currentIdx += 1;

            if (currentIdx >= totalVisitors) {
              triggerDawnVictory();
            } else {
              startKnockingPhase();
            }
          }

          function handleGoodOpenCorrect(visitor) {
            if (Audio) Audio.playFanfare();
            if (Audio && Audio.speakVisitorVoice) {
              Audio.speakVisitorVoice(visitor.winLine, false, level);
            }
            doorFlood.setTint(0xfde68a).setAlpha(0.88);
            addTrackedTween({
              targets: doorFlood,
              alpha: 0.55,
              duration: 500,
              yoyo: true,
              repeat: 2
            });

            var revealObjs = spawnGoodRevealSprites(visitor);
            revealObjs.forEach(function (spr, idx) {
              spr.setScale(spr._baseScaleX * 0.28, spr._baseScaleY * 0.28);
              addTrackedTween({
                targets: spr,
                scaleX: spr._baseScaleX * 1.12,
                scaleY: spr._baseScaleY * 1.12,
                y: spr.y - 24,
                duration: 320,
                delay: idx * 70,
                ease: 'Back.easeOut',
                onComplete: function () {
                  if (!spr || !spr.active) return;
                  addTrackedTween({
                    targets: spr,
                    scaleX: spr._baseScaleX,
                    scaleY: spr._baseScaleY,
                    y: spr.y + 18,
                    duration: 240,
                    ease: 'Bounce.easeOut'
                  });
                }
              });
            });

            scene.spawnStarburst(480, 290, 20);
            scene.spawnConfettiShower();
            showBilingualToast('WELCOME!', '우와! ' + visitor.name + ' 왔다! 잘 맞췄어!');
            if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'lupa' }, { silent: true });

            scheduleSafe(2300, function () {
              if (cleanedUp || roundCleared) return;
              finishVisitorSuccess();
            });
          }

          function startKingLockFinale(visitor) {
            kingFinaleActive = true;
            kingTapsLeft = 3;
            hideAllActionButtons();
            if (Audio) {
              Audio.playHeavyStomp();
              Audio.playThunderBoo();
            }
            scene.cameras.main.shake(240, 0.014);

            var kingSpr = createTextureObj(480, 272, visitor.key, null, 238, 238, 60);
            kingSpr.setScale(kingSpr._baseScaleX * 0.45, kingSpr._baseScaleY * 0.45);
            scene.foregroundFxContainer.add(kingSpr);
            activeVisitorObjs.push(kingSpr);

            addTrackedTween({
              targets: kingSpr,
              scaleX: kingSpr._baseScaleX * 1.04,
              scaleY: kingSpr._baseScaleY * 1.04,
              duration: 280,
              ease: 'Back.easeOut'
            });

            kingLockTxt.setText('🔒 쾅! (3)');
            kingLockBtn.setVisible(true).setScale(0.4, 0.4);
            addTrackedTween({
              targets: kingLockBtn,
              scaleX: 1.06,
              scaleY: 1.06,
              duration: 240,
              ease: 'Back.easeOut',
              onComplete: function () {
                if (!kingFinaleActive || cleanedUp) return;
                addTrackedTween({
                  targets: kingLockBtn,
                  scaleX: 1.12,
                  scaleY: 0.94,
                  duration: 260,
                  yoyo: true,
                  repeat: -1
                });
              }
            });

            if (Audio && Audio.speakVisitorVoice) {
              Audio.speakVisitorVoice('대왕 도깨비가 힘껏 민다! 세 번 쾅쾅 잠가줘!', true, level);
            }
            showBilingualToast('LOCK 3x!', '대왕 도깨비! 문을 3번 쾅쾅 잠가줘!');

            kingLockHit.removeAllListeners('pointerdown');
            var onKingSlam = function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (cleanedUp || roundCleared || !kingFinaleActive || kingTapsLeft <= 0) return;
              kingTapsLeft -= 1;
              if (Audio) {
                Audio.playDoorSlam();
                Audio.playHeavyStomp();
              }
              showGoldenBellShieldFlash(480, 270);
              scene.spawnStarburst(480, 270, 18);
              scene.cameras.main.shake(170, 0.012);

              if (kingSpr && kingSpr.active) {
                scene.tweens.killTweensOf(kingSpr);
                kingSpr.setTint(0xfef08a);
                scheduleSafe(90, function () {
                  if (kingSpr && kingSpr.active) kingSpr.clearTint();
                });
                kingSpr.setScale(kingSpr._baseScaleX * 0.72, kingSpr._baseScaleY * 0.72);
                addTrackedTween({
                  targets: kingSpr,
                  scaleX: kingSpr._baseScaleX * (0.85 + kingTapsLeft * 0.08),
                  scaleY: kingSpr._baseScaleY * (0.85 + kingTapsLeft * 0.08),
                  duration: 180,
                  ease: 'Back.easeOut'
                });
              }

              if (kingTapsLeft > 0) {
                kingLockTxt.setText('🔒 쾅! (' + kingTapsLeft + ')');
              } else {
                kingFinaleActive = false;
                scene.tweens.killTweensOf(kingLockBtn);
                kingLockBtn.setVisible(false);
                if (kingSpr && kingSpr.active) {
                  addTrackedTween({
                    targets: kingSpr,
                    x: 155,
                    y: -120,
                    angle: 540,
                    alpha: 0,
                    scaleX: kingSpr._baseScaleX * 0.25,
                    scaleY: kingSpr._baseScaleY * 0.25,
                    duration: 560,
                    ease: 'Cubic.easeIn',
                    onComplete: function () {
                      if (kingSpr && kingSpr.active) kingSpr.destroy();
                    }
                  });
                }
                if (Audio && Audio.speakVisitorVoice) {
                  Audio.speakVisitorVoice('으악!! 들켰다!! 대왕 도깨비도 도망간다!!', true, level);
                }
                showBilingualToast('DEFEATED!!', '으악! 들켰다! 대왕 도깨비 퇴치 성공!');
                if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' }, { silent: true });
                scheduleSafe(3500, function () {
                  if (cleanedUp || roundCleared) return;
                  finishVisitorSuccess();
                });
              }
            };
            kingLockHit.on('pointerdown', onKingSlam);
            kingSpr._kingSlamRef = onKingSlam;
          }

          function handleGhostLockCorrect(visitor) {
            if (visitor.isKing) {
              startKingLockFinale(visitor);
              return;
            }
            if (Audio) {
              Audio.playDoorSlam();
              Audio.playHeavyStomp();
            }
            scene.cameras.main.shake(200, 0.012);
            showGoldenBellShieldFlash(480, 270);
            scene.spawnStarburst(480, 270, 24);

            var gSpr = visitor.key && scene.textures.exists(visitor.key)
              ? createTextureObj(480, 274, visitor.key, null, 186, 186, 56)
              : createTextureObj(480, 274, visitor.sheet, visitor.frame, 186, 186, 56);
            scene.foregroundFxContainer.add(gSpr);
            activeVisitorObjs.push(gSpr);
            gSpr.setScale(gSpr._baseScaleX * 0.45, gSpr._baseScaleY * 0.45);
            addTrackedTween({
              targets: gSpr,
              scaleX: gSpr._baseScaleX * 1.05,
              scaleY: gSpr._baseScaleY * 1.05,
              duration: 160,
              ease: 'Back.easeOut',
              onComplete: function () {
                if (!gSpr || !gSpr.active) return;
                addTrackedTween({
                  targets: gSpr,
                  x: 155,
                  y: 230,
                  angle: 540,
                  scaleX: gSpr._baseScaleX * 0.14,
                  scaleY: gSpr._baseScaleY * 0.14,
                  alpha: 0,
                  duration: 680,
                  ease: 'Cubic.easeIn',
                  onComplete: function () {
                    if (gSpr && gSpr.active) gSpr.destroy();
                  }
                });
              }
            });

            if (Audio && Audio.speakVisitorVoice) {
              Audio.speakVisitorVoice('으악!! 들켰다!! 엄마 목소리 아닌 거 어떻게 알았지?! 도망가자!', true, level);
            }
            showBilingualToast('GOTCHA!!', '으악! 들켰다! ' + visitor.name + ' 도망가요!');
            if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' }, { silent: true });

            scheduleSafe(3600, function () {
              if (cleanedUp || roundCleared) return;
              finishVisitorSuccess();
            });
          }

          function swapCurrentVisitorToFresh(currentVisitor) {
            var excludeId = currentVisitor ? currentVisitor.id : lastVisitorId;
            var preferGhost = currentVisitor ? (currentVisitor.isGhost ? (Math.random() < 0.45) : (Math.random() < 0.7)) : (Math.random() < 0.5);
            var nextVisitor = preferGhost
              ? pickFreshFromDeck(GHOST_VISITORS, usedGhostIds, excludeId)
              : pickFreshFromDeck(GOOD_VISITORS, usedGoodIds, excludeId);
            if (currentVisitor && nextVisitor.id === currentVisitor.id) {
              nextVisitor = pickFreshFromDeck(preferGhost ? GOOD_VISITORS : GHOST_VISITORS, preferGhost ? usedGoodIds : usedGhostIds, excludeId);
            }
            queue[currentIdx] = nextVisitor;
            lastVisitorId = nextVisitor.id;
            return nextVisitor;
          }

          function handleGhostOpenSurprise(visitor) {
            if (Audio) Audio.playCreakDoor();
            showBilingualToast('CREEEAK...', '끼이이익... 어?! 엄마가 아니라...');

            // Gentle suspense dim (zero harsh strobe/flash) -> playful ghost peek! (100% No-Fail!)
            scheduleSafe(320, function () {
              if (cleanedUp || roundCleared) return;
              if (scene.foregroundFxContainer && scene.foregroundFxContainer.bringToTop) {
                scene.foregroundFxContainer.bringToTop(blackoutRect);
              }
              addTrackedTween({ targets: blackoutRect, alpha: 0.34, duration: 120 });

              scheduleSafe(140, function () {
                if (cleanedUp || roundCleared) return;
                addTrackedTween({ targets: blackoutRect, alpha: 0, duration: 200 });
                if (Audio) Audio.playJumpScareSting();
                scene.cameras.main.shake(320, 0.014);
                showBilingualToast('BOO!!', '으아악!! 속았지?! 귀신이지롱!! 까꿍!!');

                var scareSpr = visitor.key && scene.textures.exists(visitor.key)
                  ? createTextureObj(480, 270, visitor.key, null, 320, 320, 79)
                  : createTextureObj(480, 270, visitor.sheet, visitor.frame, 320, 320, 79);
                scene.foregroundFxContainer.add(scareSpr);
                activeVisitorObjs.push(scareSpr);

                scareSpr.setScale(scareSpr._baseScaleX * 0.42, scareSpr._baseScaleY * 0.42);
                addTrackedTween({
                  targets: scareSpr,
                  scaleX: scareSpr._baseScaleX * 1.14,
                  scaleY: scareSpr._baseScaleY * 1.14,
                  duration: 190,
                  ease: 'Back.easeOut',
                  onComplete: function () {
                    if (cleanedUp || roundCleared) return;
                    if (Audio && Audio.speakVisitorVoice) {
                      // Single uninterrupted comic Korean utterance (zero 600ms speech cut-off!)
                      Audio.speakVisitorVoice('으아악! 속았지? 귀신이지롱! 까꿍! 히히히, 다음엔 목소리 잘 듣고 안 열어줘야 해!', true, level);
                    }
                    scheduleSafe(1200, function () {
                      if (cleanedUp || roundCleared) return;
                      if (scareSpr && scareSpr.active) {
                        addTrackedTween({
                          targets: scareSpr,
                          scaleX: scareSpr._baseScaleX * 0.16,
                          scaleY: scareSpr._baseScaleY * 0.16,
                          alpha: 0,
                          angle: -20,
                          duration: 420,
                          ease: 'Cubic.easeIn',
                          onComplete: function () {
                            if (scareSpr && scareSpr.active) scareSpr.destroy();
                          }
                        });
                      }
                      scheduleSafe(2600, function () {
                        if (cleanedUp || roundCleared) return;
                        // Swap to a fresh different visitor instead of repeating the same ghost! (100% No-Fail!)
                        swapCurrentVisitorToFresh(visitor);
                        startKnockingPhase();
                      });
                    });
                  }
                });
              });
            });
          }

          function handleGoodLockComicHint(visitor) {
            if (Audio) Audio.playGiggle();
            scene.cameras.main.shake(120, 0.005);
            if (Audio && Audio.speakVisitorVoice) {
              Audio.speakVisitorVoice(visitor.wrongLockLine, false, level);
            }
            showBilingualToast('IT\'S ' + (visitor.name === '엄마' ? 'MOM!' : visitor.name + '!'), '어이쿠~ 나 진짜 ' + visitor.name + '야! 다시 열어줄래?');

            scheduleSafe(1850, function () {
              if (cleanedUp || roundCleared) return;
              // Swap to a fresh different visitor instead of retrying the exact same friend! (100% No-Fail!)
              swapCurrentVisitorToFresh(visitor);
              startKnockingPhase();
            });
          }

          function handleChoice(choice) {
            if (cleanedUp || roundCleared || phase !== 'choosing' || actionLocked) return;
            actionLocked = true;
            phase = 'reveal';
            hideAllActionButtons();
            if (wispTimer) { wispTimer.remove(false); wispTimer = null; }

            var visitor = queue[currentIdx];
            if (!visitor.isGhost && choice === 'open') {
              handleGoodOpenCorrect(visitor);
            } else if (visitor.isGhost && choice === 'lock') {
              handleGhostLockCorrect(visitor);
            } else if (visitor.isGhost && choice === 'open') {
              handleGhostOpenSurprise(visitor);
            } else {
              handleGoodLockComicHint(visitor);
            }
          }

          function triggerDawnVictory() {
            if (roundCleared) return;
            roundCleared = true;
            clearActiveVisitorObjs();
            stopKnockReminder();
            hideAllActionButtons();
            dawnTint.setAlpha(0.38);
            doorFlood.setTint(0xfef08a).setAlpha(0.85);
            if (Audio) Audio.playFanfare();
            if (Audio && Audio.speakVisitorVoice) {
              Audio.speakVisitorVoice('우와! 우리 아기 귀가 반짝반짝! 엄마랑 친구들 모두 지켰어! 최고야!', false, level);
            }
            showBilingualToast('GREAT JOB!!', '우와! Lv.' + level + ' 성공! 귀가 반짝반짝!');
            scene.spawnConfettiShower();
            scene.spawnStarburst(480, 260, 26);
            level += 1;
            scheduleSafe(2900, function () {
              if (cleanedUp) return;
              if (appState && appState.mode === 'spooky_door_watch') {
                startDoorWatchRound();
              }
            });
          }

          // Wire interactions cleanly (giant hitboxes + stopPropagation!)
          knockHit.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            startListeningPhase();
          });

          doorHit.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            if (phase === 'knocking') {
              startListeningPhase();
            } else if (kingFinaleActive && kingTapsLeft > 0) {
              kingLockHit.emit('pointerdown', p, lx, ly, ev);
            }
          });

          replayHit.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            if (cleanedUp || roundCleared || (phase !== 'listening' && phase !== 'choosing')) return;
            var nowMs = Date.now();
            if (nowMs - lastReplayAt < 600) return;
            lastReplayAt = nowMs;
            scene.tweens.killTweensOf(replayBtn);
            replayBtn.setScale(0.88, 0.88);
            addTrackedTween({
              targets: replayBtn,
              scaleX: 1,
              scaleY: 1,
              duration: 180,
              ease: 'Back.easeOut'
            });
            speakCurrentVisitor(queue[currentIdx]);
          });

          openHit.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            handleChoice('open');
          });

          lockHit.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            handleChoice('lock');
          });

          scene.spookyCleanup = function () {
            cleanedUp = true;
            stopKnockReminder();
            clearActiveVisitorObjs();
            clearTimersAndTweens();
            cancelSpeechSafe();
            scene.activeSpookyTick = null;
            if (scene.lupaContainer) scene.lupaContainer.setVisible(true);
            if (scene.mossiContainer) scene.mossiContainer.setVisible(true);
            [doorHit, knockHit, replayHit, openHit, lockHit, kingLockHit].forEach(function (h) {
              if (h && h.removeAllListeners) h.removeAllListeners('pointerdown');
            });
          };

          startKnockingPhase();
        }

        startDoorWatchRound();
      },

      // =========================================================================
      // MODE 21: COBWEB NIGHT FOREST (`spooky_cobweb_forest`) — v5 Horror Mist & Escalating Speed!
      // Dark Mist CanvasTexture + 0.35s Eye Telegraph + 3D Perspective Zoom + Lightning Bolt + Double Spawn!
      // =========================================================================
      buildSpookyCobwebForestMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(94, 482, 866, 482);

        var level = 1;
        var cleanedUp = false;
        var trackedTimers = [];
        function scheduleSafe(ms, fn) {
          var ev = scene.time.delayedCall(ms, function () {
            if (cleanedUp) return;
            fn();
          });
          trackedTimers.push(ev);
          return ev;
        }
        function addTrackedEvent(cfg) {
          var ev = scene.time.addEvent(cfg);
          trackedTimers.push(ev);
          return ev;
        }

        // Dark pitch-black upper canopy mist & eerie bottom fog (CanvasTexture)
        var mistTexKey = 'forest_dark_mist_tex';
        if (!scene.textures.exists(mistTexKey)) {
          var mt = scene.textures.createCanvas(mistTexKey, 960, 540);
          var mc = mt.getContext();
          var topGrad = mc.createLinearGradient(0, 0, 0, 260);
          topGrad.addColorStop(0, 'rgba(4, 3, 16, 0.90)');
          topGrad.addColorStop(0.55, 'rgba(10, 7, 28, 0.48)');
          topGrad.addColorStop(1, 'rgba(10, 7, 28, 0)');
          mc.fillStyle = topGrad;
          mc.fillRect(0, 0, 960, 260);
          var vig = mc.createRadialGradient(480, 320, 170, 480, 320, 580);
          vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
          vig.addColorStop(1, 'rgba(5, 3, 18, 0.72)');
          mc.fillStyle = vig;
          mc.fillRect(0, 0, 960, 540);
          mt.refresh();
        }

        function getSpeedProfile(lv) {
          if (lv === 1) return { size: 168, startScale: 0.92, endScale: 1.24, hitRadius: 108, dropMs: 6200, spawnMs: 2400, goal: 5, doubleSpawn: false };
          if (lv === 2) return { size: 142, startScale: 0.82, endScale: 1.12, hitRadius: 92, dropMs: 4700, spawnMs: 1850, goal: 7, doubleSpawn: false };
          if (lv === 3) return { size: 118, startScale: 0.72, endScale: 1.02, hitRadius: 80, dropMs: 3400, spawnMs: 1450, goal: 8, doubleSpawn: true };
          return { size: 96, startScale: 0.62, endScale: 0.94, hitRadius: 70, dropMs: 2450, spawnMs: 1150, goal: 10, doubleSpawn: true };
        }

        function startForestRound() {
          scene.modeContainer.removeAll(true);
          scene.foregroundFxContainer.removeAll(true);
          trackedTimers.forEach(function (t) { if (t && t.remove) t.remove(false); });
          trackedTimers = [];

          var prof = getSpeedProfile(level);
          var targetClears = prof.goal;
          var clearedCount = 0;
          var bossActive = false;
          var roundCleared = false;
          var critters = [];
          var spawnTimer = null;
          var webTimer = null;
          var lastHbAt = 0;

          // Dark mist layer + Lv.3+ blackout storm overlay
          var mistImg = scene.add.image(480, 270, mistTexKey).setDepth(42);
          var stormDark = scene.add.rectangle(480, 270, 960, 540, 0x050214, 0).setDepth(44);
          scene.foregroundFxContainer.add([mistImg, stormDark]);

          // Bottom-center launcher lantern (fires lightning orb bolt up to finger!)
          var launcherSpr = scene.textures.exists('spooky_night_sheet')
            ? scene.add.sprite(480, 496, 'spooky_night_sheet', 14).setDisplaySize(64, 64).setDepth(64)
            : null;
          var launcherBsX = launcherSpr ? launcherSpr.scaleX : 1;
          var launcherBsY = launcherSpr ? launcherSpr.scaleY : 1;
          if (launcherSpr) scene.foregroundFxContainer.add(launcherSpr);

          // Top Progress HUD
          var hudBg = drawRoundedCard(scene, 480, 44, 340, 48, 22, 0x1e1b4b, 0.94, 0x38bdf8, 3).setDepth(72);
          var lvTxt = scene.add.text(356, 44, 'Lv.' + level, {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: '900', color: '#FEF08A'
          }).setOrigin(0.5).setDepth(73);
          var orbIcon = scene.textures.exists('spooky_night_sheet')
            ? scene.add.sprite(432, 44, 'spooky_night_sheet', 14).setDisplaySize(34, 34).setDepth(73)
            : null;
          var countTxt = scene.add.text(530, 44, '0 / ' + targetClears, {
            fontFamily: FONT_STACK, fontSize: '20px', fontStyle: '900', color: '#FFFFFF'
          }).setOrigin(0.5).setDepth(73);
          scene.foregroundFxContainer.add(orbIcon ? [hudBg, lvTxt, orbIcon, countTxt] : [hudBg, lvTxt, countTxt]);

          function updateCount() {
            countTxt.setText(clearedCount + ' / ' + targetClears);
          }

          function fireLightningBoltTo(tx, ty) {
            if (launcherSpr && launcherSpr.active) {
              scene.tweens.killTweensOf(launcherSpr);
              launcherSpr.setScale(launcherBsX, launcherBsY);
              scene.tweens.add({ targets: launcherSpr, scaleX: launcherBsX * 1.28, scaleY: launcherBsY * 1.28, duration: 90, yoyo: true });
            }
            var boltGfx = scene.add.graphics().setDepth(66);
            boltGfx.lineStyle(5, 0xfef08a, 0.95);
            var midX = (480 + tx) / 2 + Phaser.Math.Between(-28, 28);
            var midY = (496 + ty) / 2 + Phaser.Math.Between(-18, 18);
            boltGfx.beginPath();
            boltGfx.moveTo(480, 488);
            boltGfx.lineTo(midX, midY);
            boltGfx.lineTo(tx, ty);
            boltGfx.strokePath();
            scene.foregroundFxContainer.add(boltGfx);
            scene.tweens.add({ targets: boltGfx, alpha: 0, duration: 220, onComplete: function () { boltGfx.destroy(); } });

            if (scene.textures.exists('spooky_night_sheet')) {
              var orb = scene.add.sprite(tx, ty, 'spooky_night_sheet', 14).setDisplaySize(108, 108).setDepth(68);
              var orbBsX = orb.scaleX; var orbBsY = orb.scaleY;
              orb.setScale(orbBsX * 0.35, orbBsY * 0.35);
              scene.foregroundFxContainer.add(orb);
              scene.tweens.add({
                targets: orb,
                scaleX: orbBsX * 1.38, scaleY: orbBsY * 1.38,
                alpha: { from: 1, to: 0 }, duration: 340,
                onComplete: function () { orb.destroy(); }
              });
            }
            scene.spawnStarburst(tx, ty, 16);
          }

          function spawnSingleForestCritter() {
            if (cleanedUp || roundCleared || bossActive || !appState || appState.mode !== 'spooky_cobweb_forest') return;
            var roll = Phaser.Math.Between(0, 2);
            var kind = roll === 0 ? 'spider' : (roll === 1 ? 'bat' : 'pumpkin');
            var frame = kind === 'spider' ? 0 : (kind === 'bat' ? 1 : 2);
            var sx, sy, tx, ty;
            if (kind === 'spider') {
              sx = Phaser.Math.Between(160, 800); sy = 76; tx = sx; ty = 446;
            } else if (kind === 'bat') {
              sx = Phaser.Math.Between(0, 1) === 0 ? 78 : 882; sy = Phaser.Math.Between(118, 224); tx = 480; ty = 426;
            } else {
              sx = Phaser.Math.Between(200, 760); sy = Phaser.Math.Between(106, 200);
              tx = Phaser.Math.Clamp(sx + Phaser.Math.Between(-95, 95), 170, 790); ty = 436;
            }

            // 0.35s ominous eye-glint telegraph in the dark canopy before emergence!
            var telegraph = scene.add.image(sx, sy, 'dokkaebi_flame_clean')
              .setDisplaySize(54, 54)
              .setTint(kind === 'pumpkin' ? 0xfb923c : (kind === 'bat' ? 0xe879f9 : 0x7dd3fc))
              .setDepth(52);
            var tgX = telegraph.scaleX; var tgY = telegraph.scaleY;
            telegraph.setScale(tgX * 0.25, tgY * 0.25);
            scene.foregroundFxContainer.add(telegraph);
            scene.tweens.add({ targets: telegraph, scaleX: tgX * 1.25, scaleY: tgY * 1.25, alpha: { from: 1, to: 0.1 }, duration: 350, onComplete: function () { telegraph.destroy(); } });

            scheduleSafe(350, function () {
              if (cleanedUp || roundCleared || bossActive || !appState || appState.mode !== 'spooky_cobweb_forest') return;
              var threadGfx = null;
              if (kind === 'spider') {
                threadGfx = scene.add.graphics().setDepth(32);
                scene.modeContainer.add(threadGfx);
                if (Audio) Audio.playSpiderDrop();
              } else if (kind === 'bat') {
                if (Audio) Audio.playBatSwoop();
              }

              // Progressive toddler curve: HUGE & SLOW on Lv.1 -> smaller & brisker on Lv.4+!
              var wrap = scene.add.container(sx, sy).setDepth(48).setScale(prof.startScale);
              var spr = scene.textures.exists('spooky_night_sheet')
                ? scene.add.sprite(0, 0, 'spooky_night_sheet', frame).setDisplaySize(prof.size, prof.size)
                : scene.add.image(0, 0, 'boo_ghost_creep_clean').setDisplaySize(prof.size, prof.size);
              var hit = scene.add.circle(0, 0, prof.hitRadius, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
              wrap.add([spr, hit]);
              scene.foregroundFxContainer.add(wrap);

              var cObj = { wrap: wrap, spr: spr, threadGfx: threadGfx, kind: kind, alive: true, tween: null };
              critters.push(cObj);

              function defeatCritter() {
                if (!cObj.alive || roundCleared) return;
                cObj.alive = false;
                if (cObj.tween) cObj.tween.stop();
                if (Audio) {
                  Audio.playLightningStrike();
                  Audio.speakByKey(kind === 'spider' ? 'spooky_spider' : (kind === 'bat' ? 'spooky_bat' : 'spooky_pumpkin'));
                }
                if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'lupa' }, { silent: true });
                fireLightningBoltTo(wrap.x, wrap.y);
                scene.tweens.add({
                  targets: wrap, scale: 0.1, angle: 360, alpha: 0, duration: 260,
                  onComplete: function () {
                    if (cObj.threadGfx) cObj.threadGfx.destroy();
                    wrap.destroy();
                  }
                });

                clearedCount += 1;
                updateCount();
                if (clearedCount >= targetClears && !roundCleared) {
                  if (level >= 4 && !bossActive) spawnPumpkinBoss();
                  else triggerForestVictory();
                }
              }

              hit.on('pointerdown', function (p, lx, ly, ev) {
                if (ev && ev.stopPropagation) ev.stopPropagation();
                defeatCritter();
              });
              hit.on('pointerover', function (pointer) {
                if (pointer.isDown) defeatCritter();
              });

              cObj.tween = scene.tweens.add({
                targets: wrap, x: tx, y: ty, scale: prof.endScale,
                duration: prof.dropMs, ease: 'Linear',
                onUpdate: function () {
                  if (cObj.threadGfx && cObj.alive) {
                    cObj.threadGfx.clear();
                    cObj.threadGfx.lineStyle(3, 0xe2e8f0, 0.85);
                    cObj.threadGfx.lineBetween(sx, 0, wrap.x, wrap.y - 30 * wrap.scaleY);
                  }
                },
                onComplete: function () {
                  if (!cObj.alive) return;
                  cObj.alive = false;
                  if (cObj.threadGfx) cObj.threadGfx.destroy();
                  if (Audio) Audio.playThunderBoo();
                  scene.cameras.main.shake(180, 0.01);
                  showBilingualToast('BOO!!', '부우! 까꿍! 히히 다음엔 번개로 톡!');
                  scene.tweens.add({ targets: wrap, scale: 1.75, alpha: 0, duration: 360, onComplete: function () { wrap.destroy(); } });
                }
              });
            });
          }

          function spawnForestWave() {
            spawnSingleForestCritter();
            if (prof.doubleSpawn && !bossActive && !roundCleared) {
              scheduleSafe(260, spawnSingleForestCritter);
            }
          }

          // Lv.2+ Giant Cobweb Overlay to Rip Apart for Bonus Stars!
          function spawnGiantCobweb() {
            if (cleanedUp || roundCleared || level < 2 || !scene.textures.exists('spooky_night_sheet')) return;
            var wx = Phaser.Math.Between(240, 720);
            var wy = Phaser.Math.Between(180, 320);
            var webSpr = scene.add.sprite(wx, wy, 'spooky_night_sheet', 7)
              .setDisplaySize(232, 232).setAlpha(0.9).setDepth(58).setInteractive({ useHandCursor: true });
            var webBsX = webSpr.scaleX; var webBsY = webSpr.scaleY;
            scene.foregroundFxContainer.add(webSpr);
            var rip = function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (!webSpr.active) return;
              webSpr.disableInteractive();
              if (Audio) { Audio.playPop(); Audio.speakByKey('cobweb_clear'); }
              showBilingualToast('RIP!!', '찌익! 거미줄 청소 보너스 별!');
              scene.spawnStarburst(wx, wy, 14);
              scene.tweens.add({ targets: webSpr, scaleX: webBsX * 1.45, scaleY: webBsY * 1.45, alpha: 0, angle: 90, duration: 260, onComplete: function () { webSpr.destroy(); } });
            };
            webSpr.on('pointerdown', rip);
            webSpr.on('pointerover', function (pointer) { if (pointer.isDown) rip(); });
          }

          function spawnPumpkinBoss() {
            bossActive = true;
            if (spawnTimer) spawnTimer.remove(false);
            stormDark.setAlpha(0);
            var hp = 5;
            var bossWrap = scene.add.container(300, 220).setDepth(64).setScale(0.35);
            var bossSpr = scene.textures.exists('spooky_night_sheet')
              ? scene.add.sprite(0, 0, 'spooky_night_sheet', 2).setDisplaySize(214, 214)
              : scene.add.image(0, 0, 'dokkaebi_king_clean').setDisplaySize(214, 214);
            var bossBsX = bossSpr.scaleX; var bossBsY = bossSpr.scaleY;
            var bossHit = scene.add.circle(0, 0, 114, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
            bossWrap.add([bossSpr, bossHit]);
            scene.foregroundFxContainer.add(bossWrap);
            scene.tweens.add({ targets: bossWrap, scale: 1.05, duration: 300, ease: 'Back.easeOut' });
            scene.tweens.add({ targets: bossWrap, x: 660, y: 270, duration: 860, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
            if (Audio) { Audio.playThunderBoo(); Audio.speakByKey('spooky_pumpkin'); }
            showBilingualToast('FAST BOSS!!', '초고속 왕 호박유령! 번개 구슬로 5번 톡톡!');

            bossHit.on('pointerdown', function (p, lx, ly, ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              if (hp <= 0) return;
              hp -= 1;
              if (Audio) Audio.playLightningStrike();
              fireLightningBoltTo(bossWrap.x, bossWrap.y);
              scene.cameras.main.shake(170, 0.012);
              scene.tweens.killTweensOf(bossSpr);
              bossSpr.setScale(bossBsX, bossBsY);
              scene.tweens.add({ targets: bossSpr, scaleX: bossBsX * 1.25, scaleY: bossBsY * 0.78, duration: 110, yoyo: true });
              if (hp <= 0) {
                bossActive = false;
                scene.tweens.add({ targets: bossWrap, scale: 0.1, alpha: 0, angle: 360, duration: 360, onComplete: function () { bossWrap.destroy(); } });
                triggerForestVictory();
              }
            });
          }

          function triggerForestVictory() {
            if (roundCleared) return;
            roundCleared = true;
            if (spawnTimer) spawnTimer.remove(false);
            if (webTimer) webTimer.remove(false);
            stormDark.setAlpha(0);
            if (scene.textures.exists('spooky_night_sheet')) {
              var chest = scene.add.sprite(480, 290, 'spooky_night_sheet', 15).setDisplaySize(172, 172).setDepth(70);
              var chX = chest.scaleX; var chY = chest.scaleY;
              chest.setScale(chX * 0.2, chY * 0.2);
              scene.foregroundFxContainer.add(chest);
              scene.tweens.add({ targets: chest, scaleX: chX * 1.15, scaleY: chY * 1.15, duration: 420, ease: 'Back.easeOut' });
            }
            if (Audio) { Audio.playChestOpen(); Audio.playFanfare(); Audio.speakByKey('spooky_treasure'); }
            showBilingualToast('CANDY CHEST!!', '우와! 숲밤 탐험 성공! 사탕 보물상자 팡!');
            scene.spawnConfettiShower();
            level += 1;
            scheduleSafe(2200, function () {
              if (appState && appState.mode === 'spooky_cobweb_forest') startForestRound();
            });
          }

          // Calm, eye-safe moonlit forest (removed periodic full-screen storm blackout & strobe flashes!)
          stormDark.setAlpha(0);

          // Accelerating heartbeat as nearest critter descends closer!
          scene.activeSpookyTick = function (time) {
            if (cleanedUp || roundCleared || bossActive) return;
            var maxY = 0;
            for (var i = 0; i < critters.length; i++) {
              if (critters[i].alive && critters[i].wrap && critters[i].wrap.active && critters[i].wrap.y > maxY) {
                maxY = critters[i].wrap.y;
              }
            }
            if (maxY > 210) {
              var interval = Math.max(260, 740 - (maxY - 210) * 2.0);
              if (time - lastHbAt > interval) {
                lastHbAt = time;
                if (Audio) Audio.playHeartbeat(Math.min(1, (maxY - 180) / 260));
              }
            }
          };

          spawnTimer = addTrackedEvent({ delay: prof.spawnMs, loop: true, callback: spawnForestWave });
          webTimer = addTrackedEvent({ delay: 3900, loop: true, callback: spawnGiantCobweb });
          scheduleSafe(450, spawnForestWave);

          scene.spookyCleanup = function () {
            cleanedUp = true;
            trackedTimers.forEach(function (t) { if (t && t.remove) t.remove(false); });
            trackedTimers = [];
            if (spawnTimer) spawnTimer.remove(false);
            if (webTimer) webTimer.remove(false);
            critters.forEach(function (c) {
              if (c.tween) c.tween.stop();
              if (c.threadGfx) c.threadGfx.destroy();
            });
            scene.activeSpookyTick = null;
          };

          if (Audio) {
            Audio.playSpookyCreep();
            Audio.speakBilingual('Night Forest!', '어두운 숲에서 다가오는 거미와 박쥐를 번개로 톡톡!');
          }
        }

        startForestRound();
      },

      // =========================================================================
      // MODE 22: SKELETON RATTLE CRYPT (`spooky_skeleton_crypt`) — HOTD 1st-Person Rail Shooter!
      // Room 1 (Stone Pillars) -> Room 2 (Misty Corridor & Bats/Mummies) -> Room 3 (Skeleton King Boss!)
      // Crosshair + Unlimited Rapid-Fire + Pulsing Target Rings + Weak-Point Cancel!
      // =========================================================================
      buildSpookySkeletonCryptMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(88, 486, 872, 486);

        var stage = 1;
        var cleanedUp = false;
        var trackedTimers = [];
        var activePtrHandlers = null;
        var bgBaseScaleX = 1;
        var bgBaseScaleY = 1;

        function captureBgBaseScale() {
          if (!scene.bgImage || !scene.bgImage.active) return;
          scene.tweens.killTweensOf(scene.bgImage);
          scene.bgImage.setPosition(480, 270).setDisplaySize(960, 540).clearTint();
          bgBaseScaleX = scene.bgImage.scaleX;
          bgBaseScaleY = scene.bgImage.scaleY;
        }

        function restoreBgImage() {
          if (!scene.bgImage || !scene.bgImage.active) return;
          scene.tweens.killTweensOf(scene.bgImage);
          scene.bgImage.setPosition(480, 270).setDisplaySize(960, 540).clearTint();
        }

        function scheduleSafe(ms, fn) {
          var ev = scene.time.delayedCall(ms, function () {
            if (cleanedUp) return;
            fn();
          });
          trackedTimers.push(ev);
          return ev;
        }
        function addTrackedEvent(cfg) {
          var ev = scene.time.addEvent(cfg);
          trackedTimers.push(ev);
          return ev;
        }
        function clearPtrHandlers() {
          if (activePtrHandlers) {
            scene.input.off('pointerdown', activePtrHandlers.down);
            scene.input.off('pointermove', activePtrHandlers.move);
            activePtrHandlers = null;
          }
        }
        function clearTrackedTimers() {
          trackedTimers.forEach(function (t) { if (t && t.remove) t.remove(false); });
          trackedTimers = [];
        }

        // Authentic stone-pillar ambush coordinates aligned to bg_spooky_crypt.png
        var PILLAR_SPOTS = [
          { id: 'left_front', x: 148, y: 312, outX: 255, endX: 245, endY: 422, endScale: 1.56 },
          { id: 'left_mid', x: 252, y: 292, outX: 335, endX: 325, endY: 416, endScale: 1.52 },
          { id: 'center', x: 480, y: 274, outX: 480, endX: 480, endY: 420, endScale: 1.58 },
          { id: 'right_mid', x: 708, y: 292, outX: 625, endX: 635, endY: 416, endScale: 1.52 },
          { id: 'right_front', x: 812, y: 312, outX: 705, endX: 715, endY: 422, endScale: 1.56 }
        ];

        var ROOM_THEMES = {
          1: {
            tint: 0xd8b4fe,
            overlayColor: 0x1e1033,
            overlayAlpha: 0.14,
            zoomStart: 1.00,
            zoomPeak: 1.15,
            zoomRest: 1.05,
            title: 'ROOM 1',
            sub: 'GO! ▶▶  돌기둥 기습!'
          },
          2: {
            tint: 0x99f6e4,
            overlayColor: 0x0b1a2d,
            overlayAlpha: 0.24,
            zoomStart: 1.05,
            zoomPeak: 1.22,
            zoomRest: 1.11,
            title: 'ROOM 2',
            sub: 'GO! ▶▶  안개 통로!'
          },
          3: {
            tint: 0xfca5a5,
            overlayColor: 0x330812,
            overlayAlpha: 0.22,
            zoomStart: 1.11,
            zoomPeak: 1.26,
            zoomRest: 1.16,
            title: '⚠ BOSS ROOM',
            sub: 'THE SKELETON KING'
          }
        };

        var WEAK_POINTS = [
          { id: 'crown', ox: 0, oy: -98, label: '왕관!' },
          { id: 'left_arm', ox: -92, oy: 12, label: '왼팔!' },
          { id: 'right_arm', ox: 92, oy: 12, label: '오른팔!' },
          { id: 'chest', ox: 0, oy: 22, label: '가슴!' }
        ];

        function startStage() {
          if (cleanedUp) return;
          scene.modeContainer.removeAll(true);
          scene.foregroundFxContainer.removeAll(true);
          clearTrackedTimers();
          clearPtrHandlers();
          captureBgBaseScale();

          var currentRoom = 1;
          var roomKills = 0;
          var roomTarget = 4;
          var railAdvancing = false;
          var stageCleared = false;
          var spawnTimer = null;
          var thunderTimer = null;
          var bossActive = false;
          var bossObj = null;
          var activeEnemies = [];
          var lastEnemyDepth = 30;
          var lastAttackAt = 0;

          // Atmospheric room overlay inside modeContainer (under enemies!)
          var roomOverlay = scene.add.rectangle(480, 270, 960, 540, 0x1e1033, 0.14);
          scene.modeContainer.add(roomOverlay);

          // Red thunder/lightning flash overlay & Claw Slash FX (above enemies, below HUD!)
          var thunderTint = scene.add.rectangle(480, 270, 960, 540, 0xe0f2fe, 0).setDepth(55);
          var clawFlashGfx = scene.add.graphics().setDepth(68);
          var redBorderGfx = scene.add.graphics().setDepth(67);
          redBorderGfx.lineStyle(18, 0xef4444, 0.72);
          redBorderGfx.strokeRect(9, 9, 942, 522);
          redBorderGfx.setAlpha(0);
          scene.foregroundFxContainer.add([thunderTint, redBorderGfx, clawFlashGfx]);

          // Top Arcade Progress HUD (Room 1 & 2)
          var topHudWrap = scene.add.container(480, 42).setDepth(74);
          var topHudBg = drawRoundedCard(scene, 0, 0, 430, 48, 22, 0x0f172a, 0.92, 0x38bdf8, 3);
          var stageTxt = scene.add.text(-146, 0, 'STAGE ' + stage, {
            fontFamily: FONT_STACK, fontSize: '17px', fontStyle: '900', color: '#FEF08A'
          }).setOrigin(0.5);
          var roomTxt = scene.add.text(-28, 0, 'ROOM 1/3', {
            fontFamily: FONT_STACK, fontSize: '17px', fontStyle: '900', color: '#67E8F9'
          }).setOrigin(0.5);
          var killIcon = scene.textures.exists('spooky_night_sheet')
            ? scene.add.sprite(74, 0, 'spooky_night_sheet', 3).setDisplaySize(30, 30)
            : scene.add.image(74, 0, 'dokkaebi_flame_clean').setDisplaySize(26, 26);
          var killTxt = scene.add.text(142, 0, '0 / 4', {
            fontFamily: FONT_STACK, fontSize: '20px', fontStyle: '900', color: '#FFFFFF'
          }).setOrigin(0.5);
          topHudWrap.add([topHudBg, stageTxt, roomTxt, killIcon, killTxt]);
          scene.foregroundFxContainer.add(topHudWrap);

          function updateTopHud() {
            stageTxt.setText('STAGE ' + stage);
            roomTxt.setText('ROOM ' + currentRoom + '/3');
            killTxt.setText(roomKills + ' / ' + roomTarget);
          }

          // Top Boss HP Gauge Bar (shown during Room 3)
          var bossHpWrap = scene.add.container(480, 48).setDepth(74).setVisible(false);
          var bossBarBg = drawRoundedCard(scene, 0, 0, 500, 54, 18, 0x1e0b16, 0.95, 0xfbbf24, 3);
          var bossNameTxt = scene.add.text(0, -13, '👑  SKELETON KING  HP', {
            fontFamily: FONT_STACK, fontSize: '14px', fontStyle: '900', color: '#FEF08A'
          }).setOrigin(0.5);
          var bossTrack = scene.add.rectangle(0, 10, 452, 18, 0x3b0a18, 0.95).setStrokeStyle(2, 0x7f1d1d, 0.9);
          var bossFill = scene.add.rectangle(-226, 10, 452, 16, 0xef4444, 1).setOrigin(0, 0.5);
          bossHpWrap.add([bossBarBg, bossNameTxt, bossTrack, bossFill]);
          scene.foregroundFxContainer.add(bossHpWrap);

          function updateBossHpBar(hp, maxHp) {
            var ratio = Math.max(0, Math.min(1, hp / Math.max(1, maxHp)));
            bossFill.setDisplaySize(Math.max(0, 452 * ratio), 16);
            bossFill.setFillStyle(ratio > 0.5 ? 0xef4444 : (ratio > 0.25 ? 0xf97316 : 0xfacc15), 1);
          }

          // Live 1st-Person Crosshair Reticle (golden-cyan circular HUD crosshair!)
          var crosshairWrap = scene.add.container(480, 260).setDepth(86);
          var retGfx = scene.add.graphics();
          retGfx.lineStyle(4, 0x22d3ee, 0.92);
          retGfx.strokeCircle(0, 0, 27);
          retGfx.lineStyle(2.5, 0xfef08a, 0.96);
          retGfx.strokeCircle(0, 0, 14);
          retGfx.lineStyle(3.5, 0xfef08a, 0.98);
          retGfx.lineBetween(-36, 0, -18, 0);
          retGfx.lineBetween(18, 0, 36, 0);
          retGfx.lineBetween(0, -36, 0, -18);
          retGfx.lineBetween(0, 18, 0, 36);
          retGfx.fillStyle(0xfef08a, 1);
          retGfx.fillCircle(0, 0, 3);
          var hitMarkerGfx = scene.add.graphics().setAlpha(0);
          crosshairWrap.add([retGfx, hitMarkerGfx]);
          scene.foregroundFxContainer.add(crosshairWrap);

          function flashHitMarker(colorHex, sizePx) {
            hitMarkerGfx.clear();
            var sz = sizePx || 18;
            hitMarkerGfx.lineStyle(5, colorHex || 0xef4444, 1);
            hitMarkerGfx.lineBetween(-sz, -sz, -5, -5);
            hitMarkerGfx.lineBetween(5, 5, sz, sz);
            hitMarkerGfx.lineBetween(sz, -sz, 5, -5);
            hitMarkerGfx.lineBetween(-5, 5, -sz, sz);
            hitMarkerGfx.setAlpha(1);
            scene.tweens.killTweensOf(hitMarkerGfx);
            scene.tweens.add({ targets: hitMarkerGfx, alpha: 0, duration: 150 });
          }

          function showFloatingText(x, y, text, color, sizeStr) {
            var t = scene.add.text(x, y, text, {
              fontFamily: FONT_STACK,
              fontSize: sizeStr || '26px',
              fontStyle: '900',
              color: color || '#FEF08A',
              stroke: '#0f172a',
              strokeThickness: 6
            }).setOrigin(0.5).setDepth(82);
            scene.foregroundFxContainer.add(t);
            scene.tweens.add({
              targets: t,
              y: y - 54,
              alpha: { from: 1, to: 0 },
              duration: 540,
              ease: 'Cubic.easeOut',
              onComplete: function () { if (t && t.active) t.destroy(); }
            });
          }

          function showMuzzleSpark(x, y, big) {
            if (scene.textures.exists('spooky_night_sheet')) {
              var spark = scene.add.sprite(x, y, 'spooky_night_sheet', 14)
                .setDisplaySize(big ? 116 : 68, big ? 116 : 68)
                .setDepth(80);
              var spX = spark.scaleX; var spY = spark.scaleY;
              spark.setScale(spX * 0.45, spY * 0.45).setAngle(Phaser.Math.Between(0, 359));
              scene.foregroundFxContainer.add(spark);
              scene.tweens.add({
                targets: spark,
                scaleX: spX * 1.45, scaleY: spY * 1.45,
                alpha: { from: 1, to: 0 },
                duration: 165,
                onComplete: function () { if (spark && spark.active) spark.destroy(); }
              });
            }
          }

          function triggerClawSlashFX(toastKo) {
            var now = scene.time.now;
            if (now - lastAttackAt < 450) return;
            lastAttackAt = now;
            if (Audio) Audio.playJumpScareSting();
            scene.cameras.main.shake(200, 0.012);
            redBorderGfx.setAlpha(0.55);
            scene.tweens.killTweensOf(redBorderGfx);
            scene.tweens.add({ targets: redBorderGfx, alpha: 0, duration: 480 });

            clawFlashGfx.clear();
            clawFlashGfx.lineStyle(18, 0xdc2626, 0.92);
            clawFlashGfx.lineBetween(190, 70, 620, 440);
            clawFlashGfx.lineBetween(310, 50, 760, 430);
            clawFlashGfx.lineBetween(450, 40, 860, 370);
            clawFlashGfx.lineStyle(7, 0xfef08a, 0.85);
            clawFlashGfx.lineBetween(200, 78, 610, 430);
            clawFlashGfx.lineBetween(320, 58, 750, 420);
            clawFlashGfx.setAlpha(1);
            scene.tweens.killTweensOf(clawFlashGfx);
            scene.tweens.add({ targets: clawFlashGfx, alpha: 0, duration: 340 });

            showBilingualToast('BOO!!', toastKo || '으아악! 까꿍! 팡팡 쏴서 날려버려!');
          }

          function showRoomBanner(titleText, subText, accentHex) {
            var banner = scene.add.container(480, 240).setDepth(80).setScale(0.6);
            var card = drawRoundedCard(scene, 0, 0, 480, 126, 28, 0x0f172a, 0.92, accentHex || 0xfef08a, 5);
            var t1 = scene.add.text(0, -18, titleText, {
              fontFamily: FONT_STACK, fontSize: '42px', fontStyle: '900',
              color: '#FEF08A', stroke: '#7f1d1d', strokeThickness: 6
            }).setOrigin(0.5);
            var t2 = scene.add.text(0, 30, subText, {
              fontFamily: FONT_STACK, fontSize: '23px', fontStyle: '900', color: '#67E8F9'
            }).setOrigin(0.5);
            banner.add([card, t1, t2]);
            scene.foregroundFxContainer.add(banner);
            scene.tweens.add({
              targets: banner, scale: 1.04, duration: 240, ease: 'Back.easeOut',
              onComplete: function () {
                scheduleSafe(680, function () {
                  if (!banner || !banner.active) return;
                  scene.tweens.add({
                    targets: banner, x: -260, alpha: 0, duration: 280, ease: 'Cubic.easeIn',
                    onComplete: function () { if (banner && banner.active) banner.destroy(); }
                  });
                });
              }
            });
          }

          function launchParabolicKO(wrap) {
            var dirX = (Math.random() < 0.5 ? -1 : 1) * Phaser.Math.Between(240, 420);
            var sx = wrap.x;
            var sy = wrap.y;
            var spin = dirX < 0 ? -640 : 640;
            scene.tweens.add({
              targets: wrap,
              x: sx + dirX * 0.45, y: sy - Phaser.Math.Between(120, 200), angle: spin * 0.45,
              duration: 185, ease: 'Cubic.easeOut',
              onComplete: function () {
                if (!wrap || !wrap.active) return;
                scene.tweens.add({
                  targets: wrap,
                  x: sx + dirX, y: 630, angle: spin, alpha: 0.15,
                  duration: 310, ease: 'Cubic.easeIn',
                  onComplete: function () { if (wrap && wrap.active) wrap.destroy(); }
                });
              }
            });
          }

          function clearActiveEnemies() {
            activeEnemies.forEach(function (e) {
              e.alive = false;
              if (e.tween) e.tween.stop();
              if (e.ringTween) e.ringTween.stop();
              if (e.wrap && e.wrap.active) e.wrap.destroy();
            });
            activeEnemies = [];
          }

          function drawHpPips(gfx, hp, maxHp) {
            if (!gfx || !gfx.active) return;
            gfx.clear();
            if (maxHp <= 1) return;
            var gap = 22;
            var startX = -((maxHp - 1) * gap) / 2;
            for (var i = 0; i < maxHp; i++) {
              gfx.fillStyle(i < hp ? 0x22d3ee : 0x334155, 1);
              gfx.lineStyle(2.5, 0x0f172a, 1);
              gfx.fillCircle(startX + i * gap, -76, 7.5);
              gfx.strokeCircle(startX + i * gap, -76, 7.5);
            }
          }

          function defeatEnemy(e) {
            if (!e.alive || stageCleared) return;
            e.alive = false;
            if (e.tween) e.tween.stop();
            if (e.ringTween) e.ringTween.stop();
            if (e.targetRing && e.targetRing.active) e.targetRing.setVisible(false);
            if (e.hpGfx && e.hpGfx.active) e.hpGfx.clear();
            if (e.spr && e.spr.active) e.spr.setTint(0xfef08a);
            if (Audio) { Audio.playBoneRattle(); Audio.playTowerCrash(); }
            if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'mossi' }, { silent: true });
            scene.cameras.main.shake(125, 0.009);
            scene.spawnStarburst(e.wrap.x, e.wrap.y, 20);
            showFloatingText(e.wrap.x, e.wrap.y - 36, 'BANG!!', '#FEF08A', '24px');
            launchParabolicKO(e.wrap);

            roomKills += 1;
            updateTopHud();
            if (roomKills >= roomTarget && !railAdvancing && !stageCleared) {
              if (spawnTimer) { spawnTimer.remove(false); spawnTimer = null; }
              if (thunderTimer) { thunderTimer.remove(false); thunderTimer = null; }
              clearActiveEnemies();
              showFloatingText(480, 190, 'ROOM CLEAR!', '#86EFAC', '42px');
              if (Audio) Audio.playSunChime();
              scheduleSafe(850, function () {
                if (cleanedUp || stageCleared) return;
                advanceToRoom(currentRoom + 1);
              });
            }
          }

          function hitEnemy(e) {
            if (!e.alive || stageCleared) return;
            e.hp -= 1;
            if (e.spr && e.spr.active) {
              e.spr.setTint(0xff6b6b);
              scene.tweens.killTweensOf(e.spr);
              e.spr.setScale(e.bsX * 1.24, e.bsY * 0.78);
              scene.tweens.add({ targets: e.spr, scaleX: e.bsX, scaleY: e.bsY, duration: 120, ease: 'Back.easeOut' });
              scheduleSafe(115, function () { if (e.spr && e.spr.active && e.alive) e.spr.clearTint(); });
            }
            if (e.hp > 0) {
              if (Audio) Audio.playBoneRattle();
              drawHpPips(e.hpGfx, e.hp, e.maxHp);
              scene.spawnStarburst(e.wrap.x, e.wrap.y, 12);
              showFloatingText(e.wrap.x, e.wrap.y - 42, 'HIT!', '#67E8F9', '22px');
              // Strong arcade Hit-Stun pushback!
              if (e.tween) e.tween.stop();
              var pushY = Math.max(245, e.wrap.y - 52);
              var pushScale = Math.max(0.46, e.wrap.scaleX - 0.24);
              scene.tweens.add({
                targets: e.wrap,
                y: pushY, scale: pushScale, angle: { from: -14, to: 14 },
                duration: 155,
                onComplete: function () {
                  if (e.alive && e.startAdvance) { e.wrap.setAngle(0); e.startAdvance(); }
                }
              });
              return;
            }
            defeatEnemy(e);
          }

          function getCryptStageProfile(st) {
            if (st <= 1) return { baseSize: 176, startScale: 0.78, endScale: 1.32, maxSimultaneous: 2, spawnMs: 2600, rushDur: 6800, mummyDur: 7600, batDur: 6000, hitPad: 48, bossMaxHp: 8, bossCycleDur: 5400, bossWeakRadius: 88 };
            if (st === 2) return { baseSize: 154, startScale: 0.66, endScale: 1.24, maxSimultaneous: 3, spawnMs: 2100, rushDur: 5400, mummyDur: 6100, batDur: 4800, hitPad: 42, bossMaxHp: 10, bossCycleDur: 4600, bossWeakRadius: 80 };
            if (st === 3) return { baseSize: 136, startScale: 0.56, endScale: 1.18, maxSimultaneous: 3, spawnMs: 1700, rushDur: 4200, mummyDur: 4800, batDur: 3800, hitPad: 36, bossMaxHp: 12, bossCycleDur: 3900, bossWeakRadius: 74 };
            return { baseSize: 120, startScale: 0.48, endScale: 1.14, maxSimultaneous: 4, spawnMs: 1400, rushDur: 3300, mummyDur: 3900, batDur: 3000, hitPad: 34, bossMaxHp: 14, bossCycleDur: 3300, bossWeakRadius: 68 };
          }

          function spawnRoomEnemy() {
            var prof = getCryptStageProfile(stage);
            activeEnemies = activeEnemies.filter(function (e) { return e.alive; });
            if (cleanedUp || stageCleared || railAdvancing || bossActive || activeEnemies.length >= prof.maxSimultaneous) return;
            if (roomKills + activeEnemies.length >= roomTarget) return;

            var spot = PILLAR_SPOTS[Phaser.Math.Between(0, PILLAR_SPOTS.length - 1)];
            var kind = 'skeleton';
            var maxHp = 1;
            if (currentRoom === 1) {
              kind = Math.random() < 0.35 ? 'ghost' : 'skeleton';
            } else {
              var r = Math.random();
              if (r < 0.44) {
                kind = 'mummy';
                maxHp = stage >= 2 ? 3 : 2;
              } else if (r < 0.78) {
                kind = 'bat';
              } else {
                kind = 'skeleton';
              }
            }

            var isBat = kind === 'bat';
            var initX = isBat ? (Math.random() < 0.5 ? 70 : 890) : spot.x;
            var initY = isBat ? Phaser.Math.Between(105, 195) : spot.y;
            var startScale = isBat ? Math.min(1.0, prof.startScale + 0.08) : prof.startScale;
            lastEnemyDepth = Math.min(48, lastEnemyDepth + 1);

            var wrap = scene.add.container(initX, initY).setDepth(lastEnemyDepth).setScale(startScale);
            var spr;
            var eSize = kind === 'mummy' ? (prof.baseSize + 6) : prof.baseSize;
            if (kind === 'ghost' && scene.textures.exists('boo_ghost_creep_clean')) {
              spr = scene.add.image(0, 0, 'boo_ghost_creep_clean').setDisplaySize(eSize, eSize);
            } else if (kind === 'bat' && scene.textures.exists('spooky_night_sheet')) {
              spr = scene.add.sprite(0, 0, 'spooky_night_sheet', 1).setDisplaySize(eSize, eSize);
            } else if (kind === 'mummy' && scene.textures.exists('spooky_night_sheet')) {
              spr = scene.add.sprite(0, 0, 'spooky_night_sheet', 4).setDisplaySize(eSize, eSize);
            } else if (scene.textures.exists('spooky_night_sheet')) {
              spr = scene.add.sprite(0, 0, 'spooky_night_sheet', 3).setDisplaySize(eSize, eSize);
            } else {
              spr = scene.add.image(0, 0, 'dokkaebi_creep_clean').setDisplaySize(eSize, eSize);
            }
            var bsX = spr.scaleX;
            var bsY = spr.scaleY;

            // Wordless pulsing red-yellow circular target ring!
            var targetRing = scene.add.graphics();
            targetRing.lineStyle(5, 0xef4444, 0.92);
            targetRing.strokeCircle(0, 0, 48);
            targetRing.lineStyle(3, 0xfef08a, 0.95);
            targetRing.strokeCircle(0, 0, 38);
            var ringTween = scene.tweens.add({
              targets: targetRing,
              scale: { from: 0.88, to: 1.18 },
              duration: 340, yoyo: true, repeat: -1
            });

            var hpGfx = scene.add.graphics();
            drawHpPips(hpGfx, maxHp, maxHp);

            wrap.add([spr, targetRing, hpGfx]);
            scene.modeContainer.add(wrap);

            var eObj = {
              wrap: wrap, spr: spr, bsX: bsX, bsY: bsY,
              targetRing: targetRing, ringTween: ringTween, hpGfx: hpGfx,
              kind: kind, hp: maxHp, maxHp: maxHp, alive: true,
              tween: null, startAdvance: null, spot: spot, isBat: isBat
            };
            activeEnemies.push(eObj);

            var rushDur = isBat ? prof.batDur : (kind === 'mummy' ? prof.mummyDur : prof.rushDur);

            eObj.startAdvance = function () {
              if (!eObj.alive || stageCleared || railAdvancing) return;
              if (eObj.tween) eObj.tween.stop();
              var destX = isBat ? (wrap.x < 480 ? 790 : 170) : spot.endX;
              var destY = isBat ? Phaser.Math.Between(165, 295) : spot.endY;
              var destScale = prof.endScale;
              eObj.tween = scene.tweens.add({
                targets: wrap, x: destX, y: destY, scale: destScale,
                duration: rushDur, ease: 'Linear',
                onUpdate: function () {
                  if (!eObj.alive) return;
                  var pct = Math.min(1, (wrap.scaleX - startScale) / Math.max(0.1, destScale - startScale));
                  if (pct > 0.72 && targetRing.active) {
                    targetRing.clear();
                    targetRing.lineStyle(6.5, 0xdc2626, 1);
                    targetRing.strokeCircle(0, 0, 50);
                    targetRing.lineStyle(3.5, 0xfacc15, 1);
                    targetRing.strokeCircle(0, 0, 40);
                  }
                },
                onComplete: function () {
                  if (!eObj.alive || stageCleared || railAdvancing) return;
                  triggerClawSlashFX(isBat ? '으아악! 박쥐 급습! 탕!' : '으아악! 까꿍! 팡팡 쏴!');
                  // No-Fail step-back so toddler gets another crisp shot!
                  var backY = isBat ? Phaser.Math.Between(115, 195) : spot.y;
                  var backX = isBat ? (wrap.x < 480 ? 830 : 130) : spot.outX;
                  scene.tweens.add({
                    targets: wrap, x: backX, y: backY, scale: Math.max(0.55, startScale + 0.14),
                    duration: 280, ease: 'Cubic.easeOut',
                    onComplete: function () { if (eObj.alive) eObj.startAdvance(); }
                  });
                }
              });
            };

            if (isBat) {
              if (Audio) Audio.playBatSwoop();
              eObj.startAdvance();
            } else {
              // Crisp burst-out from behind the stone pillar!
              if (Audio) Audio.playBoneRattle();
              eObj.tween = scene.tweens.add({
                targets: wrap,
                x: spot.outX, scale: 0.62,
                duration: 240, ease: 'Back.easeOut',
                onComplete: function () {
                  if (eObj.alive) eObj.startAdvance();
                }
              });
            }
          }

          function startSkeletonKingBoss() {
            if (cleanedUp || stageCleared || bossActive) return;
            bossActive = true;
            topHudWrap.setVisible(false);
            bossHpWrap.setVisible(true);

            var bossProf = getCryptStageProfile(stage);
            var maxHp = bossProf.bossMaxHp;
            var hp = maxHp;
            var weakHitsNeeded = stage >= 2 ? 2 : 1;
            var currentWeakHits = 0;
            var lastWeakIdx = -1;
            var activeWeak = null;
            var chargeTween = null;
            var ringShrinkTween = null;
            var chargeTimer = null;
            var isBossStaggered = false;

            updateBossHpBar(hp, maxHp);

            var bossWrap = scene.add.container(480, 248).setDepth(62).setScale(0.52);
            var kingSpr = scene.textures.exists('spooky_night_sheet')
              ? scene.add.sprite(0, 0, 'spooky_night_sheet', 5).setDisplaySize(270, 270)
              : scene.add.image(0, 0, 'dokkaebi_king_clean').setDisplaySize(270, 270);
            var kBsX = kingSpr.scaleX;
            var kBsY = kingSpr.scaleY;

            // Shifting HOTD Weak-Point Cancel Circle (anchored on King's crown/arms/chest!)
            var weakWrap = scene.add.container(0, -98).setVisible(false);
            var weakCoreGfx = scene.add.graphics();
            weakCoreGfx.lineStyle(7, 0xef4444, 0.98);
            weakCoreGfx.strokeCircle(0, 0, 44);
            weakCoreGfx.lineStyle(4, 0xfef08a, 1);
            weakCoreGfx.strokeCircle(0, 0, 29);
            weakCoreGfx.lineBetween(-54, 0, -24, 0);
            weakCoreGfx.lineBetween(24, 0, 54, 0);
            weakCoreGfx.lineBetween(0, -54, 0, -24);
            weakCoreGfx.lineBetween(0, 24, 0, 54);
            var weakShrinkRing = scene.add.graphics();
            weakShrinkRing.lineStyle(5, 0xfacc15, 0.92);
            weakShrinkRing.strokeCircle(0, 0, 62);
            var weakLabel = scene.add.text(0, 54, '약점!', {
              fontFamily: FONT_STACK, fontSize: '18px', fontStyle: '900',
              color: '#FEF08A', stroke: '#7f1d1d', strokeThickness: 5
            }).setOrigin(0.5);
            weakWrap.add([weakShrinkRing, weakCoreGfx, weakLabel]);

            bossWrap.add([kingSpr, weakWrap]);
            scene.foregroundFxContainer.add(bossWrap);
            // Keep crosshair & claw flash above boss!
            scene.foregroundFxContainer.bringToTop(clawFlashGfx);
            scene.foregroundFxContainer.bringToTop(bossHpWrap);
            scene.foregroundFxContainer.bringToTop(crosshairWrap);

            if (Audio) {
              Audio.playLightningStrike();
              Audio.playHeavyStomp();
              Audio.speakByKey('spooky_skeleton_king');
            }
            scene.cameras.main.shake(240, 0.014);

            function hideWeakPoint() {
              weakWrap.setVisible(false);
              if (ringShrinkTween) { ringShrinkTween.stop(); ringShrinkTween = null; }
              if (chargeTimer) { chargeTimer.remove(false); chargeTimer = null; }
              activeWeak = null;
            }

            function startChargeCycle() {
              if (cleanedUp || stageCleared || !bossActive || hp <= 0) return;
              isBossStaggered = false;
              currentWeakHits = 0;
              var nextIdx = Phaser.Math.Between(0, WEAK_POINTS.length - 1);
              if (nextIdx === lastWeakIdx) nextIdx = (nextIdx + 1) % WEAK_POINTS.length;
              lastWeakIdx = nextIdx;
              activeWeak = WEAK_POINTS[nextIdx];

              weakWrap.setPosition(activeWeak.ox, activeWeak.oy).setVisible(true);
              weakLabel.setText(activeWeak.label);
              weakShrinkRing.setScale(1.38);

              var cycleDur = bossProf.bossCycleDur;
              if (ringShrinkTween) ringShrinkTween.stop();
              ringShrinkTween = scene.tweens.add({
                targets: weakShrinkRing, scale: 0.45, duration: cycleDur, ease: 'Linear'
              });

              kingSpr.setTint(0xfca5a5);
              if (chargeTween) chargeTween.stop();
              chargeTween = scene.tweens.add({
                targets: bossWrap, y: 298, scale: 1.38, duration: cycleDur, ease: 'Linear'
              });

              if (chargeTimer) chargeTimer.remove(false);
              chargeTimer = scheduleSafe(cycleDur, function () {
                if (!bossActive || isBossStaggered || hp <= 0 || stageCleared) return;
                hideWeakPoint();
                triggerClawSlashFX('으아악! 대왕 돌진! 빨간 원을 쏴!');
                kingSpr.clearTint();
                scene.tweens.add({
                  targets: bossWrap, y: 248, scale: 0.96, duration: 300, ease: 'Cubic.easeOut',
                  onComplete: function () { scheduleSafe(240, startChargeCycle); }
                });
              });
            }

            scene.tweens.add({
              targets: bossWrap, scale: 1.0, duration: 480, ease: 'Back.easeOut',
              onComplete: function () {
                scheduleSafe(320, startChargeCycle);
              }
            });

            bossObj = {
              wrap: bossWrap,
              getWeakWorldPos: function () {
                if (!activeWeak || !weakWrap.visible) return null;
                return {
                  x: bossWrap.x + activeWeak.ox * bossWrap.scaleX,
                  y: bossWrap.y + activeWeak.oy * bossWrap.scaleY,
                  radius: bossProf.bossWeakRadius * Math.max(0.85, bossWrap.scaleX)
                };
              },
              applyHit: function (isCritical, hitX, hitY) {
                if (hp <= 0 || stageCleared) return;
                var dmg = isCritical ? 2 : 1;
                hp = Math.max(0, hp - dmg);
                updateBossHpBar(hp, maxHp);

                if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'mossi' }, { silent: true });
                scene.tweens.killTweensOf(kingSpr);
                kingSpr.setScale(kBsX * 1.18, kBsY * 0.84);
                scene.tweens.add({ targets: kingSpr, scaleX: kBsX, scaleY: kBsY, duration: 120, ease: 'Back.easeOut' });
                kingSpr.setTint(isCritical ? 0xfef08a : 0xff6b6b);
                scheduleSafe(110, function () { if (kingSpr && kingSpr.active && hp > 0) kingSpr.clearTint(); });

                if (isCritical) {
                  if (Audio) { Audio.playTowerCrash(); Audio.playBoneRattle(); Audio.playHeavyStomp(); }
                  scene.cameras.main.shake(160, 0.012);
                  scene.spawnStarburst(hitX, hitY, 26);
                  showFloatingText(hitX, hitY - 32, 'CRITICAL!!', '#FEF08A', '32px');
                  currentWeakHits += 1;
                  if (hp > 0 && currentWeakHits >= weakHitsNeeded) {
                    isBossStaggered = true;
                    hideWeakPoint();
                    if (chargeTween) { chargeTween.stop(); chargeTween = null; }
                    showFloatingText(bossWrap.x, bossWrap.y - 110, '크악! 캔슬!', '#67E8F9', '30px');
                    scene.tweens.add({
                      targets: bossWrap, y: 232, scale: 0.88, angle: { from: -12, to: 12 },
                      duration: 210, yoyo: true,
                      onComplete: function () {
                        if (!bossActive || hp <= 0) return;
                        bossWrap.setAngle(0);
                        scheduleSafe(260, startChargeCycle);
                      }
                    });
                  }
                } else {
                  if (Audio) Audio.playBoneRattle();
                  scene.cameras.main.shake(95, 0.008);
                  scene.spawnStarburst(hitX, hitY, 12);
                  showFloatingText(hitX, hitY - 26, 'HIT!', '#FFFFFF', '22px');
                }

                if (hp <= 0) {
                  bossActive = false;
                  hideWeakPoint();
                  if (chargeTween) { chargeTween.stop(); chargeTween = null; }
                  triggerStageClear(bossWrap, kingSpr);
                }
              }
            };
          }

          function triggerStageClear(bossWrap, kingSpr) {
            if (stageCleared) return;
            stageCleared = true;
            if (spawnTimer) { spawnTimer.remove(false); spawnTimer = null; }
            if (thunderTimer) { thunderTimer.remove(false); thunderTimer = null; }
            clearActiveEnemies();

            // Arcade slow-mo multi-burst boss KO (zero harsh full-screen flash!)
            if (Audio) { Audio.playLightningStrike(); Audio.playTowerCrash(); Audio.playHeavyStomp(); }
            scene.cameras.main.shake(300, 0.014);
            kingSpr.setTint(0xfef08a);
            showMuzzleSpark(bossWrap.x - 45, bossWrap.y - 30, true);
            scheduleSafe(140, function () { showMuzzleSpark(bossWrap.x + 55, bossWrap.y + 15, true); });
            scheduleSafe(280, function () {
              showMuzzleSpark(bossWrap.x, bossWrap.y - 5, true);
              scene.spawnStarburst(bossWrap.x, bossWrap.y, 32);
              launchParabolicKO(bossWrap);
            });

            scheduleSafe(620, function () {
              bossHpWrap.setVisible(false);
              if (Audio) {
                Audio.playChestOpen();
                Audio.playFanfare();
                Audio.speakByKey('spooky_treasure');
              }
              if (scene.textures.exists('spooky_night_sheet')) {
                var chest = scene.add.sprite(480, 310, 'spooky_night_sheet', 15).setDisplaySize(176, 176).setDepth(78);
                var cBsX = chest.scaleX; var cBsY = chest.scaleY;
                chest.setScale(cBsX * 0.25, cBsY * 0.25);
                scene.foregroundFxContainer.add(chest);
                scene.tweens.add({
                  targets: chest, scaleX: cBsX * 1.12, scaleY: cBsY * 1.12,
                  duration: 360, ease: 'Back.easeOut'
                });
              }
              showRoomBanner('STAGE CLEAR!!', '황금 보물상자 팡! STAGE ' + (stage + 1) + ' 출발!', 0xfef08a);
              scene.spawnConfettiShower();
              scheduleSafe(2100, function () {
                if (cleanedUp || !appState || appState.mode !== 'spooky_skeleton_crypt') return;
                stage += 1;
                startStage();
              });
            });
          }

          function advanceToRoom(roomNum) {
            if (cleanedUp || stageCleared) return;
            currentRoom = roomNum;
            railAdvancing = true;
            bossActive = false;
            bossObj = null;
            if (spawnTimer) { spawnTimer.remove(false); spawnTimer = null; }
            if (thunderTimer) { thunderTimer.remove(false); thunderTimer = null; }
            clearActiveEnemies();

            var theme = ROOM_THEMES[roomNum] || ROOM_THEMES[1];
            roomTarget = roomNum === 1 ? (4 + Math.min(2, stage - 1)) : (5 + Math.min(2, stage - 1));
            roomKills = 0;
            topHudWrap.setVisible(roomNum < 3);
            bossHpWrap.setVisible(false);
            updateTopHud();

            roomOverlay.setFillStyle(theme.overlayColor, theme.overlayAlpha);
            if (scene.bgImage && scene.bgImage.active) {
              scene.tweens.killTweensOf(scene.bgImage);
              scene.bgImage.setTint(theme.tint);
              scene.bgImage.setPosition(480, 270).setScale(bgBaseScaleX * theme.zoomStart, bgBaseScaleY * theme.zoomStart);
              // 1st-person walking rail zoom + left/right footstep bob!
              scene.tweens.add({
                targets: scene.bgImage,
                scaleX: bgBaseScaleX * theme.zoomPeak,
                scaleY: bgBaseScaleY * theme.zoomPeak,
                duration: 860, ease: 'Sine.easeInOut',
                onComplete: function () {
                  if (cleanedUp || !scene.bgImage || !scene.bgImage.active) return;
                  scene.tweens.add({
                    targets: scene.bgImage,
                    scaleX: bgBaseScaleX * theme.zoomRest,
                    scaleY: bgBaseScaleY * theme.zoomRest,
                    x: 480, y: 270,
                    duration: 380, ease: 'Cubic.easeOut'
                  });
                }
              });
              scene.tweens.add({
                targets: scene.bgImage,
                y: { from: 262, to: 280 },
                x: { from: 468, to: 492 },
                duration: 215, yoyo: true, repeat: 4, ease: 'Sine.easeInOut'
              });
            }

            if (Audio) Audio.playHeavyStomp();
            scheduleSafe(320, function () { if (Audio && railAdvancing) Audio.playHeavyStomp(); });
            scheduleSafe(640, function () { if (Audio && railAdvancing) Audio.playHeavyStomp(); });
            showRoomBanner(theme.title, theme.sub, roomNum === 3 ? 0xef4444 : 0x38bdf8);

            scheduleSafe(1240, function () {
              if (cleanedUp || stageCleared) return;
              railAdvancing = false;
              if (roomNum === 3) {
                startSkeletonKingBoss();
              } else {
                // Spawn immediate opening pair so action begins instantly!
                spawnRoomEnemy();
                scheduleSafe(380, spawnRoomEnemy);
                var rProf = getCryptStageProfile(stage);
                spawnTimer = addTrackedEvent({
                  delay: rProf.spawnMs,
                  loop: true,
                  callback: spawnRoomEnemy
                });
                // Eye-safe: removed periodic full-screen thunder strobe overlay in Room 2!
              }
            });
          }

          function handleShoot(pointer) {
            if (cleanedUp || stageCleared) return;
            var px = pointer.x;
            var py = pointer.y;
            crosshairWrap.setPosition(px, py);

            // Unlimited rapid-fire: shoot immediately wherever toddler taps!
            if (Audio) Audio.playArcadeShot();
            scene.cameras.main.shake(72, 0.0045);
            scene.tweens.killTweensOf(crosshairWrap);
            crosshairWrap.setScale(1.38).setAngle(Phaser.Math.Between(-10, 10));
            scene.tweens.add({ targets: crosshairWrap, scale: 1.0, angle: 0, duration: 110, ease: 'Cubic.easeOut' });
            showMuzzleSpark(px, py, false);

            // Hit Priority 1: Boss Weak-Point Cancel Circle (2x CRITICAL!)
            if (bossActive && bossObj) {
              var wp = bossObj.getWeakWorldPos();
              if (wp && Phaser.Math.Distance.Between(px, py, wp.x, wp.y) <= wp.radius) {
                flashHitMarker(0xfef08a, 24);
                bossObj.applyHit(true, px, py);
                return;
              }
              if (Phaser.Math.Distance.Between(px, py, bossObj.wrap.x, bossObj.wrap.y) <= 148 * Math.max(0.85, bossObj.wrap.scaleX)) {
                flashHitMarker(0xef4444, 18);
                bossObj.applyHit(false, px, py);
                return;
              }
            }

            // Hit Priority 2: Regular enemies (front-to-back depth order!)
            var aliveSorted = activeEnemies.filter(function (e) { return e.alive && e.wrap && e.wrap.active; })
              .sort(function (a, b) { return b.wrap.depth - a.wrap.depth; });
            var hProf = getCryptStageProfile(stage);
            for (var i = 0; i < aliveSorted.length; i++) {
              var en = aliveSorted[i];
              var rad = Math.round(hProf.baseSize * 0.5) * en.wrap.scaleX + hProf.hitPad;
              if (Phaser.Math.Distance.Between(px, py, en.wrap.x, en.wrap.y) <= rad) {
                flashHitMarker(0xef4444, 18);
                hitEnemy(en);
                break;
              }
            }
          }

          var onPtrDown = function (p) { handleShoot(p); };
          var onPtrMove = function (p) {
            if (cleanedUp || !crosshairWrap.active) return;
            crosshairWrap.setPosition(p.x, p.y);
          };
          activePtrHandlers = { down: onPtrDown, move: onPtrMove };
          scene.input.on('pointerdown', onPtrDown);
          scene.input.on('pointermove', onPtrMove);

          if (Audio) Audio.speakBilingual('Fire!', '해골 지하실 탐험! 빨간 원을 탕탕 쏴봐!');
          advanceToRoom(1);

          scene.spookyCleanup = function () {
            cleanedUp = true;
            clearPtrHandlers();
            clearTrackedTimers();
            if (spawnTimer) { spawnTimer.remove(false); spawnTimer = null; }
            if (thunderTimer) { thunderTimer.remove(false); thunderTimer = null; }
            clearActiveEnemies();
            bossActive = false;
            bossObj = null;
            restoreBgImage();
            scene.activeSpookyTick = null;
          };
        }

        startStage();
      },

      // =========================================================================
      // MODE 23: DOKKAEBI IMPOSTOR MIRROR (`dokkaebi_impostor_mirror`)
      // Drag or tap the Magic Mirror to reveal horned Dokkaebi disguises!
      // =========================================================================
      buildDokkaebiImpostorMirrorMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();
        var cleanedUp = false;
        var trackedTimers = [];
        var activePtrHandlers = null;

        if (scene.lupaContainer) scene.lupaContainer.setVisible(false);
        if (scene.mossiContainer) scene.mossiContainer.setVisible(false);
        if (scene.vroomyContainer) scene.vroomyContainer.setVisible(false);

        function later(ms, fn) {
          var t = scene.time.delayedCall(ms, function () {
            if (!cleanedUp) fn();
          });
          trackedTimers.push(t);
          return t;
        }
        function clearTimers() {
          trackedTimers.forEach(function (t) { try { t.remove(false); } catch (e) {} });
          trackedTimers = [];
        }
        function clearPtr() {
          if (activePtrHandlers) {
            scene.input.off('pointerdown', activePtrHandlers.down);
            scene.input.off('pointermove', activePtrHandlers.move);
            scene.input.off('pointerup', activePtrHandlers.up);
            scene.input.off('pointercancel', activePtrHandlers.up);
            activePtrHandlers = null;
          }
        }

        var level = 1;
        var bossPhase = 0; // Lv.4 King disguises 3 times in a row
        var roundLocked = false;
        var mirrorDragging = false;
        var mirrorHome = { x: 480, y: 456 };
        var slotEntities = [];
        var mirrorWrap = null;
        var hudTxt = null;
        var subTxt = null;

        function killTweensInContainer(container) {
          if (!container) return;
          scene.tweens.killTweensOf(container);
          if (container.list && container.list.length) {
            for (var ki = 0; ki < container.list.length; ki++) {
              killTweensInContainer(container.list[ki]);
            }
          }
        }
        scene.spookyCleanup = function () {
          cleanedUp = true;
          clearPtr();
          clearTimers();
          killTweensInContainer(scene.modeContainer);
          killTweensInContainer(scene.foregroundFxContainer);
          if (typeof window !== 'undefined' && window.speechSynthesis) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
          }
          if (scene.lupaContainer) scene.lupaContainer.setVisible(true);
          if (scene.mossiContainer) scene.mossiContainer.setVisible(true);
          scene.activeSpookyTick = null;
        };

        var FRIEND_DEFS = [
          { id: 'lupa', tex: 'lupa_clean', frame: null, fakeFrame: 3, nameKo: '루파' },
          { id: 'mossi', tex: 'mossi_clean', frame: null, fakeFrame: 4, nameKo: '모시' },
          { id: 'vroomy', tex: 'cars_sheet', frame: 0, fakeFrame: 5, nameKo: '부릉이' }
        ];

        function spawnSmokeBurst(x, y, sz) {
          if (!scene.textures.exists('dokkaebi_more_sheet')) return;
          var puff = scene.add.sprite(x, y, 'dokkaebi_more_sheet', 2).setDisplaySize(sz || 128, sz || 128).setDepth(58);
          scene.foregroundFxContainer.add(puff);
          scene.tweens.add({
            targets: puff,
            scale: 1.55,
            alpha: 0,
            duration: 520,
            ease: 'Quad.easeOut',
            onComplete: function () { puff.destroy(); }
          });
        }

        function celebrateTreasure(onDone) {
          if (Audio) Audio.playFanfare();
          if (scene.spawnConfettiShower) scene.spawnConfettiShower();
          if (scene.textures.exists('dokkaebi_more_sheet')) {
            var pouch = scene.add.sprite(480, 270, 'dokkaebi_more_sheet', 14).setDisplaySize(164, 164).setDepth(64);
            scene.foregroundFxContainer.add(pouch);
            scene.tweens.add({
              targets: pouch,
              scale: { from: 0.4, to: 1.15 },
              duration: 420,
              ease: 'Back.easeOut'
            });
            later(1600, function () {
              pouch.destroy();
              if (onDone) onDone();
            });
          } else {
            later(1200, function () { if (onDone) onDone(); });
          }
        }

        function setupRound() {
          clearPtr();
          clearTimers();
          scene.modeContainer.removeAll(true);
          scene.foregroundFxContainer.removeAll(true);
          slotEntities = [];
          roundLocked = false;
          mirrorDragging = false;

          var isBoss = level >= 4;
          var slotCount = level === 1 ? 2 : (level === 2 ? 3 : 4);
          var fakeCount = level === 3 ? 2 : 1;
          var xs = slotCount === 2 ? [320, 640] : (slotCount === 3 ? [240, 480, 720] : [180, 380, 580, 780]);
          var caughtCount = 0;

          var hudBox = drawRoundedCard(scene, 390, 40, 520, 46, 18, 0x1e1b4b, 0.90, 0xa855f7, 3);
          hudTxt = scene.add.text(390, 40, isBoss
            ? ('Lv.4 대왕 도깨비 변신 (' + (bossPhase + 1) + '/3) · 거울로 쓱!')
            : ('Lv.' + level + ' 요술거울 가짜 찾기 (0/' + fakeCount + ')'), {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#fef08a'
          }).setOrigin(0.5);
          subTxt = scene.add.text(480, 96, isBoss
            ? '대왕 도깨비가 친구로 숨었어요! 요술거울로 비춰보세요!'
            : '요술거울을 끌거나 친구를 톡 눌러 뿔 달린 가짜를 찾아요!', {
            fontFamily: FONT_STACK, fontSize: '15px', fontStyle: 'bold', color: '#e9d5ff',
            backgroundColor: 'rgba(15,23,42,0.72)', padding: { x: 14, y: 5 }
          }).setOrigin(0.5);
          scene.modeContainer.add([hudBox, hudTxt, subTxt]);

          var indices = [];
          for (var ii = 0; ii < slotCount; ii++) indices.push(ii);
          for (var sh = indices.length - 1; sh > 0; sh--) {
            var rj = Math.floor(Math.random() * (sh + 1));
            var tmp = indices[sh];
            indices[sh] = indices[rj];
            indices[rj] = tmp;
          }
          var fakeSet = {};
          for (var fk = 0; fk < fakeCount; fk++) fakeSet[indices[fk]] = true;

          var hasMore = scene.textures.exists('dokkaebi_more_sheet');

          for (var s = 0; s < slotCount; s++) {
            (function (idx) {
              var def = FRIEND_DEFS[idx % FRIEND_DEFS.length];
              var sx = xs[idx];
              var sy = 264;
              var holder = scene.add.container(sx, sy);
              var pedestal = drawRoundedCard(scene, 0, 12, 148, 174, 24, 0x1e293b, 0.72, 0x6366f1, 3);
              var spr = def.frame !== null
                ? scene.add.sprite(0, 4, def.tex, def.frame).setDisplaySize(122, 122)
                : scene.add.image(0, 4, def.tex).setDisplaySize(122, 122);
              var badgeIcon = hasMore
                ? scene.add.sprite(0, -68, 'dokkaebi_more_sheet', 1).setDisplaySize(50, 50).setVisible(false)
                : scene.add.circle(0, -68, 16, 0x38bdf8, 0.9).setVisible(false);
              var hit = scene.add.rectangle(0, 10, 150, 178, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
              holder.add([pedestal, spr, badgeIcon, hit]);
              scene.modeContainer.add(holder);

              var ent = {
                idx: idx,
                x: sx,
                y: sy,
                def: def,
                isFake: Boolean(fakeSet[idx]),
                revealed: false,
                caught: false,
                holder: holder,
                spr: spr,
                badgeIcon: badgeIcon,
                pedestal: pedestal
              };
              slotEntities.push(ent);

              // Subtle alive bob
              scene.tweens.add({
                targets: spr,
                y: { from: 4, to: -3 },
                duration: 920 + idx * 110,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
              });

              hit.on('pointerdown', function (pointer, lx, ly, event) {
                if (event && event.stopPropagation) event.stopPropagation();
                if (roundLocked || ent.caught) return;
                // Tap-friendly 3yo fallback: glide mirror smoothly to tapped friend, scan, then auto-return home so impostor stays clickable!
                if (mirrorWrap) {
                  scene.tweens.killTweensOf(mirrorWrap);
                  scene.tweens.add({
                    targets: mirrorWrap,
                    x: ent.x,
                    y: ent.y + 4,
                    duration: 180,
                    ease: 'Cubic.easeOut'
                  });
                  later(280, function () {
                    if (!mirrorDragging && mirrorWrap && mirrorWrap.active) {
                      scene.tweens.killTweensOf(mirrorWrap);
                      scene.tweens.add({
                        targets: mirrorWrap,
                        x: mirrorHome.x,
                        y: mirrorHome.y,
                        duration: 280,
                        ease: 'Back.easeOut'
                      });
                    }
                  });
                }
                if (!ent.revealed) {
                  scanEntity(ent);
                } else if (ent.isFake) {
                  catchImpostor(ent);
                } else {
                  bounceRealFriend(ent);
                }
              });
            })(s);
          }

          // Lv.3 smoke shuffle flourish
          if (level === 3 || isBoss) {
            for (var sm = 0; sm < slotEntities.length; sm++) {
              spawnSmokeBurst(slotEntities[sm].x, slotEntities[sm].y, 120);
            }
            if (Audio) Audio.playMagicMirrorScan();
          }

          function bounceRealFriend(ent) {
            if (Audio) Audio.playGiggle();
            scene.playSquashStretch(ent.spr, 122, 122);
            scene.spawnStarburst(ent.x, ent.y - 24, 6);
            showBilingualToast('REAL FRIEND!', '난 진짜 ' + ent.def.nameKo + ' 친구야~');
            if (Audio) Audio.speakBilingual('', '난 진짜 ' + ent.def.nameKo + '야! 다른 친구를 비춰볼까?');
          }

          function scanEntity(ent) {
            if (ent.caught || ent.revealed) return;
            if (Audio && Audio.playMagicMirrorScan) Audio.playMagicMirrorScan();
            scene.spawnShockwaveRing(ent.x, ent.y, ent.isFake ? 0x38bdf8 : 0xfef08a);

            if (ent.isFake) {
              ent.revealed = true;
              if (hasMore) {
                ent.spr.setTexture('dokkaebi_more_sheet', ent.def.fakeFrame).setDisplaySize(124, 124);
              }
              ent.badgeIcon.setVisible(true);
              scene.playSquashStretch(ent.spr, 124, 124);
              if (Audio) {
                Audio.playGiggle();
                Audio.speakBilingual('Caught!', '앗! 파란 뿔 들켰다! 가짜를 톡 눌러봐!');
              }
              showBilingualToast('IMPOSTOR REVEALED!', '앗! 파란 뿔이 삐죽! 가짜 도깨비를 톡 눌러요!');
            } else {
              bounceRealFriend(ent);
            }
          }

          function catchImpostor(ent) {
            if (ent.caught || !ent.isFake) return;
            ent.caught = true;
            caughtCount += 1;
            ent.badgeIcon.setVisible(false);
            spawnSmokeBurst(ent.x, ent.y, 152);
            var revealTex = isBoss ? 'dokkaebi_king_clean' : 'dokkaebi_shy_clean';
            if (scene.textures.exists(revealTex)) {
              ent.spr.setTexture(revealTex).setDisplaySize(126, 126);
            }
            scene.playSquashStretch(ent.spr, 126, 126);
            if (Audio) {
              Audio.playDokkaebiClubBeat();
              Audio.playGiggle();
            }
            scene.spawnStarburst(ent.x, ent.y - 16, 10);
            if (Types) {
              dispatchAction({ type: Types.ACTIONS.OPEN_GIFT_STICKER, stickerId: 'sticker_magic_mirror' }, { silent: true });
            }
            if (hudTxt && hudTxt.active) {
              hudTxt.setText(isBoss
                ? ('Lv.4 대왕 도깨비 잡았다! (' + (bossPhase + 1) + '/3)')
                : ('Lv.' + level + ' 요술거울 가짜 찾기 (' + caughtCount + '/' + fakeCount + ')'));
            }
            showBilingualToast('BUSTED! DOKKAEBI!', '에헤헤 들켰다! 도깨비가 뿅 나타났어요!');

            if (caughtCount >= fakeCount) {
              roundLocked = true;
              if (isBoss) {
                bossPhase += 1;
                if (bossPhase >= 3) {
                  bossPhase = 0;
                  level = 1;
                  if (Audio) Audio.cheerPlayerWithReason('우와! 요술거울로 대왕 도깨비를 모두 찾아냈어요!');
                  later(650, function () { celebrateTreasure(setupRound); });
                } else {
                  if (Audio) Audio.playFanfare();
                  later(1100, setupRound);
                }
              } else {
                level += 1;
                if (Audio) Audio.playFanfare();
                later(1250, setupRound);
              }
            }
          }

          // Giant Interactive Magic Mirror (foregroundFxContainer so friends never cover it!)
          mirrorWrap = scene.add.container(mirrorHome.x, mirrorHome.y);
          var mirrorGlow = drawRoundedCard(scene, 0, 0, 114, 114, 34, 0x38bdf8, 0.24, 0xfef08a, 4);
          var mirrorSpr = hasMore
            ? scene.add.sprite(0, 0, 'dokkaebi_more_sheet', 0).setDisplaySize(102, 102)
            : scene.add.circle(0, 0, 42, 0x38bdf8, 0.9);
          var mirrorLbl = scene.add.text(0, 56, '요술거울', {
            fontFamily: FONT_STACK, fontSize: '13px', fontStyle: 'bold', color: '#fef08a',
            backgroundColor: 'rgba(15,23,42,0.82)', padding: { x: 8, y: 2 }
          }).setOrigin(0.5);
          var mirrorHit = scene.add.rectangle(0, 0, 124, 124, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          mirrorWrap.add([mirrorGlow, mirrorSpr, mirrorLbl, mirrorHit]);
          scene.foregroundFxContainer.add(mirrorWrap);

          mirrorHit.on('pointerdown', function (pointer, lx, ly, event) {
            if (event && event.stopPropagation) event.stopPropagation();
            if (roundLocked) return;
            mirrorDragging = true;
            scene.tweens.killTweensOf(mirrorWrap);
            if (Audio && Audio.playMagicMirrorScan) Audio.playMagicMirrorScan();
          });

          var onDown = function () {};
          var onMove = function (pointer) {
            if (!mirrorDragging || roundLocked || !mirrorWrap) return;
            mirrorWrap.setPosition(
              Phaser.Math.Clamp(pointer.x, 64, 896),
              Phaser.Math.Clamp(pointer.y, 92, 488)
            );
            for (var si = 0; si < slotEntities.length; si++) {
              var ent = slotEntities[si];
              if (!ent.caught && !ent.revealed && Phaser.Math.Distance.Between(mirrorWrap.x, mirrorWrap.y, ent.x, ent.y) <= 92) {
                scanEntity(ent);
              }
            }
          };
          var onUp = function () {
            if (!mirrorDragging) return;
            mirrorDragging = false;
            if (!mirrorWrap || !mirrorWrap.active) return;
            scene.tweens.killTweensOf(mirrorWrap);
            scene.tweens.add({
              targets: mirrorWrap,
              x: mirrorHome.x,
              y: mirrorHome.y,
              duration: 280,
              ease: 'Back.easeOut'
            });
          };
          activePtrHandlers = { down: onDown, move: onMove, up: onUp };
          scene.input.on('pointerdown', onDown);
          scene.input.on('pointermove', onMove);
          scene.input.on('pointerup', onUp);
          scene.input.on('pointercancel', onUp);

          if (Audio) {
            Audio.speakBilingual('Magic Mirror!', isBoss ? '대왕 도깨비가 변신했어요! 거울로 찾아봐!' : '요술거울로 친구들을 쓱 비춰 가짜를 찾아봐!');
          }
        }

        setupRound();
      },

      // =========================================================================
      // MODE 24: DOKKAEBI FLAME ESCAPE (`dokkaebi_flame_escape`) — True Wall-Edge Square Maze!
      // Strict 1:1 square rooms, continuous connected corridors, thick beveled maze walls,
      // glowing breadcrumb trail, tap/drag steering, dead-end ghost/flame traps & Hanok gate!
      // =========================================================================
      buildDokkaebiFlameEscapeMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();
        var cleanedUp = false;
        var trackedTimers = [];
        var activePtrHandlers = null;

        if (scene.lupaContainer) scene.lupaContainer.setVisible(false);
        if (scene.mossiContainer) scene.mossiContainer.setVisible(false);
        if (scene.vroomyContainer) scene.vroomyContainer.setVisible(false);

        function later(ms, fn) {
          var t = scene.time.delayedCall(ms, function () {
            if (!cleanedUp) fn();
          });
          trackedTimers.push(t);
          return t;
        }
        function clearTimers() {
          trackedTimers.forEach(function (t) { try { t.remove(false); } catch (e) {} });
          trackedTimers = [];
        }
        function clearPtr() {
          if (activePtrHandlers) {
            scene.input.off('pointermove', activePtrHandlers.move);
            scene.input.off('pointerup', activePtrHandlers.up);
            scene.input.off('pointercancel', activePtrHandlers.up);
            activePtrHandlers = null;
          }
        }
        function killTweensInContainer(container) {
          if (!container) return;
          scene.tweens.killTweensOf(container);
          if (container.list && container.list.length) {
            for (var ki = 0; ki < container.list.length; ki++) {
              killTweensInContainer(container.list[ki]);
            }
          }
        }
        scene.spookyCleanup = function () {
          cleanedUp = true;
          clearPtr();
          clearTimers();
          killTweensInContainer(scene.modeContainer);
          killTweensInContainer(scene.foregroundFxContainer);
          if (typeof window !== 'undefined' && window.speechSynthesis) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
          }
          if (scene.lupaContainer) scene.lupaContainer.setVisible(true);
          if (scene.mossiContainer) scene.mossiContainer.setVisible(true);
          scene.activeSpookyTick = null;
        };

        // True wall-edge ASCII mazes: odd indices (2*c+1, 2*r+1) are 1:1 square rooms;
        // even indices between two rooms are either open (' ') or real maze walls ('|', '-').
        var MAZES = {
          1: [
            '+-+-+-+-+',
            '|G .|. E|',
            '+ +-+ +-+',
            '|. . .|T|',
            '+-+ + + +',
            '|S .|. .|',
            '+-+-+-+-+'
          ],
          2: [
            '+-+-+-+-+-+',
            '|. . .|. E|',
            '+ +-+ + +-+',
            '|.|T|. .|G|',
            '+ + +-+ + +',
            '|S . .|. .|',
            '+-+-+-+-+-+'
          ],
          3: [
            '+-+-+-+-+-+-+',
            '|B .|. . . E|',
            '+-+ + +-+-+-+',
            '|. .|.|T .|G|',
            '+ +-+ +-+ + +',
            '|.|. . . . .|',
            '+ + +-+-+-+ +',
            '|S .|. . . .|',
            '+-+-+-+-+-+-+'
          ],
          4: [
            '+-+-+-+-+-+-+-+',
            '|B . .|. .|. E|',
            '+-+ +-+ + + +-+',
            '|. .|T .|. .|G|',
            '+ +-+-+ +-+-+ +',
            '|.|. . .|. . .|',
            '+ + +-+ + +-+ +',
            '|S .|G . .|T .|',
            '+-+-+-+-+-+-+-+'
          ]
        };

        function parseWallMaze(asciiRows) {
          var rows = Math.floor((asciiRows.length - 1) / 2);
          var cols = Math.floor((asciiRows[0].length - 1) / 2);
          var cells = [];
          var start = { x: 0, y: rows - 1 };
          var end = { x: cols - 1, y: 0 };
          for (var r = 0; r < rows; r++) {
            var rowArr = [];
            var ar = r * 2 + 1;
            for (var c = 0; c < cols; c++) {
              var ac = c * 2 + 1;
              var ch = asciiRows[ar][ac];
              if (ch === 'S') start = { x: c, y: r };
              if (ch === 'E') end = { x: c, y: r };
              rowArr.push({
                x: c,
                y: r,
                ch: ch,
                openN: asciiRows[ar - 1][ac] === ' ',
                openS: asciiRows[ar + 1][ac] === ' ',
                openW: asciiRows[ar][ac - 1] === ' ',
                openE: asciiRows[ar][ac + 1] === ' '
              });
            }
            cells.push(rowArr);
          }
          return { rows: rows, cols: cols, cells: cells, start: start, end: end };
        }

        function canStep(maze, x1, y1, x2, y2) {
          var dx = x2 - x1;
          var dy = y2 - y1;
          if (Math.abs(dx) + Math.abs(dy) !== 1) return false;
          if (x2 < 0 || x2 >= maze.cols || y2 < 0 || y2 >= maze.rows) return false;
          var cell = maze.cells[y1][x1];
          if (dx === 1) return cell.openE;
          if (dx === -1) return cell.openW;
          if (dy === 1) return cell.openS;
          if (dy === -1) return cell.openN;
          return false;
        }

        function computeNextHintStep(maze, curX, curY, endX, endY) {
          var queue = [{ x: curX, y: curY, first: null }];
          var visited = {};
          visited[curX + ',' + curY] = true;
          var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
          while (queue.length > 0) {
            var cur = queue.shift();
            if (cur.x === endX && cur.y === endY) return cur.first;
            for (var i = 0; i < dirs.length; i++) {
              var nx = cur.x + dirs[i][0];
              var ny = cur.y + dirs[i][1];
              var key = nx + ',' + ny;
              if (!visited[key] && canStep(maze, cur.x, cur.y, nx, ny)) {
                var nch = maze.cells[ny][nx].ch;
                if (nch !== 'T' && nch !== 'G') {
                  visited[key] = true;
                  queue.push({ x: nx, y: ny, first: cur.first || { x: nx, y: ny } });
                }
              }
            }
          }
          return null;
        }

        var variantFrameMap = {
          red_sport: 0,
          fire_truck: 1,
          police_car: 2,
          dump_truck: 3,
          rainbow_racer: 4
        };

        var level = 1;

        function startMazeLevel() {
          clearPtr();
          clearTimers();
          scene.modeContainer.removeAll(true);
          scene.foregroundFxContainer.removeAll(true);

          var maze = parseWallMaze(MAZES[level] || MAZES[1]);
          var rows = maze.rows;
          var cols = maze.cols;
          // Strict 1:1 square cells inside balanced play area (x: 120..840, y: 92..504)!
          var cellSize = Math.min(Math.floor(700 / cols), Math.floor(392 / rows), 114);
          var boardW = cellSize * cols;
          var boardH = cellSize * rows;
          var originX = Math.floor((960 - boardW) / 2);
          var originY = 92 + Math.floor((412 - boardH) / 2);
          var hasMore = scene.textures.exists('dokkaebi_more_sheet');

          var startPos = { x: maze.start.x, y: maze.start.y };
          var endPos = { x: maze.end.x, y: maze.end.y };
          var bonusCollected = {};
          var trapNodes = {};
          var bonusNodes = {};
          var highlightNodes = {};

          function cellCenter(cx, cy) {
            return {
              x: originX + cx * cellSize + cellSize / 2,
              y: originY + cy * cellSize + cellSize / 2
            };
          }

          var hudBox = drawRoundedCard(scene, 390, 40, 520, 46, 18, 0x0f172a, 0.90, 0x38bdf8, 3);
          var hudTxt = scene.add.text(390, 40, 'Lv.' + level + ' 달빛 미로 탈출 (' + cols + '×' + rows + ')', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#bae6fd'
          }).setOrigin(0.5);
          scene.modeContainer.add([hudBox, hudTxt]);

          // 1. Unified Moonlit Maze Courtyard Base (continuous stone corridor floor!)
          var outerFrame = drawRoundedCard(scene, originX + boardW / 2, originY + boardH / 2, boardW + 24, boardH + 24, 20, 0x091024, 0.94, 0x38bdf8, 3);
          var floorGfx = scene.add.graphics();
          floorGfx.fillStyle(0x1e2c4d, 1);
          floorGfx.fillRoundedRect(originX, originY, boardW, boardH, 10);

          // Subtle balanced square paving stones & seamless corridor connectors
          var inset = 7;
          for (var fr = 0; fr < rows; fr++) {
            for (var fc = 0; fc < cols; fc++) {
              var fCell = maze.cells[fr][fc];
              var fx = originX + fc * cellSize;
              var fy = originY + fr * cellSize;
              var isStart = (fc === startPos.x && fr === startPos.y);
              var isEnd = (fc === endPos.x && fr === endPos.y);
              floorGfx.fillStyle(isEnd ? 0x3b2f1e : (isStart ? 0x1e3a5f : 0x26385e), 1);
              floorGfx.fillRoundedRect(fx + inset, fy + inset, cellSize - inset * 2, cellSize - inset * 2, 10);
              // Bridge open doorway floors so corridors look 100% continuous!
              floorGfx.fillStyle(0x26385e, 1);
              if (fCell.openE) {
                floorGfx.fillRect(fx + cellSize - inset - 4, fy + inset + 6, (inset + 4) * 2, cellSize - (inset + 6) * 2);
              }
              if (fCell.openS) {
                floorGfx.fillRect(fx + inset + 6, fy + cellSize - inset - 4, cellSize - (inset + 6) * 2, (inset + 4) * 2);
              }
            }
          }
          scene.modeContainer.add([outerFrame, floorGfx]);

          // 2. Glowing Visited Breadcrumb Trail Layer
          var trailGfx = scene.add.graphics();
          scene.modeContainer.add(trailGfx);
          var trailSegments = [];
          function redrawTrail() {
            trailGfx.clear();
            if (trailSegments.length === 0) return;
            trailGfx.lineStyle(12, 0x38bdf8, 0.28);
            for (var ti = 0; ti < trailSegments.length; ti++) {
              var seg = trailSegments[ti];
              trailGfx.lineBetween(seg.x1, seg.y1, seg.x2, seg.y2);
            }
            trailGfx.lineStyle(5, 0xfef08a, 0.85);
            for (var tj = 0; tj < trailSegments.length; tj++) {
              var seg2 = trailSegments[tj];
              trailGfx.lineBetween(seg2.x1, seg2.y1, seg2.x2, seg2.y2);
            }
          }

          // 3. Thick Beveled 3D Real Maze Walls (outer boundary + every blocked interior edge!)
          var wallGfx = scene.add.graphics();
          var wallThick = cellSize >= 108 ? 13 : 11;
          var halfW = wallThick / 2;
          function drawWallSegment(x1, y1, x2, y2) {
            var minX = Math.min(x1, x2) - halfW;
            var minY = Math.min(y1, y2) - halfW;
            var w = Math.abs(x2 - x1) + wallThick;
            var h = Math.abs(y2 - y1) + wallThick;
            // Deep drop shadow
            wallGfx.fillStyle(0x050914, 0.72);
            wallGfx.fillRoundedRect(minX + 2, minY + 3, w, h, halfW);
            // Raised moonlit jade-slate wall body
            wallGfx.fillStyle(0x0f253f, 1);
            wallGfx.fillRoundedRect(minX, minY, w, h, halfW);
            // Crisp glowing moonlit top bevel
            wallGfx.lineStyle(2, 0x67e8f9, 0.72);
            wallGfx.strokeRoundedRect(minX + 1, minY + 1, w - 2, h - 2, Math.max(2, halfW - 1));
          }

          // Draw horizontal & vertical walls cleanly
          for (var wr = 0; wr < rows; wr++) {
            for (var wc = 0; wc < cols; wc++) {
              var wCell = maze.cells[wr][wc];
              var wx = originX + wc * cellSize;
              var wy = originY + wr * cellSize;
              if (!wCell.openN) drawWallSegment(wx, wy, wx + cellSize, wy);
              if (!wCell.openW) drawWallSegment(wx, wy, wx, wy + cellSize);
              if (wr === rows - 1 && !wCell.openS) drawWallSegment(wx, wy + cellSize, wx + cellSize, wy + cellSize);
              if (wc === cols - 1 && !wCell.openE) drawWallSegment(wx + cellSize, wy, wx + cellSize, wy + cellSize);
            }
          }
          // Glowing corner pillar rivets at every grid vertex for crisp architectural polish!
          for (var vr = 0; vr <= rows; vr++) {
            for (var vc = 0; vc <= cols; vc++) {
              var vx = originX + vc * cellSize;
              var vy = originY + vr * cellSize;
              wallGfx.fillStyle(0x38bdf8, 0.85);
              wallGfx.fillCircle(vx, vy, 3.2);
            }
          }
          scene.modeContainer.add(wallGfx);

          // 4. Interactive Room Cells, Stepping Guides, Traps, Bonuses & Hanok Village Gate
          for (var r = 0; r < rows; r++) {
            for (var c = 0; c < cols; c++) {
              var cell = maze.cells[r][c];
              var pos = cellCenter(c, r);
              var key = c + ',' + r;

              var hl = scene.add.circle(pos.x, pos.y, Math.round(cellSize * 0.24), 0x38bdf8, 0.24)
                .setStrokeStyle(3.5, 0x7dd3fc, 0.95)
                .setVisible(false);
              scene.modeContainer.add(hl);
              highlightNodes[key] = hl;

              if (cell.ch === 'E') {
                var gateSz = Math.round(cellSize * 0.78);
                var gateSpr = hasMore
                  ? scene.add.sprite(pos.x, pos.y - 2, 'dokkaebi_more_sheet', 7).setDisplaySize(gateSz, gateSz)
                  : scene.add.rectangle(pos.x, pos.y, gateSz * 0.8, gateSz * 0.8, 0xfbbf24, 0.9);
                scene.modeContainer.add(gateSpr);
                scene.tweens.add({ targets: gateSpr, scaleX: gateSpr.scaleX * 1.06, scaleY: gateSpr.scaleY * 1.06, duration: 760, yoyo: true, repeat: -1 });
              } else if (cell.ch === 'T' || cell.ch === 'G') {
                var trapSz = Math.round(cellSize * 0.54);
                var trapSpr = cell.ch === 'T'
                  ? (hasMore ? scene.add.sprite(pos.x, pos.y, 'dokkaebi_more_sheet', 6).setDisplaySize(trapSz, trapSz).setAlpha(0.82) : scene.add.circle(pos.x, pos.y, 20, 0xef4444, 0.85))
                  : scene.add.sprite(pos.x, pos.y, 'boo_ghost_creep_clean').setDisplaySize(trapSz, trapSz).setAlpha(0.72);
                scene.modeContainer.add(trapSpr);
                trapNodes[key] = trapSpr;
              } else if (cell.ch === 'B') {
                var pouchSz = Math.round(cellSize * 0.58);
                var pouchSpr = hasMore
                  ? scene.add.sprite(pos.x, pos.y, 'dokkaebi_more_sheet', 14).setDisplaySize(pouchSz, pouchSz)
                  : scene.add.circle(pos.x, pos.y, 22, 0xfbbf24, 0.9);
                scene.modeContainer.add(pouchSpr);
                scene.tweens.add({ targets: pouchSpr, y: pos.y - 6, duration: 640, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
                bonusNodes[key] = pouchSpr;
              }

              (function (tc, tr, tPos) {
                var hit = scene.add.rectangle(tPos.x, tPos.y, cellSize, cellSize, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
                scene.modeContainer.add(hit);
                hit.on('pointerdown', function (p, lx, ly, ev) {
                  if (ev && ev.stopPropagation) ev.stopPropagation();
                  isDraggingPath = true;
                  handleCellTap(tc, tr);
                });
              })(c, r, pos);
            }
          }

          var curPos = { x: startPos.x, y: startPos.y };
          var moving = false;
          var levelCleared = false;
          var isDraggingPath = false;
          var lastStepAt = scene.time.now;
          var pendingStepQueue = [];

          var sCenter = cellCenter(startPos.x, startPos.y);
          var carFrame = variantFrameMap[appState ? appState.selectedCarVariant : 'red_sport'] || 0;
          var carSz = Math.round(cellSize * 0.72);
          var runnerCar = scene.add.sprite(sCenter.x, sCenter.y, 'cars_sheet', carFrame).setDisplaySize(carSz, carSz).setDepth(36);
          scene.foregroundFxContainer.add(runnerCar);

          var guideFlame = scene.add.sprite(sCenter.x, sCenter.y - 26, 'dokkaebi_flame_clean').setDisplaySize(46, 46).setDepth(40).setVisible(false);
          scene.foregroundFxContainer.add(guideFlame);

          var patrolKing = null;
          if (level >= 4) {
            patrolKing = scene.add.sprite(56, 396, 'dokkaebi_king_clean').setDisplaySize(82, 82).setDepth(38);
            scene.foregroundFxContainer.add(patrolKing);
            scene.tweens.add({ targets: patrolKing, y: { from: 396, to: 168 }, duration: 2600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
          }

          var hintBtnWrap = scene.add.container(58, 482);
          var hintBtnBg = drawRoundedCard(scene, 0, 0, 74, 58, 18, 0x0f172a, 0.90, 0x38bdf8, 3);
          var hintBtnIcon = scene.add.sprite(0, -6, 'dokkaebi_flame_clean').setDisplaySize(34, 34);
          var hintBtnLbl = scene.add.text(0, 18, '힌트', { fontFamily: FONT_STACK, fontSize: '11px', fontStyle: 'bold', color: '#7dd3fc' }).setOrigin(0.5);
          var hintBtnHit = scene.add.rectangle(0, 0, 82, 66, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          hintBtnWrap.add([hintBtnBg, hintBtnIcon, hintBtnLbl, hintBtnHit]);
          scene.foregroundFxContainer.add(hintBtnWrap);

          function updateReachableHighlights() {
            var keys = Object.keys(highlightNodes);
            for (var i = 0; i < keys.length; i++) {
              highlightNodes[keys[i]].setVisible(false);
            }
            var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
            for (var d = 0; d < dirs.length; d++) {
              var nx = curPos.x + dirs[d][0];
              var ny = curPos.y + dirs[d][1];
              var nKey = nx + ',' + ny;
              if (highlightNodes[nKey] && canStep(maze, curPos.x, curPos.y, nx, ny)) {
                highlightNodes[nKey].setVisible(true);
              }
            }
          }

          function showBlueFlameHint() {
            if (cleanedUp || levelCleared) return;
            var nextStep = computeNextHintStep(maze, curPos.x, curPos.y, endPos.x, endPos.y);
            if (!nextStep) return;
            var np = cellCenter(nextStep.x, nextStep.y);
            var cp = cellCenter(curPos.x, curPos.y);
            guideFlame.setVisible(true).setAlpha(1).setPosition(cp.x, cp.y - 14);
            scene.tweens.killTweensOf(guideFlame);
            if (Audio && Audio.playSpiritBell) Audio.playSpiritBell();
            scene.tweens.add({
              targets: guideFlame,
              x: np.x,
              y: np.y - 10,
              duration: 500,
              ease: 'Cubic.easeOut',
              onComplete: function () {
                scene.tweens.add({ targets: guideFlame, alpha: 0.35, duration: 480, yoyo: true, repeat: 2 });
              }
            });
          }

          hintBtnHit.on('pointerdown', function (p, lx, ly, ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            showBlueFlameHint();
            showBilingualToast('FOLLOW FLAME!', '푸른 도깨비불이 다음 길로 슝!');
          });

          // Allow tapping an adjacent square OR any square along a straight open hallway!
          function handleCellTap(tx, ty) {
            if (cleanedUp || levelCleared) return;
            if (tx === curPos.x && ty === curPos.y) return;
            var dist = Math.abs(tx - curPos.x) + Math.abs(ty - curPos.y);
            if (dist === 1) {
              pendingStepQueue = [];
              tryMoveTo(tx, ty);
              return;
            }
            if ((tx === curPos.x || ty === curPos.y) && !moving) {
              var sx = tx === curPos.x ? 0 : (tx > curPos.x ? 1 : -1);
              var sy = ty === curPos.y ? 0 : (ty > curPos.y ? 1 : -1);
              var path = [];
              var px = curPos.x;
              var py = curPos.y;
              var clearLine = true;
              while (px !== tx || py !== ty) {
                var nx = px + sx;
                var ny = py + sy;
                if (!canStep(maze, px, py, nx, ny)) {
                  clearLine = false;
                  break;
                }
                path.push({ x: nx, y: ny });
                px = nx;
                py = ny;
              }
              if (clearLine && path.length > 0) {
                pendingStepQueue = path.slice(1);
                tryMoveTo(path[0].x, path[0].y);
                return;
              }
            }
            tryMoveTo(tx, ty);
          }

          function tryMoveTo(tx, ty) {
            if (cleanedUp || moving || levelCleared) return;
            if (tx === curPos.x && ty === curPos.y) return;
            var dist = Math.abs(tx - curPos.x) + Math.abs(ty - curPos.y);
            if (dist !== 1 || !canStep(maze, curPos.x, curPos.y, tx, ty)) {
              pendingStepQueue = [];
              if (Audio && Audio.playPop) Audio.playPop();
              var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
              for (var d = 0; d < dirs.length; d++) {
                var nx = curPos.x + dirs[d][0];
                var ny = curPos.y + dirs[d][1];
                var hl = highlightNodes[nx + ',' + ny];
                if (hl && canStep(maze, curPos.x, curPos.y, nx, ny)) {
                  scene.tweens.killTweensOf(hl);
                  hl.setAlpha(1);
                  scene.tweens.add({ targets: hl, alpha: { from: 1, to: 0.35 }, duration: 220, yoyo: true, repeat: 1 });
                }
              }
              showBilingualToast('FOLLOW THE PATH!', '벽이 막혀있어요! 열린 길로 가봐요!');
              return;
            }

            var prevX = curPos.x;
            var prevY = curPos.y;
            var prevCenter = cellCenter(prevX, prevY);
            var dest = cellCenter(tx, ty);
            var ch = maze.cells[ty][tx].ch;
            var tKey = tx + ',' + ty;
            moving = true;
            lastStepAt = scene.time.now;
            guideFlame.setVisible(false);
            if (tx !== prevX) runnerCar.setFlipX(tx > prevX);
            if (Audio && Audio.playTiptoeStep) Audio.playTiptoeStep();

            scene.tweens.add({
              targets: runnerCar,
              x: dest.x,
              y: dest.y,
              duration: 185,
              ease: 'Cubic.easeOut',
              onComplete: function () {
                if (ch === 'T' || ch === 'G') {
                  pendingStepQueue = [];
                  if (Audio) {
                    Audio.playThunderBoo();
                    Audio.playGiggle();
                  }
                  var tNode = trapNodes[tKey];
                  if (tNode) {
                    tNode.setAlpha(1);
                    scene.tweens.add({ targets: tNode, scaleX: tNode.scaleX * 1.32, scaleY: tNode.scaleY * 1.32, duration: 180, yoyo: true });
                  }
                  showBilingualToast('BOO! DEAD END!', '까꿍! 막다른 길이지롱~ 돌아서 가봐요!');
                  scene.tweens.add({
                    targets: runnerCar,
                    x: prevCenter.x,
                    y: prevCenter.y,
                    duration: 240,
                    ease: 'Back.easeOut',
                    onComplete: function () { moving = false; }
                  });
                  return;
                }

                trailSegments.push({ x1: prevCenter.x, y1: prevCenter.y, x2: dest.x, y2: dest.y });
                redrawTrail();
                curPos.x = tx;
                curPos.y = ty;
                moving = false;
                updateReachableHighlights();

                if (ch === 'B' && !bonusCollected[tKey]) {
                  bonusCollected[tKey] = true;
                  var bNode = bonusNodes[tKey];
                  if (bNode) {
                    scene.tweens.add({ targets: bNode, scale: 0, alpha: 0, duration: 260, onComplete: function () { bNode.destroy(); } });
                  }
                  if (Audio && Audio.playChestOpen) Audio.playChestOpen();
                  scene.spawnStarburst(dest.x, dest.y, 12);
                  if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'vroomy' }, { silent: true });
                  showBilingualToast('TREASURE BONUS!', '우와! 미로 속 황금 복주머니를 찾았어요!');
                }

                if (ch === 'E') {
                  pendingStepQueue = [];
                  levelCleared = true;
                  if (Audio) {
                    Audio.playFanfare();
                    Audio.playGiggle();
                    Audio.cheerPlayerWithReason(level >= 4 ? '우와! 달빛 미로 대탈출 성공! 금화가 쏟아져요!' : '우와! 한옥 달빛 대문에 도착했어요!');
                  }
                  if (patrolKing) {
                    scene.tweens.killTweensOf(patrolKing);
                    scene.tweens.add({ targets: patrolKing, angle: 180, y: 492, duration: 420, ease: 'Bounce.easeOut' });
                  }
                  if (hasMore) {
                    var pouch = scene.add.sprite(480, 260, 'dokkaebi_more_sheet', 14).setDisplaySize(156, 156).setDepth(64);
                    scene.foregroundFxContainer.add(pouch);
                  }
                  if (scene.spawnConfettiShower) scene.spawnConfettiShower();
                  if (Types) dispatchAction({ type: Types.ACTIONS.OPEN_GIFT_STICKER, stickerId: 'sticker_red_trick_flame' }, { silent: true });
                  level = level >= 4 ? 1 : (level + 1);
                  later(1650, startMazeLevel);
                  return;
                }

                if (pendingStepQueue.length > 0) {
                  var nextQ = pendingStepQueue.shift();
                  tryMoveTo(nextQ.x, nextQ.y);
                }
              }
            });
          }

          var onMove = function (pointer) {
            if (!isDraggingPath || !pointer.isDown || moving || levelCleared) return;
            var tc = Math.floor((pointer.x - originX) / cellSize);
            var tr = Math.floor((pointer.y - originY) / cellSize);
            if (tc >= 0 && tc < cols && tr >= 0 && tr < rows) {
              if (Math.abs(tc - curPos.x) + Math.abs(tr - curPos.y) === 1) {
                pendingStepQueue = [];
                tryMoveTo(tc, tr);
              }
            }
          };
          var onUp = function () { isDraggingPath = false; };
          activePtrHandlers = { move: onMove, up: onUp };
          scene.input.on('pointermove', onMove);
          scene.input.on('pointerup', onUp);
          scene.input.on('pointercancel', onUp);

          scene.activeSpookyTick = function (time) {
            if (cleanedUp || levelCleared || moving) return;
            if (time - lastStepAt > 4500) {
              lastStepAt = time;
              showBlueFlameHint();
            }
          };

          updateReachableHighlights();
          showBlueFlameHint();
          if (Audio) Audio.speakBilingual('Moonlit Maze!', '열린 미로 길을 따라 한옥 대문까지 달려봐!');
        }

        startMazeLevel();
      },

      // =========================================================================
      // MODE 25: DOKKAEBI CLUB RHYTHM (`dokkaebi_club_rhythm`) — Light-Up Drum Hit!
      // Giant glowing percussion pads: when a pad lights up, tap it to bang the beat!
      // NO playSquashStretch(containerWrap, 1, 1)! Only pure scaleX/scaleY tweens!
      // =========================================================================
      buildDokkaebiClubRhythmMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();
        var cleanedUp = false;
        var trackedTimers = [];

        if (scene.lupaContainer) scene.lupaContainer.setVisible(false);
        if (scene.mossiContainer) scene.mossiContainer.setVisible(false);
        if (scene.vroomyContainer) scene.vroomyContainer.setVisible(false);

        function later(ms, fn) {
          var t = scene.time.delayedCall(ms, function () {
            if (!cleanedUp) fn();
          });
          trackedTimers.push(t);
          return t;
        }
        function clearTimers() {
          trackedTimers.forEach(function (t) { try { t.remove(false); } catch (e) {} });
          trackedTimers = [];
        }
        function killTweensInContainer(container) {
          if (!container) return;
          scene.tweens.killTweensOf(container);
          if (container.list && container.list.length) {
            for (var ki = 0; ki < container.list.length; ki++) {
              killTweensInContainer(container.list[ki]);
            }
          }
        }
        scene.spookyCleanup = function () {
          cleanedUp = true;
          clearTimers();
          killTweensInContainer(scene.modeContainer);
          killTweensInContainer(scene.foregroundFxContainer);
          if (typeof window !== 'undefined' && window.speechSynthesis) {
            try { window.speechSynthesis.cancel(); } catch (e) {}
          }
          if (scene.lupaContainer) scene.lupaContainer.setVisible(true);
          if (scene.mossiContainer) scene.mossiContainer.setVisible(true);
          scene.activeSpookyTick = null;
        };

        var INSTRUMENTS = [
          { id: 'buk', frame: 10, label: '큰북', color: 0xef4444, sfx: function () { if (Audio && Audio.playBukDrum) Audio.playBukDrum(); } },
          { id: 'club', frame: 11, label: '방망이', color: 0xf59e0b, sfx: function () { if (Audio && Audio.playDokkaebiClubBeat) Audio.playDokkaebiClubBeat(); } },
          { id: 'bell', frame: 12, label: '방울', color: 0xa855f7, sfx: function () { if (Audio && Audio.playSpiritBell) Audio.playSpiritBell(); } },
          { id: 'janggu', frame: 13, label: '장구', color: 0x14b8a6, sfx: function () { if (Audio && Audio.playJangguBeat) Audio.playJangguBeat(); } }
        ];

        function getRhythmProfile(lv) {
          if (lv === 1) return { pads: 2, lightMs: 4200, nextDelayMs: 280, goal: 6 };
          if (lv === 2) return { pads: 3, lightMs: 3400, nextDelayMs: 240, goal: 8 };
          if (lv === 3) return { pads: 3, lightMs: 2600, nextDelayMs: 200, goal: 10 };
          return { pads: 4, lightMs: 2100, nextDelayMs: 170, goal: 12 };
        }

        var level = 1;

        function startRhythmStage() {
          clearTimers();
          scene.modeContainer.removeAll(true);
          scene.foregroundFxContainer.removeAll(true);

          var prof = getRhythmProfile(level);
          var padXs = prof.pads === 2 ? [320, 640] : (prof.pads === 3 ? [220, 480, 740] : [156, 372, 588, 804]);
          var padW = prof.pads === 2 ? 176 : (prof.pads === 3 ? 164 : 154);
          var padH = prof.pads === 2 ? 144 : (prof.pads === 3 ? 138 : 132);
          var padY = 412;
          var hits = 0;
          var combo = 0;
          var litIdx = -1;
          var lastLitIdx = -1;
          var stageWon = false;
          var shiftTimer = null;
          var hasMore = scene.textures.exists('dokkaebi_more_sheet');

          var hudBox = drawRoundedCard(scene, 390, 40, 520, 46, 18, 0x1e1b4b, 0.90, 0xfbbf24, 3);
          var hudTxt = scene.add.text(390, 40, 'Lv.' + level + ' 불 켜진 북 탕탕! (0 / ' + prof.goal + ')', {
            fontFamily: FONT_STACK, fontSize: '18px', fontStyle: 'bold', color: '#fef08a'
          }).setOrigin(0.5);
          scene.modeContainer.add([hudBox, hudTxt]);

          var challengerTex = level >= 4 ? 'dokkaebi_king_clean' : (level === 2 ? 'boo_ghost_creep_clean' : 'dokkaebi_creep_clean');
          var drummer = scene.add.sprite(480, 178, challengerTex).setDisplaySize(134, 134);
          var drummerBaseScale = drummer.scaleX;
          scene.modeContainer.add(drummer);

          var campfire = hasMore
            ? scene.add.sprite(332, 198, 'dokkaebi_more_sheet', 15).setDisplaySize(90, 98)
            : scene.add.circle(332, 198, 32, 0xf97316, 0.9);
          scene.modeContainer.add(campfire);

          var comboTxt = scene.add.text(650, 184, '', {
            fontFamily: FONT_STACK, fontSize: '22px', fontStyle: '900', color: '#fef08a',
            stroke: '#0f172a', strokeThickness: 4
          }).setOrigin(0.5);
          scene.modeContainer.add(comboTxt);

          // Floating spirit-flame marker pointing directly at whichever pad is currently lit!
          var litMarker = scene.add.sprite(padXs[0], padY - 104, 'dokkaebi_flame_clean').setDisplaySize(66, 66).setVisible(false);
          scene.foregroundFxContainer.add(litMarker);

          function bounceScale(target, baseScale, peakMult) {
            if (!target || !target.active) return;
            scene.tweens.killTweensOf(target);
            var peak = baseScale * (peakMult || 1.14);
            scene.tweens.add({
              targets: target,
              scaleX: peak,
              scaleY: peak,
              duration: 90,
              yoyo: true,
              ease: 'Back.easeOut',
              onComplete: function () {
                if (target && target.active) target.setScale(baseScale);
              }
            });
          }

          var padObjs = [];

          function applyPadVisuals() {
            for (var i = 0; i < padObjs.length; i++) {
              var po = padObjs[i];
              var isLit = (i === litIdx);
              scene.tweens.killTweensOf(po.wrap);
              scene.tweens.killTweensOf(po.glowRing);
              po.glowRing.setVisible(isLit);
              po.litBg.setVisible(isLit);
              po.offBg.setVisible(!isLit);
              if (isLit) {
                po.wrap.setAlpha(1).setScale(1.06);
                po.glowRing.setScale(1);
                scene.tweens.add({
                  targets: po.wrap,
                  scaleX: 1.12,
                  scaleY: 1.12,
                  duration: 280,
                  yoyo: true,
                  repeat: -1,
                  ease: 'Sine.easeInOut'
                });
                scene.tweens.add({
                  targets: po.glowRing,
                  scaleX: 1.16,
                  scaleY: 1.16,
                  alpha: { from: 0.92, to: 0.42 },
                  duration: 340,
                  yoyo: true,
                  repeat: -1
                });
              } else {
                po.wrap.setAlpha(0.58).setScale(0.96);
              }
            }
            if (litIdx >= 0 && litIdx < padObjs.length && litMarker && litMarker.active) {
              var targetX = padObjs[litIdx].x;
              scene.tweens.killTweensOf(litMarker);
              litMarker.setPosition(targetX, padY - 102).setVisible(true);
              scene.tweens.add({
                targets: litMarker,
                y: padY - 116,
                duration: 280,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
              });
            } else if (litMarker && litMarker.active) {
              litMarker.setVisible(false);
            }
          }

          function lightUpNextPad() {
            if (cleanedUp || stageWon) return;
            if (shiftTimer) { try { shiftTimer.remove(false); } catch (e) {} shiftTimer = null; }
            var candidates = [];
            for (var c = 0; c < prof.pads; c++) {
              if (c !== lastLitIdx) candidates.push(c);
            }
            litIdx = candidates.length > 0
              ? candidates[Math.floor(Math.random() * candidates.length)]
              : Math.floor(Math.random() * prof.pads);
            lastLitIdx = litIdx;
            applyPadVisuals();
            if (Audio && Audio.playTiptoeStep) Audio.playTiptoeStep();

            // Gentle No-Fail timeout: if kid pauses, light smoothly moves to another pad!
            shiftTimer = later(prof.lightMs, function () {
              if (!cleanedUp && !stageWon) {
                lightUpNextPad();
              }
            });
          }

          for (var li = 0; li < prof.pads; li++) {
            (function (padIdx) {
              var inst = INSTRUMENTS[padIdx];
              var px = padXs[padIdx];
              var wrap = scene.add.container(px, padY);
              var glowRing = scene.add.circle(0, 0, Math.round(padW * 0.56), 0xfef08a, 0.34)
                .setStrokeStyle(6, 0xfacc15, 0.96)
                .setVisible(false);
              var offBg = drawRoundedCard(scene, 0, 0, padW, padH, 26, 0x1e293b, 0.88, inst.color, 4);
              var litBg = drawRoundedCard(scene, 0, 0, padW, padH, 26, 0xfef9c3, 0.98, 0xfacc15, 6).setVisible(false);
              var icon = hasMore
                ? scene.add.sprite(0, -12, 'dokkaebi_more_sheet', inst.frame).setDisplaySize(86, 86)
                : scene.add.circle(0, -12, 34, inst.color, 0.9);
              var lbl = scene.add.text(0, 44, inst.label, {
                fontFamily: FONT_STACK, fontSize: '16px', fontStyle: '900', color: '#ffffff',
                stroke: '#0f172a', strokeThickness: 4
              }).setOrigin(0.5);
              var hit = scene.add.rectangle(0, 0, padW + 14, padH + 14, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
              wrap.add([glowRing, offBg, litBg, icon, lbl, hit]);
              scene.foregroundFxContainer.add(wrap);
              padObjs.push({ idx: padIdx, x: px, wrap: wrap, glowRing: glowRing, offBg: offBg, litBg: litBg });

              hit.on('pointerdown', function (p, lx, ly, ev) {
                if (ev && ev.stopPropagation) ev.stopPropagation();
                inst.sfx();
                scene.spawnShockwaveRing(px, padY, inst.color);
                if (stageWon) return;

                if (padIdx === litIdx) {
                  if (shiftTimer) { try { shiftTimer.remove(false); } catch (e) {} shiftTimer = null; }
                  litIdx = -1;
                  applyPadVisuals();
                  bounceScale(wrap, 1, 1.18);
                  bounceScale(drummer, drummerBaseScale, 1.20);
                  scene.spawnStarburst(px, padY - 26, 12);

                  hits += 1;
                  combo += 1;
                  comboTxt.setText(combo >= 2 ? ('탕탕! ' + combo + '콤보!') : '잘했어요!');
                  if (hudTxt && hudTxt.active) {
                    hudTxt.setText('Lv.' + level + ' 불 켜진 북 탕탕! (' + hits + ' / ' + prof.goal + ')');
                  }
                  if (Types) dispatchAction({ type: Types.ACTIONS.TAP_CHARACTER, characterId: 'mossi' }, { silent: true });

                  if (hits >= prof.goal) {
                    stageWon = true;
                    if (Audio) {
                      Audio.playFanfare();
                      Audio.playGiggle();
                    }
                    if (Types) dispatchAction({ type: Types.ACTIONS.OPEN_GIFT_STICKER, stickerId: 'sticker_golden_club' }, { silent: true });
                    scene.spawnConfettiShower();
                    if (level >= 4) {
                      if (hasMore) {
                        var pouch = scene.add.sprite(480, 270, 'dokkaebi_more_sheet', 14).setDisplaySize(166, 166).setDepth(64);
                        scene.foregroundFxContainer.add(pouch);
                      }
                      if (Audio) Audio.cheerPlayerWithReason('우와! 대왕 도깨비 북치기 대성공! 금화가 쏟아져요!');
                      showBilingualToast('BOSS CLEAR!', '대왕 도깨비 북치기 대성공! 황금 복주머니 보물!');
                      level = 1;
                      later(1900, startRhythmStage);
                    } else {
                      showBilingualToast('STAGE CLEAR!', '우와! 불 켜진 북 탕탕 성공! 다음 레벨!');
                      level += 1;
                      later(1350, startRhythmStage);
                    }
                  } else {
                    later(prof.nextDelayMs, lightUpNextPad);
                  }
                } else {
                  // Unlit pad: fun drum sound & gentle bounce, no penalty, does NOT increment hits!
                  bounceScale(wrap, 0.96, 1.08);
                  combo = 0;
                  comboTxt.setText('');
                }
              });
            })(li);
          }

          applyPadVisuals();
          if (Audio) Audio.speakBilingual('Tap the glowing drum!', '반짝! 불 켜진 북을 탕탕 눌러봐!');
          later(320, lightUpNextPad);
        }

        startRhythmStage();
      },

      // =========================================================================
      // MODE 1: VROOMY'S PLAYLEARNING TOWN HUB (`playworld_bg`)
      // =========================================================================
      buildTownHubMode: function () {
        var scene = this;
        var Audio = getAudio();
        var Types = getTypes();

        scene.setCharacterAnchors(LUPA_HOME_POS.x, LUPA_HOME_POS.y, MOSSI_HOME_POS.x, MOSSI_HOME_POS.y);

        // Town Drive Mission Progress HUD (Empty sky right of sun, clear of #ingame-home-btn!)
        var missionWrap = scene.add.container(590, 40);
        var missionBg = scene.add.rectangle(0, 0, 280, 42, 0x0f172a, 0.82).setStrokeStyle(3, 0xfbbf24, 1);
        var missionTxt = scene.add.text(0, 0, '미션: 도로 보물 모으기 (0 / 6)', {
          fontFamily: FONT_STACK,
          fontSize: '16px',
          fontStyle: 'bold',
          color: '#fef08a'
        }).setOrigin(0.5);
        missionWrap.add([missionBg, missionTxt]);
        scene.modeContainer.add(missionWrap);

        var lastCollected = -1;
        scene.townMissionTimer = scene.time.addEvent({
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

        // Safe Explicit Clickable Town Portal Badges (Zero accidental drive-over mode jumps!)
        var enterPortalMode = function (targetMode) {
          if (appState && appState.townWorld) {
            appState.townWorld.returnMode = 'town_hub';
            saveWorldStatePersistence();
          }
          if (typeof window !== 'undefined' && typeof window._enterGameMode === 'function') {
            window._enterGameMode(targetMode);
          } else {
            if (Types) dispatchAction({ type: Types.ACTIONS.SWITCH_MODE, mode: targetMode }, { silent: true });
            scene.renderActiveMode(targetMode);
          }
        };

        var createPortalBadge = function (px, py, texKey, frameIdx, labelText, strokeHex, targetMode, badgeSz) {
          var wrap = scene.add.container(px, py).setDepth(30);
          var sz = badgeSz || 64;
          var bg = drawRoundedCard(scene, 0, 0, sz, sz, 18, 0xffffff, 0.94, strokeHex, 4);
          var icon = scene.textures.exists(texKey)
            ? scene.add.sprite(0, -2, texKey, frameIdx).setDisplaySize(sz - 14, sz - 14)
            : scene.add.sprite(0, -2, 'cars_sheet', 5).setDisplaySize(sz - 14, sz - 14);
          var lbl = scene.add.text(0, sz / 2 + 11, labelText, {
            fontFamily: FONT_STACK,
            fontSize: '12px',
            fontStyle: 'bold',
            color: '#ffffff',
            backgroundColor: 'rgba(15,23,42,0.78)',
            padding: { x: 6, y: 2 }
          }).setOrigin(0.5);
          var hit = scene.add.rectangle(0, 4, sz + 22, sz + 26, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
          wrap.add([bg, icon, lbl, hit]);
          scene.modeContainer.add(wrap);
          scene.tweens.add({
            targets: icon,
            scale: { from: icon.scaleX, to: icon.scaleX * 1.12 },
            duration: 920,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
          });
          hit.on('pointerdown', function (pointer, lx, ly, event) {
            if (event && event.stopPropagation) event.stopPropagation();
            if (Audio) Audio.playPop();
            scene.playSquashStretch(wrap, 1, 1);
            enterPortalMode(targetMode);
          });
          return wrap;
        };

        createPortalBadge(166, 205, 'cars_sheet', 5, '세차장', 0x38bdf8, 'art_carwash', 60);
        createPortalBadge(826, 208, 'cars_sheet', 8, '과일주유', 0xf97316, 'math_fuel', 60);
        createPortalBadge(904, 118, 'town_props_sheet', 5, '밤탐험', 0xa855f7, 'spooky_flashlight', 56);

        // Living Town Environment HD Props (town_props_sheet — Zero code shapes for props!)
        var hasTownSheet = scene.textures.exists('town_props_sheet');

        // Helper: bouncing fruit drop from Apple Tree (or Dump Truck rumble!)
        var dropTreeFruit = function (originX, originY) {
          var fruitFrames = [9, 10, 11];
          var fFrame = fruitFrames[Math.floor(Math.random() * fruitFrames.length)];
          var fruitSpr = scene.add.sprite(originX + Phaser.Math.Between(-28, 28), originY - 12, 'cars_sheet', fFrame)
            .setDisplaySize(44, 44).setDepth(46);
          scene.foregroundFxContainer.add(fruitSpr);
          scene.tweens.add({
            targets: fruitSpr,
            y: originY + 58,
            x: fruitSpr.x + Phaser.Math.Between(-26, 26),
            angle: Phaser.Math.Between(-25, 25),
            duration: 580,
            ease: 'Bounce.easeOut',
            onComplete: function () {
              scene.time.delayedCall(900, function () {
                scene.tweens.add({
                  targets: fruitSpr,
                  scale: 0,
                  alpha: 0,
                  duration: 280,
                  onComplete: function () { fruitSpr.destroy(); }
                });
              });
            }
          });
        };

        // 1) Smiling Golden Sun (frame 15) — centered exactly over background sun (346, 89)
        // Note: frame 15 sun graphic fills 192/256 (75%) of cell -> 172x172 display renders a 129px sun covering the 127x132 bg sun with ZERO double outline!
        var SUN_SIZE = 172;
        var sunSpr = hasTownSheet
          ? scene.add.sprite(346, 89, 'town_props_sheet', 15).setDisplaySize(SUN_SIZE, SUN_SIZE).setInteractive({ useHandCursor: true })
          : scene.add.sprite(346, 89, 'cars_sheet', 15).setDisplaySize(128, 128).setInteractive({ useHandCursor: true });
        scene.modeContainer.add(sunSpr);
        scene.tweens.add({ targets: sunSpr, angle: { from: -5, to: 5 }, duration: 2200, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        sunSpr.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          if (Audio && Audio.playSunChime) Audio.playSunChime();
          scene.playSquashStretch(sunSpr, hasTownSheet ? SUN_SIZE : 128, hasTownSheet ? SUN_SIZE : 128);
          scene.spawnStarburst(346, 89, 10);
          if (hasTownSheet) {
            var starGift = scene.add.sprite(346, 104, 'town_props_sheet', 10).setDisplaySize(48, 48).setDepth(60);
            scene.foregroundFxContainer.add(starGift);
            scene.tweens.add({
              targets: starGift,
              y: 196,
              alpha: 0,
              scale: 1.35,
              duration: 780,
              ease: 'Quad.easeOut',
              onComplete: function () { starGift.destroy(); }
            });
          }
          if (Types) dispatchAction({ type: Types.ACTIONS.TRIGGER_TOWN_PROP, prop: 'sun' }, { silent: true });
          showBilingualToast('SUNNY SUN!', '방긋방긋 황금 해님! 반짝 별 선물!');
        });

        // 2) Smiling Fluffy Rain Cloud (frame 2) — washes mud off Vroomy!
        var cloudSpr = hasTownSheet
          ? scene.add.sprite(124, 92, 'town_props_sheet', 2).setDisplaySize(100, 88).setInteractive({ useHandCursor: true })
          : scene.add.sprite(124, 92, 'toys_sheet', 15).setDisplaySize(80, 80).setInteractive({ useHandCursor: true });
        scene.modeContainer.add(cloudSpr);
        scene.tweens.add({ targets: cloudSpr, x: { from: 116, to: 132 }, duration: 2600, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        cloudSpr.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          if (Audio && Audio.playCloudRain) Audio.playCloudRain();
          scene.playSquashStretch(cloudSpr, 100, 88);
          for (var ri = 0; ri < 8; ri++) {
            var rx = 120 + ri * 85;
            var rainDrop = hasTownSheet
              ? scene.add.sprite(rx, 118, 'town_props_sheet', 8).setDisplaySize(28, 28).setDepth(58).setAlpha(0.92)
              : scene.add.sprite(rx, 118, 'toys_sheet', 15).setDisplaySize(22, 22).setDepth(58);
            scene.foregroundFxContainer.add(rainDrop);
            scene.tweens.add({
              targets: rainDrop,
              y: 440,
              alpha: 0,
              duration: 620 + ri * 55,
              ease: 'Quad.easeIn',
              onComplete: function () { rainDrop.destroy(); }
            });
          }
          if (Types) dispatchAction({ type: Types.ACTIONS.TRIGGER_TOWN_PROP, prop: 'cloud' }, { silent: true });
          scene.syncVroomyMudOverlay(138);
          showBilingualToast('RAIN CLOUD WASH!', '보슬보슬 비구름! 빗방울 세차 시원해!');
        });

        // 3) Round Apple Fruit Tree (frame 6) — trunk grounded solidly on green hill (y=252, bottom y=297, clear of Ramp_Top 299..329!)
        var treeSpr = hasTownSheet
          ? scene.add.sprite(480, 252, 'town_props_sheet', 6).setDisplaySize(90, 90).setInteractive({ useHandCursor: true })
          : scene.add.sprite(480, 252, 'cars_sheet', 9).setDisplaySize(82, 82).setInteractive({ useHandCursor: true });
        scene.modeContainer.add(treeSpr);
        var shakeAppleTree = function () {
          if (Audio && Audio.playFruitPluck) Audio.playFruitPluck();
          scene.tweens.add({
            targets: treeSpr,
            angle: { from: -9, to: 9 },
            duration: 90,
            yoyo: true,
            repeat: 3,
            onComplete: function () { treeSpr.setAngle(0); }
          });
          dropTreeFruit(480, 254);
          dropTreeFruit(480, 260);
        };
        treeSpr.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          shakeAppleTree();
          if (Types) dispatchAction({ type: Types.ACTIONS.TRIGGER_TOWN_PROP, prop: 'tree' }, { silent: true });
          showBilingualToast('APPLE TREE!', '흔들흔들 사과나무! 달콤한 과일이 톡!');
        });

        // 4) Cute Mole Peeking from Burrow (frame 7) — open meadow center!
        var moleSpr = hasTownSheet
          ? scene.add.sprite(486, 394, 'town_props_sheet', 7).setDisplaySize(78, 66).setInteractive({ useHandCursor: true })
          : scene.add.sprite(486, 394, 'mossi_clean').setDisplaySize(64, 64).setInteractive({ useHandCursor: true });
        moleSpr.setAlpha(0.95);
        scene.modeContainer.add(moleSpr);
        moleSpr.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          if (Audio) Audio.playGiggle();
          scene.tweens.add({
            targets: moleSpr,
            y: 372,
            scaleX: moleSpr.scaleX * 1.14,
            scaleY: moleSpr.scaleY * 1.14,
            duration: 210,
            yoyo: true,
            ease: 'Back.easeOut'
          });
          scene.spawnStarburst(486, 376, 6);
          if (Types) dispatchAction({ type: Types.ACTIONS.TRIGGER_TOWN_PROP, prop: 'mole' }, { silent: true });
          showBilingualToast('PEEK-A-BOO MOLE!', '까꿍! 땅속 두더지 친구 안녕!');
        });

        // 5) Cartoon Traffic Light Pole (frame 3) — inner-right grass beside road, 0px overlap with Col_Star/Col_Banana/Fruit Stand!
        var trafficLightSpr = hasTownSheet
          ? scene.add.sprite(636, 368, 'town_props_sheet', 3).setDisplaySize(48, 76).setInteractive({ useHandCursor: true })
          : scene.add.sprite(636, 368, 'cars_sheet', 13).setDisplaySize(54, 54).setInteractive({ useHandCursor: true });
        var lightStateText = scene.add.text(636, 318, (appState && appState.townWorld && appState.townWorld.trafficLightGreen === false) ? '멈춰!' : '출발!', {
          fontFamily: FONT_STACK,
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#ffffff',
          backgroundColor: (appState && appState.townWorld && appState.townWorld.trafficLightGreen === false) ? '#ef4444' : '#22c55e',
          padding: { x: 7, y: 2 }
        }).setOrigin(0.5);
        scene.modeContainer.add([trafficLightSpr, lightStateText]);
        trafficLightSpr.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          if (Types) dispatchAction({ type: Types.ACTIONS.TRIGGER_TOWN_PROP, prop: 'traffic_light' }, { silent: true });
          var isGreen = Boolean(!appState || !appState.townWorld || appState.townWorld.trafficLightGreen !== false);
          if (Audio && Audio.playTrafficDing) Audio.playTrafficDing(isGreen);
          scene.playSquashStretch(trafficLightSpr, 48, 76);
          lightStateText.setText(isGreen ? '출발!' : '멈춰!');
          lightStateText.setBackgroundColor(isGreen ? '#22c55e' : '#ef4444');
          if (isGreen) {
            scene.townTrafficPausedUntil = 0;
            scene.trackBoostTimer = 2000;
            scene.spawnShockwaveRing(636, 368, 0x22c55e);
            showBilingualToast('GREEN LIGHT! GO!', '초록불! 부릉부릉 씽씽 출발!');
          } else {
            scene.townTrafficPausedUntil = scene.time.now + 1500;
            scene.spawnShockwaveRing(636, 368, 0xef4444);
            if (Audio) Audio.playHonk();
            showBilingualToast('RED LIGHT! PAUSE!', '빨간불! 잠깐 멈췄다가 출발해요!');
          }
        });

        // 6) Mud Puddle (frame 0) & 7) Water Puddle (frame 1) — grounded inside actual asphalt road (y=476)!
        scene.townPuddles = [];
        var makePuddle = function (px, py, isMud) {
          var spr = hasTownSheet
            ? scene.add.sprite(px, py, 'town_props_sheet', isMud ? 0 : 1).setDisplaySize(82, 46).setInteractive({ useHandCursor: true })
            : scene.add.sprite(px, py, 'toys_sheet', isMud ? 5 : 15).setDisplaySize(70, 44).setInteractive({ useHandCursor: true });
          scene.roadFxContainer.add(spr);

          var triggerSplash = function (fromDrive) {
            if (isMud) {
              if (Types) dispatchAction({ type: Types.ACTIONS.SPLASH_MUD_PUDDLE }, { silent: true });
              if (Audio) Audio.playBubbleScrub();
              for (var mi = 0; mi < 6; mi++) {
                var mudDrop = scene.add.sprite(px, py, 'toys_sheet', 5).setDisplaySize(24, 24).setDepth(48);
                scene.foregroundFxContainer.add(mudDrop);
                scene.tweens.add({
                  targets: mudDrop,
                  x: px + Phaser.Math.Between(-56, 56),
                  y: py + Phaser.Math.Between(-48, -14),
                  alpha: 0,
                  scale: 0.4,
                  duration: 460,
                  onComplete: function () { mudDrop.destroy(); }
                });
              }
              showBilingualToast('MUD SPLASH!', '첨벙! 진흙탕 웅덩이! 부릉이에 진흙이 묻었어요!');
            } else {
              if (Types) dispatchAction({ type: Types.ACTIONS.SPLASH_WATER_PUDDLE }, { silent: true });
              if (Audio) Audio.playWaterSpray();
              for (var wi = 0; wi < 6; wi++) {
                var watDrop = hasTownSheet
                  ? scene.add.sprite(px, py, 'town_props_sheet', 8).setDisplaySize(28, 28).setDepth(48)
                  : scene.add.sprite(px, py, 'toys_sheet', 15).setDisplaySize(22, 22).setDepth(48);
                scene.foregroundFxContainer.add(watDrop);
                scene.tweens.add({
                  targets: watDrop,
                  x: px + Phaser.Math.Between(-56, 56),
                  y: py + Phaser.Math.Between(-54, -14),
                  alpha: 0,
                  scale: 0.45,
                  duration: 460,
                  onComplete: function () { watDrop.destroy(); }
                });
              }
              scene.spawnBubbleBurst(px, py - 8, 5);
              showBilingualToast('WATER SPLASH!', '첨벙첨벙! 물웅덩이에서 진흙이 씻겨 내려가요!');
            }
            scene.playSquashStretch(spr, 82, 46);
            scene.syncVroomyMudOverlay(138);
            if (!fromDrive) {
              scene.steerVroomyAlongTrackTo(px, py);
            }
          };

          spr.on('pointerdown', function (pointer, lx, ly, event) {
            if (event && event.stopPropagation) event.stopPropagation();
            triggerSplash(false);
          });
          scene.townPuddles.push({ x: px, y: py, isMud: isMud, cooldownUntil: 0, onSplash: triggerSplash });
        };
        makePuddle(246, 476, true);
        makePuddle(714, 476, false);

        // Bottom-Left In-Town Garage Toggle (town_props_sheet frame 4) + 5-Car Selector Tray
        // Added to foregroundFxContainer (depth 52 > vroomyContainer 35 > modeContainer 20) so cars/bubbles NEVER occlude or steal clicks!
        var garageTray = scene.add.container(308, 382).setDepth(65).setVisible(false);
        var garageTrayBg = drawRoundedCard(scene, 0, 0, 260, 62, 20, 0xffffff, 0.96, 0x0ea5e9, 4);
        garageTray.add(garageTrayBg);
        var garageVariants = [
          { id: 'red_sport', frame: 0, label: '스포츠' },
          { id: 'fire_truck', frame: 1, label: '소방차' },
          { id: 'police_car', frame: 2, label: '경찰차' },
          { id: 'dump_truck', frame: 3, label: '덤프' },
          { id: 'rainbow_racer', frame: 4, label: '무지개' }
        ];
        garageVariants.forEach(function (gv, gi) {
          var gx = -100 + gi * 50;
          var chipSpr = scene.add.sprite(gx, -4, 'cars_sheet', gv.frame).setDisplaySize(42, 42).setInteractive({ useHandCursor: true });
          var chipLbl = scene.add.text(gx, 21, gv.label, {
            fontFamily: FONT_STACK, fontSize: '9px', fontStyle: 'bold', color: '#0f172a'
          }).setOrigin(0.5);
          chipSpr.on('pointerdown', function (pointer, lx, ly, event) {
            if (event && event.stopPropagation) event.stopPropagation();
            if (Types) dispatchAction({ type: Types.ACTIONS.SELECT_CAR_VARIANT, variant: gv.id });
            if (Audio) {
              if (gv.id === 'fire_truck' || gv.id === 'police_car') Audio.playSiren(gv.id);
              else Audio.playVroom();
            }
            scene.syncVroomyVariantSprite(138);
            syncSpecialActionBtnIcon();
            garageTray.setVisible(false);
          });
          garageTray.add([chipSpr, chipLbl]);
        });
        scene.foregroundFxContainer.add(garageTray);

        var garageBtn = scene.add.container(58, 482).setDepth(66);
        var garageBg = drawRoundedCard(scene, 0, 0, 72, 70, 22, 0xffffff, 0.95, 0xef4444, 4);
        var garageIcon = hasTownSheet
          ? scene.add.sprite(0, -4, 'town_props_sheet', 4).setDisplaySize(50, 50)
          : scene.add.sprite(0, -4, 'cars_sheet', 0).setDisplaySize(48, 48);
        var garageLbl = scene.add.text(0, 25, '차고', {
          fontFamily: FONT_STACK, fontSize: '12px', fontStyle: 'bold', color: '#b91c1c'
        }).setOrigin(0.5);
        var garageHit = scene.add.rectangle(0, 0, 80, 78, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
        garageBtn.add([garageBg, garageIcon, garageLbl, garageHit]);
        scene.foregroundFxContainer.add(garageBtn);
        garageHit.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          if (Audio) Audio.playPop();
          scene.playSquashStretch(garageBtn, 1, 1);
          garageTray.setVisible(!garageTray.visible);
          if (garageTray.visible && scene.foregroundFxContainer) {
            scene.foregroundFxContainer.bringToTop(garageTray);
            scene.foregroundFxContainer.bringToTop(garageBtn);
          }
        });

        // Bottom-Right Vehicle Special Action Button (town_props_sheet frames 8 / 9 / 10)
        var actionBtn = scene.add.container(902, 482).setDepth(66);
        var actionBg = drawRoundedCard(scene, 0, 0, 74, 70, 22, 0xffffff, 0.95, 0xf59e0b, 4);
        var actionIcon = hasTownSheet
          ? scene.add.sprite(0, -4, 'town_props_sheet', 10).setDisplaySize(50, 50)
          : scene.add.sprite(0, -4, 'cars_sheet', 15).setDisplaySize(48, 48);
        var actionLbl = scene.add.text(0, 25, '부스터', {
          fontFamily: FONT_STACK, fontSize: '12px', fontStyle: 'bold', color: '#b45309'
        }).setOrigin(0.5);
        var actionHit = scene.add.rectangle(0, 0, 82, 78, 0xffffff, 0.001).setInteractive({ useHandCursor: true });
        actionBtn.add([actionBg, actionIcon, actionLbl, actionHit]);
        scene.foregroundFxContainer.add(actionBtn);

        var syncSpecialActionBtnIcon = function () {
          var v = appState ? appState.selectedCarVariant : 'red_sport';
          if (hasTownSheet) {
            if (v === 'fire_truck') {
              actionIcon.setTexture('town_props_sheet', 8).setDisplaySize(52, 52);
              actionLbl.setText('물대포');
            } else if (v === 'police_car') {
              actionIcon.setTexture('town_props_sheet', 9).setDisplaySize(52, 52);
              actionLbl.setText('사이렌');
            } else {
              actionIcon.setTexture('town_props_sheet', 10).setDisplaySize(52, 52);
              actionLbl.setText(v === 'dump_truck' ? '우르릉' : '부스터');
            }
          }
        };
        syncSpecialActionBtnIcon();

        actionHit.on('pointerdown', function (pointer, lx, ly, event) {
          if (event && event.stopPropagation) event.stopPropagation();
          var v = appState ? appState.selectedCarVariant : 'red_sport';
          scene.playSquashStretch(actionBtn, 1, 1);
          if (Types) dispatchAction({ type: Types.ACTIONS.USE_VEHICLE_ACTION, variant: v }, { silent: true });
          scene.triggerVehicleSpecialVfx(scene.vroomyContainer.x, scene.vroomyContainer.y);
          if (v === 'fire_truck') {
            if (Audio) Audio.playWaterSpray();
            scene.syncVroomyMudOverlay(138);
            showBilingualToast('FIRE TRUCK SPRAY!', '소방차 쏴아~ 물대포로 진흙 세척!');
          } else if (v === 'police_car') {
            if (Audio) Audio.playSiren('police_car');
            scene.trackBoostTimer = 2400;
            showBilingualToast('POLICE SIREN TURBO!', '경찰차 삐뽀삐뽀! 초고속 출동!');
          } else if (v === 'dump_truck') {
            if (Audio) Audio.playVroom();
            shakeAppleTree();
            if (scene.townCollectibles) {
              for (var ci = 0; ci < scene.townCollectibles.length; ci++) {
                var colItem = scene.townCollectibles[ci];
                if (colItem.active && Phaser.Math.Distance.Between(scene.vroomyContainer.x, scene.vroomyContainer.y, colItem.x, colItem.y) < 180) {
                  colItem.active = false;
                  colItem.container.setScale(0.01);
                  scene.spawnBubbleBurst(colItem.x, colItem.y, 5);
                  break;
                }
              }
            }
            showBilingualToast('DUMP TRUCK RUMBLE!', '덤프트럭 우르릉! 사과나무 흔들흔들!');
          } else {
            scene.activateTurboAndJump();
            showBilingualToast(v === 'rainbow_racer' ? 'RAINBOW BOOST!' : 'TURBO JUMP!', '부릉부릉! 신나는 점프 부스터!');
          }
        });

        // Iridescent Soap-Bubble Collectibles Floating Along the Oval Track (0px overlap with all props/portals/buttons!)
        scene.townCollectibles = [];
        var trackItemDefs = [
          { angle: 0.16, wordEn: 'APPLE', wordKo: '사과', frame: 9, voiceKey: 'count_1' },
          { angle: 1.16, wordEn: 'BANANA', wordKo: '바나나', frame: 10, voiceKey: 'count_2' },
          { angle: 1.98, wordEn: 'DUMP TRUCK', wordKo: '덤프트럭', frame: 3, voiceKey: 'dump_truck' },
          { angle: 3.00, wordEn: 'STRAWBERRY', wordKo: '딸기', frame: 11, voiceKey: 'count_3' },
          { angle: -2.20, wordEn: 'FIRE TRUCK', wordKo: '소방차', frame: 1, voiceKey: 'fire_truck' },
          { angle: -0.96, wordEn: 'STAR', wordKo: '반짝반짝 별', frame: 15, voiceKey: 'shape_star' }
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

    // Sticker Sandbox Modal Controls (Direct click handlers — 100% reliable above main menu overlay!)
    var stickerModalBackdrop = document.getElementById('sticker-book-modal');
    if (stickerModalBackdrop) {
      stickerModalBackdrop.addEventListener('click', function (e) {
        if (e.target === stickerModalBackdrop) {
          closeStickerRoom();
        }
      });
    }

    var openStickerBtn = document.getElementById('open-sticker-btn');
    if (openStickerBtn) {
      openStickerBtn.addEventListener('click', function () {
        applyDomJellyBounce(openStickerBtn);
        openStickerRoom(appState && isSpookyWorldMode(appState.mode) ? 'spooky' : 'playground');
      });
    }

    var closeStickerBtn = document.getElementById('close-sticker-btn');
    if (closeStickerBtn) {
      closeStickerBtn.addEventListener('click', function () {
        applyDomJellyBounce(closeStickerBtn);
        closeStickerRoom();
      });
    }

    var danceStickersBtn = document.getElementById('sticker-dance-btn');
    if (danceStickersBtn) {
      danceStickersBtn.addEventListener('click', function () {
        applyDomJellyBounce(danceStickersBtn);
        danceAllSandboxStickers();
      });
    }

    var clearStickersBtn = document.getElementById('clear-placed-stickers-btn');
    if (clearStickersBtn) {
      clearStickersBtn.addEventListener('click', function () {
        applyDomJellyBounce(clearStickersBtn);
        if (Audio) Audio.playPop();
        clearAllPlacedStickers();
      });
    }

    var stickerCatBtns = document.querySelectorAll('.sticker-cat-btn');
    for (var sc = 0; sc < stickerCatBtns.length; sc++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          setStickerCategory(btn.getAttribute('data-sticker-cat'));
          if (Audio) Audio.playPop();
        });
      })(stickerCatBtns[sc]);
    }

    var stickerBgBtns = document.querySelectorAll('.sticker-bg-btn');
    for (var sb = 0; sb < stickerBgBtns.length; sb++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          applyStickerSandboxBg(btn.getAttribute('data-bg-key'));
          if (Audio) Audio.playPop();
        });
      })(stickerBgBtns[sb]);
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
    var returnTownBtn = document.getElementById('ingame-return-town-btn');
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
        titleEl.textContent = clamped === 1 ? '으스스 도깨비 월드' : '부릉이 & 루파·모시 놀이터';
      }
      if (subtitleEl) {
        subtitleEl.textContent = clamped === 1
          ? '두근두근 달빛 밤탐험 놀이'
          : '자동차와 함께하는 미술·수학 놀이';
      }
      if (menuStickerBtn) {
        menuStickerBtn.classList.toggle('spooky-sticker-pill', clamped === 1);
        var stLbl = document.getElementById('menu-sticker-label');
        if (stLbl) stLbl.textContent = clamped === 1 ? '👻 도깨비 스티커방' : '🎁 스티커북';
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
      if (returnTownBtn) returnTownBtn.classList.add('hidden');
      if (appState && appState.townWorld) {
        appState.townWorld.returnMode = null;
      }
      if (Audio && Audio.stopBgm) Audio.stopBgm();
      if (activeScene && activeScene.stopXyloAutoPlay) activeScene.stopXyloAutoPlay();
      if (activeScene && typeof activeScene.spookyCleanup === 'function') {
        try { activeScene.spookyCleanup(); } catch (e) {}
        activeScene.spookyCleanup = null;
      }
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
      if (modeId === 'town_hub' && appState && appState.townWorld) {
        appState.townWorld.returnMode = null;
      }
      syncReturnTownButton();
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
            openStickerRoom(currentWorldPage === 1 ? 'spooky' : 'playground');
            return;
          }
          var m = card.getAttribute('data-mode');
          if (m) {
            if (appState && appState.townWorld) appState.townWorld.returnMode = null;
            enterGameMode(m);
          }
        });
      })(menuCards[i]);
    }

    if (homeBtn) {
      homeBtn.addEventListener('click', function () {
        if (Audio) Audio.playPop();
        openMainMenu();
      });
    }

    if (returnTownBtn) {
      returnTownBtn.addEventListener('click', function () {
        if (Audio) Audio.playHonk();
        if (appState && appState.townWorld) appState.townWorld.returnMode = null;
        enterGameMode('town_hub');
      });
    }

    if (menuStickerBtn) {
      menuStickerBtn.addEventListener('click', function () {
        applyDomJellyBounce(menuStickerBtn);
        openStickerRoom(currentWorldPage === 1 ? 'spooky' : 'playground');
      });
    }

    if (menuSoundBtn) {
      menuSoundBtn.addEventListener('click', function () {
        applyDomJellyBounce(menuSoundBtn);
        if (Audio) {
          var isMuted = Audio.toggleMute();
          var onSvg = document.getElementById('sound-on-svg');
          var offSvg = document.getElementById('sound-off-svg');
          if (onSvg && offSvg) {
            onSvg.classList.toggle('hidden-svg', isMuted);
            offSvg.classList.toggle('hidden-svg', !isMuted);
          }
          menuSoundBtn.textContent = isMuted ? '🔇 음소거' : '🔊 소리';
          if (!isMuted) {
            Audio.playHonk();
          }
        }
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
          if (Audio) Audio.playMagneticSnap();
          if (Types) {
            dispatchAction({ type: Types.ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: 3000 });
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
    restoreWorldStatePersistence();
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
