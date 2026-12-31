/**
 * GeniusArtMathEdu (G.A.M.E.) — Shared Types, Constants, Magnetic Snap Formulas & Invariant Helpers
 * UMD module supporting both Node.js (module.exports) and Browser (window.GameTypes).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GameTypes = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
  'use strict';

  var MODES = Object.freeze({
    TOWN_HUB: 'town_hub',
    ART_CARWASH: 'art_carwash',
    MATH_FUEL: 'math_fuel',
    MATH_BRIDGE: 'math_bridge',
    ART_XYLOPHONE: 'art_xylophone',
    PEEKABOO_SAFARI: 'peekaboo_safari',
    KITCHEN_TREATS: 'kitchen_treats',
    CAR_ASSEMBLY: 'car_assembly',
    PICTURE_PUZZLE: 'picture_puzzle',
    COLOR_SORT: 'color_sort',
    SIZE_ORDER: 'size_order',
    MEMORY_CARDS: 'memory_cards',
    HANGUL_PLAY: 'hangul_play',
    ALPHABET_PLAY: 'alphabet_play',
    NUMBER_PLAY: 'number_play',
    GOOD_HABITS: 'good_habits',
    SPOOKY_FLASHLIGHT: 'spooky_flashlight',
    DOKKAEBI_REDLIGHT: 'dokkaebi_redlight',
    DOKKAEBI_MAGIC: 'dokkaebi_magic',
    SPOOKY_DOOR_WATCH: 'spooky_door_watch',
    SPOOKY_COBWEB_FOREST: 'spooky_cobweb_forest',
    SPOOKY_SKELETON_CRYPT: 'spooky_skeleton_crypt',
    DOKKAEBI_IMPOSTOR_MIRROR: 'dokkaebi_impostor_mirror',
    DOKKAEBI_FLAME_ESCAPE: 'dokkaebi_flame_escape',
    DOKKAEBI_CLUB_RHYTHM: 'dokkaebi_club_rhythm'
  });

  var MODE_LIST = Object.freeze([
    MODES.TOWN_HUB,
    MODES.ART_CARWASH,
    MODES.MATH_FUEL,
    MODES.MATH_BRIDGE,
    MODES.ART_XYLOPHONE,
    MODES.PEEKABOO_SAFARI,
    MODES.KITCHEN_TREATS,
    MODES.CAR_ASSEMBLY,
    MODES.PICTURE_PUZZLE,
    MODES.COLOR_SORT,
    MODES.SIZE_ORDER,
    MODES.MEMORY_CARDS,
    MODES.HANGUL_PLAY,
    MODES.ALPHABET_PLAY,
    MODES.NUMBER_PLAY,
    MODES.GOOD_HABITS,
    MODES.SPOOKY_FLASHLIGHT,
    MODES.DOKKAEBI_REDLIGHT,
    MODES.DOKKAEBI_MAGIC,
    MODES.SPOOKY_DOOR_WATCH,
    MODES.SPOOKY_COBWEB_FOREST,
    MODES.SPOOKY_SKELETON_CRYPT,
    MODES.DOKKAEBI_IMPOSTOR_MIRROR,
    MODES.DOKKAEBI_FLAME_ESCAPE,
    MODES.DOKKAEBI_CLUB_RHYTHM
  ]);

  var CHARACTER_IDS = Object.freeze(['lupa', 'mossi', 'vroomy']);

  var CAR_VARIANTS = Object.freeze({
    RED_SPORT: 'red_sport',
    FIRE_TRUCK: 'fire_truck',
    POLICE_CAR: 'police_car',
    DUMP_TRUCK: 'dump_truck',
    RAINBOW_RACER: 'rainbow_racer'
  });

  var CAR_VARIANT_IDS = Object.freeze([
    CAR_VARIANTS.RED_SPORT,
    CAR_VARIANTS.FIRE_TRUCK,
    CAR_VARIANTS.POLICE_CAR,
    CAR_VARIANTS.DUMP_TRUCK,
    CAR_VARIANTS.RAINBOW_RACER
  ]);

  var CAR_VARIANT_SPRITE_FRAMES = Object.freeze({
    red_sport: 'car_vroomy_red',
    fire_truck: 'car_fire_truck',
    police_car: 'car_police',
    dump_truck: 'car_dump_truck',
    rainbow_racer: 'car_rainbow'
  });

  var PRIMARY_COLORS = Object.freeze(['red', 'yellow', 'blue']);

  var ALL_PAINT_COLORS = Object.freeze([
    'red',
    'yellow',
    'blue',
    'orange',
    'green',
    'purple',
    'rainbow'
  ]);

  var COLOR_MIX_TABLE = Object.freeze({
    'red': 'red',
    'yellow': 'yellow',
    'blue': 'blue',
    'red+yellow': 'orange',
    'blue+yellow': 'green',
    'blue+red': 'purple',
    'blue+red+yellow': 'rainbow'
  });

  var FUEL_FRUITS = Object.freeze(['apple', 'banana', 'strawberry']);

  var BRIDGE_SHAPES = Object.freeze(['circle', 'triangle', 'square', 'star']);

  var XYLOPHONE_NOTES = Object.freeze([
    Object.freeze({ index: 0, solfegeKo: '도', note: 'C4', freqHz: 261.63, colorHex: '#FF4D5A' }),
    Object.freeze({ index: 1, solfegeKo: '레', note: 'D4', freqHz: 293.66, colorHex: '#FF8C2B' }),
    Object.freeze({ index: 2, solfegeKo: '미', note: 'E4', freqHz: 329.63, colorHex: '#FFD53D' }),
    Object.freeze({ index: 3, solfegeKo: '파', note: 'F4', freqHz: 349.23, colorHex: '#4CD964' }),
    Object.freeze({ index: 4, solfegeKo: '솔', note: 'G4', freqHz: 392.00, colorHex: '#3B9EFF' }),
    Object.freeze({ index: 5, solfegeKo: '라', note: 'A4', freqHz: 440.00, colorHex: '#5E60CE' }),
    Object.freeze({ index: 6, solfegeKo: '시', note: 'B4', freqHz: 493.88, colorHex: '#A55EEA' }),
    Object.freeze({ index: 7, solfegeKo: '높은도', note: 'C5', freqHz: 523.25, colorHex: '#FF6FD8' })
  ]);

  var RHYTHM_SONGS = Object.freeze([
    Object.freeze({
      id: 'twinkle_star',
      titleKo: '⭐ 작은 별',
      titleEn: 'Twinkle Star',
      notes: Object.freeze([0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0])
    }),
    Object.freeze({
      id: 'airplane',
      titleKo: '✈️ 비행기',
      titleEn: 'Airplane',
      notes: Object.freeze([2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4])
    }),
    Object.freeze({
      id: 'butterfly',
      titleKo: '🦋 나비야',
      titleEn: 'Butterfly',
      notes: Object.freeze([4, 2, 2, 3, 1, 1, 0, 1, 2, 3, 4, 4, 4])
    })
  ]);

  // Little Fox Style A-to-Z Phonics Alphabet Curriculum (26 Letters: Letter + Representative Sound + Word + Korean)
  var PHONICS_ALPHABET = Object.freeze([
    Object.freeze({ index: 0, letter: 'A', pair: 'Aa', soundEn: 'ah, ah', soundKo: '애, 애', wordEn: 'Apple', wordKo: '사과', emoji: '🍎', colorHex: '#FF4D5A', chantEn: 'A! ah, ah, Apple!', chantKo: '에이! 애, 애, 애플 사과!' }),
    Object.freeze({ index: 1, letter: 'B', pair: 'Bb', soundEn: 'buh, buh', soundKo: '브, 브', wordEn: 'Banana', wordKo: '바나나', emoji: '🍌', colorHex: '#FFB703', chantEn: 'B! buh, buh, Banana!', chantKo: '비! 브, 브, 바나나!' }),
    Object.freeze({ index: 2, letter: 'C', pair: 'Cc', soundEn: 'kuh, kuh', soundKo: '크, 크', wordEn: 'Car', wordKo: '자동차', emoji: '🚗', colorHex: '#FF8C2B', chantEn: 'C! kuh, kuh, Car!', chantKo: '씨! 크, 크, 카 자동차!' }),
    Object.freeze({ index: 3, letter: 'D', pair: 'Dd', soundEn: 'duh, duh', soundKo: '드, 드', wordEn: 'Dump Truck', wordKo: '덤프트럭', emoji: '🚚', colorHex: '#F59E0B', chantEn: 'D! duh, duh, Dump Truck!', chantKo: '디! 드, 드, 덤프트럭!' }),
    Object.freeze({ index: 4, letter: 'E', pair: 'Ee', soundEn: 'eh, eh', soundKo: '에, 에', wordEn: 'Elephant', wordKo: '코끼리', emoji: '🐘', colorHex: '#4CD964', chantEn: 'E! eh, eh, Elephant!', chantKo: '이! 에, 에, 엘리펀트 코끼리!' }),
    Object.freeze({ index: 5, letter: 'F', pair: 'Ff', soundEn: 'fff, fff', soundKo: '프, 프', wordEn: 'Fire Truck', wordKo: '소방차', emoji: '🚒', colorHex: '#E63946', chantEn: 'F! fff, fff, Fire Truck!', chantKo: '에프! 프, 프, 파이어트럭 소방차!' }),
    Object.freeze({ index: 6, letter: 'G', pair: 'Gg', soundEn: 'guh, guh', soundKo: '그, 그', wordEn: 'Grape', wordKo: '포도', emoji: '🍇', colorHex: '#A55EEA', chantEn: 'G! guh, guh, Grape!', chantKo: '쥐! 그, 그, 그레이프 포도!' }),
    Object.freeze({ index: 7, letter: 'H', pair: 'Hh', soundEn: 'huh, huh', soundKo: '흐, 흐', wordEn: 'Heart', wordKo: '하트', emoji: '❤️', colorHex: '#FF6B9D', chantEn: 'H! huh, huh, Heart!', chantKo: '에이치! 흐, 흐, 하트!' }),
    Object.freeze({ index: 8, letter: 'I', pair: 'Ii', soundEn: 'ih, ih', soundKo: '이, 이', wordEn: 'Ice Cream', wordKo: '아이스크림', emoji: '🍦', colorHex: '#38BDF8', chantEn: 'I! ih, ih, Ice Cream!', chantKo: '아이! 이, 이, 아이스크림!' }),
    Object.freeze({ index: 9, letter: 'J', pair: 'Jj', soundEn: 'juh, juh', soundKo: '즈, 즈', wordEn: 'Jet', wordKo: '제트기', emoji: '✈️', colorHex: '#3B9EFF', chantEn: 'J! juh, juh, Jet!', chantKo: '제이! 즈, 즈, 제트 비행기!' }),
    Object.freeze({ index: 10, letter: 'K', pair: 'Kk', soundEn: 'kuh, kuh', soundKo: '크, 크', wordEn: 'King', wordKo: '임금님', emoji: '👑', colorHex: '#FFD53D', chantEn: 'K! kuh, kuh, King!', chantKo: '케이! 크, 크, 킹 임금님!' }),
    Object.freeze({ index: 11, letter: 'L', pair: 'Ll', soundEn: 'lll, lll', soundKo: '을, 을', wordEn: 'Lupa', wordKo: '루파', emoji: '🦎', colorHex: '#FF7EB3', chantEn: 'L! lll, lll, Lupa!', chantKo: '엘! 을, 을, 루파!' }),
    Object.freeze({ index: 12, letter: 'M', pair: 'Mm', soundEn: 'mmm, mmm', soundKo: '음, 음', wordEn: 'Mossi', wordKo: '모시', emoji: '🐕', colorHex: '#10B981', chantEn: 'M! mmm, mmm, Mossi!', chantKo: '엠! 음, 음, 모시 강아지!' }),
    Object.freeze({ index: 13, letter: 'N', pair: 'Nn', soundEn: 'nnn, nnn', soundKo: '은, 은', wordEn: 'Note', wordKo: '음표', emoji: '🎵', colorHex: '#6366F1', chantEn: 'N! nnn, nnn, Note!', chantKo: '엔! 은, 은, 노트 음표!' }),
    Object.freeze({ index: 14, letter: 'O', pair: 'Oo', soundEn: 'ah, ah', soundKo: '오, 오', wordEn: 'Orange', wordKo: '오렌지', emoji: '🍊', colorHex: '#FF8C2B', chantEn: 'O! ah, ah, Orange!', chantKo: '오! 오, 오, 오렌지!' }),
    Object.freeze({ index: 15, letter: 'P', pair: 'Pp', soundEn: 'puh, puh', soundKo: '프, 프', wordEn: 'Police Car', wordKo: '경찰차', emoji: '🚓', colorHex: '#2563EB', chantEn: 'P! puh, puh, Police Car!', chantKo: '피! 프, 프, 폴리스카 경찰차!' }),
    Object.freeze({ index: 16, letter: 'Q', pair: 'Qq', soundEn: 'kwuh, kwuh', soundKo: '쿠, 쿠', wordEn: 'Queen', wordKo: '여왕님', emoji: '👸', colorHex: '#EC4899', chantEn: 'Q! kwuh, kwuh, Queen!', chantKo: '큐! 쿠, 쿠, 퀸 여왕님!' }),
    Object.freeze({ index: 17, letter: 'R', pair: 'Rr', soundEn: 'rrr, rrr', soundKo: '르, 르', wordEn: 'Rainbow', wordKo: '무지개', emoji: '🌈', colorHex: '#FF6FD8', chantEn: 'R! rrr, rrr, Rainbow!', chantKo: '알! 르, 르, 레인보우 무지개!' }),
    Object.freeze({ index: 18, letter: 'S', pair: 'Ss', soundEn: 'sss, sss', soundKo: '스, 스', wordEn: 'Strawberry', wordKo: '딸기', emoji: '🍓', colorHex: '#F43F5E', chantEn: 'S! sss, sss, Strawberry!', chantKo: '에스! 스, 스, 스트로베리 딸기!' }),
    Object.freeze({ index: 19, letter: 'T', pair: 'Tt', soundEn: 'tuh, tuh', soundKo: '트, 트', wordEn: 'Train', wordKo: '기차', emoji: '🚂', colorHex: '#14B8A6', chantEn: 'T! tuh, tuh, Train!', chantKo: '티! 트, 트, 트레인 기차!' }),
    Object.freeze({ index: 20, letter: 'U', pair: 'Uu', soundEn: 'uh, uh', soundKo: '어, 어', wordEn: 'Umbrella', wordKo: '우산', emoji: '☂️', colorHex: '#8B5CF6', chantEn: 'U! uh, uh, Umbrella!', chantKo: '유! 어, 어, 엄브렐라 우산!' }),
    Object.freeze({ index: 21, letter: 'V', pair: 'Vv', soundEn: 'vvv, vvv', soundKo: '브, 브', wordEn: 'Vroomy', wordKo: '부릉이', emoji: '🏎️', colorHex: '#EF4444', chantEn: 'V! vvv, vvv, Vroomy!', chantKo: '브이! 브, 브, 부릉이 자동차!' }),
    Object.freeze({ index: 22, letter: 'W', pair: 'Ww', soundEn: 'wuh, wuh', soundKo: '우, 우', wordEn: 'Wheel', wordKo: '바퀴', emoji: '🛞', colorHex: '#0EA5E9', chantEn: 'W! wuh, wuh, Wheel!', chantKo: '더블유! 우, 우, 휠 바퀴!' }),
    Object.freeze({ index: 23, letter: 'X', pair: 'Xx', soundEn: 'ks, ks', soundKo: '크스, 크스', wordEn: 'Xylophone', wordKo: '실로폰', emoji: '🎹', colorHex: '#F97316', chantEn: 'X! ks, ks, Xylophone!', chantKo: '엑스! 크스, 크스, 자일로폰 실로폰!' }),
    Object.freeze({ index: 24, letter: 'Y', pair: 'Yy', soundEn: 'yuh, yuh', soundKo: '이, 이', wordEn: 'Yellow', wordKo: '노란색', emoji: '💛', colorHex: '#EAB308', chantEn: 'Y! yuh, yuh, Yellow!', chantKo: '와이! 이, 이, 옐로우 노란색!' }),
    Object.freeze({ index: 25, letter: 'Z', pair: 'Zz', soundEn: 'zzz, zzz', soundKo: '즈, 즈', wordEn: 'Zoom', wordKo: '쌩쌩 질주', emoji: '⚡', colorHex: '#84CC16', chantEn: 'Z! zzz, zzz, Zoom!', chantKo: '지! 즈, 즈, 줌 쌩쌩 출발!' })
  ]);

  var STICKER_IDS = Object.freeze([
    'sticker_vroomy_red',
    'sticker_fire_truck',
    'sticker_police_car',
    'sticker_dump_truck',
    'sticker_rainbow_racer',
    'sticker_lupa_bubble',
    'sticker_mossi_smash',
    'sticker_bubble_sponge',
    'sticker_paint_palette',
    'sticker_golden_trophy',
    'sticker_fruit_fuel_pump',
    'sticker_happy_apple',
    'sticker_sunny_banana',
    'sticker_sweet_strawberry',
    'sticker_circle_wheel',
    'sticker_star_booster',
    'sticker_dokkaebi_creep',
    'sticker_dokkaebi_shy',
    'sticker_dokkaebi_king',
    'sticker_shadow_ender',
    'sticker_boo_ghost',
    'sticker_boo_ghost_shy',
    'sticker_dokkaebi_flame',
    'sticker_dokkaebi_egg',
    'sticker_spooky_spider',
    'sticker_spooky_bat',
    'sticker_spooky_pumpkin',
    'sticker_spooky_skeleton',
    'sticker_spooky_mummy',
    'sticker_spooky_skeleton_king',
    'sticker_magic_mirror',
    'sticker_red_trick_flame',
    'sticker_golden_club'
  ]);

  // Mobile Touch-First UX & Parental Gate Compatibility Constants
  var MAGNETIC_SNAP_RADIUS = 95;
  var GIANT_HITBOX_MIN_PX = 108;
  var HITBOX_EXPAND_MULTIPLIER = 1.3;
  var IDLE_FINGER_HINT_MS = 2500;
  var PARENTAL_GATE_HOLD_MS = 3000;
  var CARWASH_SCRUB_STEP = 25;
  var FUEL_MIN_TARGET = 1;
  var FUEL_MAX_TARGET = 5;
  var BRIDGE_SLOT_COUNT = 3;

  var VISUAL_EFFECTS = Object.freeze({
    GLOBAL_TOUCH_RIPPLE: 'global_touch_ripple',
    DRAG_RAINBOW_TRAIL: 'finger_drag_rainbow_trail',
    SQUASH_STRETCH_JELLY: 'squash_stretch_jelly',
    SIGNATURE_PARTICLE_VFX: 'signature_particle_vfx',
    CAMERA_SHAKE_ZOOM_PUNCH: 'camera_shake_zoom_punch',
    FLOATING_BOUNCE_POPUPS: 'floating_bounce_popups'
  });

  var XYLOPHONE_SOUND_MODES = Object.freeze(['xylophone', 'horn', 'animal']);

  var TOWN_PROP_IDS = Object.freeze([
    'sun',
    'cloud',
    'tree',
    'mole',
    'traffic_light',
    'mud_puddle',
    'water_puddle'
  ]);

  var STICKER_COMBO_IDS = Object.freeze([
    'car_ghost_ride',
    'dokkaebi_dance',
    'friend_eat_fruit',
    'fire_extinguish_flame',
    'egg_hatch_friend'
  ]);

  var ACTIONS = Object.freeze({
    SWITCH_MODE: 'SWITCH_MODE',
    TAP_WORLD: 'TAP_WORLD',
    POP_TOWN_BUBBLE: 'POP_TOWN_BUBBLE',
    TAP_CHARACTER: 'TAP_CHARACTER',
    SELECT_CAR_VARIANT: 'SELECT_CAR_VARIANT',
    COMPLETE_CAR_ASSEMBLY: 'COMPLETE_CAR_ASSEMBLY',
    SPLASH_MUD_PUDDLE: 'SPLASH_MUD_PUDDLE',
    SPLASH_WATER_PUDDLE: 'SPLASH_WATER_PUDDLE',
    TRIGGER_TOWN_PROP: 'TRIGGER_TOWN_PROP',
    USE_VEHICLE_ACTION: 'USE_VEHICLE_ACTION',
    TRIGGER_STICKER_COMBO: 'TRIGGER_STICKER_COMBO',
    HYDRATE_WORLD_STATE: 'HYDRATE_WORLD_STATE',
    SCRUB_CAR_MUD: 'SCRUB_CAR_MUD',
    RINSE_CAR_FOAM: 'RINSE_CAR_FOAM',
    APPLY_CAR_PAINT: 'APPLY_CAR_PAINT',
    ADD_CAR_DECAL: 'ADD_CAR_DECAL',
    RESET_CARWASH: 'RESET_CARWASH',
    ADD_FUEL_ITEM: 'ADD_FUEL_ITEM',
    NEXT_FUEL_MISSION: 'NEXT_FUEL_MISSION',
    TRY_SNAP_SHAPE: 'TRY_SNAP_SHAPE',
    SMASH_BLOCK_TOWER: 'SMASH_BLOCK_TOWER',
    RESET_BRIDGE_ROUND: 'RESET_BRIDGE_ROUND',
    PLAY_XYLOPHONE_NOTE: 'PLAY_XYLOPHONE_NOTE',
    SET_XYLOPHONE_SOUND_MODE: 'SET_XYLOPHONE_SOUND_MODE',
    PLAY_PHONICS_LETTER: 'PLAY_PHONICS_LETTER',
    SELECT_RHYTHM_SONG: 'SELECT_RHYTHM_SONG',
    OPEN_GIFT_STICKER: 'OPEN_GIFT_STICKER',
    TAP_STICKER: 'TAP_STICKER',
    OPEN_STICKER_BOOK: 'OPEN_STICKER_BOOK',
    CLOSE_STICKER_BOOK: 'CLOSE_STICKER_BOOK',
    HOLD_PARENTAL_GATE: 'HOLD_PARENTAL_GATE',
    CLOSE_PARENTAL_REPORT: 'CLOSE_PARENTAL_REPORT'
  });

  function isFiniteNumber(value) {
    return typeof value === 'number' && Number.isFinite(value);
  }

  function clamp(value, min, max) {
    if (!isFiniteNumber(value)) return min;
    if (value < min) return min;
    if (value > max) return max;
    return value;
  }

  function calculateDistance(x1, y1, x2, y2) {
    if (!isFiniteNumber(x1) || !isFiniteNumber(y1) || !isFiniteNumber(x2) || !isFiniteNumber(y2)) {
      return Infinity;
    }
    var dx = x2 - x1;
    var dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function isWithinMagneticSnapRadius(x1, y1, x2, y2, radius) {
    var effectiveRadius = isFiniteNumber(radius) && radius > 0 ? radius : MAGNETIC_SNAP_RADIUS;
    return calculateDistance(x1, y1, x2, y2) <= effectiveRadius;
  }

  function computeMagneticSnap(dragPos, targetSlot, options) {
    var opts = options || {};
    var radius = isFiniteNumber(opts.radius) && opts.radius > 0 ? opts.radius : MAGNETIC_SNAP_RADIUS;
    if (!dragPos || !targetSlot) {
      return { snapped: false, distance: Infinity, reason: 'missing_coords' };
    }
    if (opts.tapAssist === true) {
      return {
        snapped: true,
        distance: 0,
        snapX: targetSlot.x,
        snapY: targetSlot.y,
        reason: 'tap_assist'
      };
    }
    var dist = calculateDistance(dragPos.x, dragPos.y, targetSlot.x, targetSlot.y);
    var snapped = dist <= radius;
    return {
      snapped: snapped,
      distance: dist,
      snapX: snapped ? targetSlot.x : dragPos.x,
      snapY: snapped ? targetSlot.y : dragPos.y,
      reason: snapped ? 'magnetic_radius' : 'out_of_radius'
    };
  }

  function resolveMixedColor(existingPrimaries, incomingColor) {
    var set = {};
    var list = Array.isArray(existingPrimaries) ? existingPrimaries : [];
    for (var i = 0; i < list.length; i++) {
      if (PRIMARY_COLORS.indexOf(list[i]) !== -1) {
        set[list[i]] = true;
      }
    }
    if (PRIMARY_COLORS.indexOf(incomingColor) !== -1) {
      set[incomingColor] = true;
    }
    var active = Object.keys(set).sort();
    if (active.length === 0) {
      return {
        primaries: [],
        mixedColor: ALL_PAINT_COLORS.indexOf(incomingColor) !== -1 ? incomingColor : 'red'
      };
    }
    var signature = active.join('+');
    var mixedColor = COLOR_MIX_TABLE[signature] || active[0];
    return {
      primaries: active,
      mixedColor: mixedColor
    };
  }

  function normalizeCarVariant(variantId) {
    if (variantId === 'sports_red') return CAR_VARIANTS.RED_SPORT;
    if (CAR_VARIANT_IDS.indexOf(variantId) !== -1) return variantId;
    return CAR_VARIANTS.RED_SPORT;
  }

  function createDefaultBridgeSlots() {
    return [
      { slotId: 'slot_0', expectedShape: 'circle', x: 342, y: 196, filled: false, snappedShape: null },
      { slotId: 'slot_1', expectedShape: 'triangle', x: 480, y: 196, filled: false, snappedShape: null },
      { slotId: 'slot_2', expectedShape: 'square', x: 618, y: 196, filled: false, snappedShape: null }
    ];
  }

  function createInitialStateSchema() {
    return {
      mode: MODES.TOWN_HUB,
      selectedCarVariant: CAR_VARIANTS.RED_SPORT,
      carPosition: { x: 480, y: 340 },
      stars: 0,
      focusGauge: 100,
      stepCount: 0,
      characterStats: {
        lupa: { taps: 0, affinity: 0 },
        mossi: { taps: 0, affinity: 0 },
        vroomy: { taps: 0, affinity: 0 }
      },
      carwash: {
        mudLevel: 100,
        foamLevel: 0,
        isClean: false,
        hasCustomPaint: false,
        appliedPrimaries: [],
        paintColor: 'red',
        decals: [],
        washCycles: 0
      },
      fuelStation: {
        targetNumber: 3,
        currentCount: 0,
        addedFruits: [],
        fuelMissionCleared: false,
        roundsCleared: 0
      },
      shapeBridge: {
        slots: createDefaultBridgeSlots(),
        snappedCount: 0,
        bridgeComplete: false,
        towerIntact: true,
        towerSmashedCount: 0
      },
      xylophone: {
        lastNoteIndex: null,
        notesPlayed: 0,
        activeSongId: 'twinkle_star',
        songProgress: 0,
        soundMode: 'xylophone'
      },
      townWorld: {
        returnMode: null,
        propTaps: 0,
        mudSplashes: 0,
        waterSplashes: 0,
        vehicleActionsUsed: 0,
        stickerCombosTriggered: 0,
        trafficLightGreen: true
      },
      unlockedStickers: [],
      stickerBookOpen: false,
      parentalReportOpen: false,
      eduMetrics: {
        artColorScore: 0,
        mathCountScore: 0,
        shapeLogicScore: 0,
        bilingualWords: 0,
        fineMotorTaps: 0
      },
      lastEvent: {
        type: 'INIT',
        effect: VISUAL_EFFECTS.GLOBAL_TOUCH_RIPPLE,
        voiceKey: 'red_car',
        messageEn: 'Vroom Vroom! Welcome to Car Town!',
        messageKo: '부릉부릉! 카 타운에 온 걸 환영해!',
        timestamp: 0
      }
    };
  }

  function validateStateInvariants(state) {
    var errors = [];
    if (!state || typeof state !== 'object') {
      return { valid: false, errors: ['State must be a non-null object'] };
    }
    if (MODE_LIST.indexOf(state.mode) === -1) {
      errors.push('Invalid mode: ' + String(state.mode));
    }
    if (CAR_VARIANT_IDS.indexOf(state.selectedCarVariant) === -1) {
      errors.push('Invalid selectedCarVariant: ' + String(state.selectedCarVariant));
    }
    if (!state.carPosition || !isFiniteNumber(state.carPosition.x) || !isFiniteNumber(state.carPosition.y)) {
      errors.push('Invalid carPosition coordinates');
    }
    if (!isFiniteNumber(state.stars) || state.stars < 0) {
      errors.push('stars must be a finite number >= 0');
    }
    if (!isFiniteNumber(state.focusGauge) || state.focusGauge < 0 || state.focusGauge > 100) {
      errors.push('focusGauge must be between 0 and 100');
    }
    if (!isFiniteNumber(state.stepCount) || state.stepCount < 0) {
      errors.push('stepCount must be a finite number >= 0');
    }
    if (!state.carwash || typeof state.carwash !== 'object') {
      errors.push('Missing carwash state');
    } else {
      if (!isFiniteNumber(state.carwash.mudLevel) || state.carwash.mudLevel < 0 || state.carwash.mudLevel > 100) {
        errors.push('carwash.mudLevel must be between 0 and 100');
      }
      if (!isFiniteNumber(state.carwash.foamLevel) || state.carwash.foamLevel < 0 || state.carwash.foamLevel > 100) {
        errors.push('carwash.foamLevel must be between 0 and 100');
      }
      if (ALL_PAINT_COLORS.indexOf(state.carwash.paintColor) === -1) {
        errors.push('Invalid carwash.paintColor: ' + String(state.carwash.paintColor));
      }
      if (!Array.isArray(state.carwash.appliedPrimaries)) {
        errors.push('carwash.appliedPrimaries must be an array');
      }
    }
    if (!state.fuelStation || typeof state.fuelStation !== 'object') {
      errors.push('Missing fuelStation state');
    } else {
      if (
        !isFiniteNumber(state.fuelStation.targetNumber) ||
        state.fuelStation.targetNumber < FUEL_MIN_TARGET ||
        state.fuelStation.targetNumber > FUEL_MAX_TARGET
      ) {
        errors.push('fuelStation.targetNumber must be within 1..5');
      }
      if (!isFiniteNumber(state.fuelStation.currentCount) || state.fuelStation.currentCount < 0) {
        errors.push('fuelStation.currentCount must be >= 0');
      }
      if (typeof state.fuelStation.fuelMissionCleared !== 'boolean') {
        errors.push('fuelStation.fuelMissionCleared must be boolean');
      }
    }
    if (!state.shapeBridge || typeof state.shapeBridge !== 'object') {
      errors.push('Missing shapeBridge state');
    } else {
      if (!Array.isArray(state.shapeBridge.slots) || state.shapeBridge.slots.length !== BRIDGE_SLOT_COUNT) {
        errors.push('shapeBridge.slots must contain exactly 3 slots');
      }
      if (!isFiniteNumber(state.shapeBridge.snappedCount) || state.shapeBridge.snappedCount < 0) {
        errors.push('shapeBridge.snappedCount must be >= 0');
      }
    }
    if (!state.xylophone || typeof state.xylophone !== 'object') {
      errors.push('Missing xylophone state');
    } else {
      if (XYLOPHONE_SOUND_MODES.indexOf(state.xylophone.soundMode) === -1) {
        errors.push('Invalid xylophone.soundMode: ' + String(state.xylophone.soundMode));
      }
    }
    if (!state.townWorld || typeof state.townWorld !== 'object') {
      errors.push('Missing townWorld state');
    } else {
      if (state.townWorld.returnMode !== null && MODE_LIST.indexOf(state.townWorld.returnMode) === -1) {
        errors.push('Invalid townWorld.returnMode: ' + String(state.townWorld.returnMode));
      }
      var twNumeric = ['propTaps', 'mudSplashes', 'waterSplashes', 'vehicleActionsUsed', 'stickerCombosTriggered'];
      for (var twi = 0; twi < twNumeric.length; twi++) {
        var twk = twNumeric[twi];
        if (!isFiniteNumber(state.townWorld[twk]) || state.townWorld[twk] < 0) {
          errors.push('townWorld.' + twk + ' must be finite >= 0');
        }
      }
      if (typeof state.townWorld.trafficLightGreen !== 'boolean') {
        errors.push('townWorld.trafficLightGreen must be boolean');
      }
    }
    if (typeof state.parentalReportOpen !== 'boolean') {
      errors.push('parentalReportOpen must be boolean');
    }
    if (typeof state.stickerBookOpen !== 'boolean') {
      errors.push('stickerBookOpen must be boolean');
    }
    if (!Array.isArray(state.unlockedStickers)) {
      errors.push('unlockedStickers must be an array');
    } else {
      var seenStickers = {};
      for (var i = 0; i < state.unlockedStickers.length; i++) {
        var sid = state.unlockedStickers[i];
        if (STICKER_IDS.indexOf(sid) === -1) {
          errors.push('Unknown sticker ID: ' + String(sid));
        } else if (seenStickers[sid]) {
          errors.push('Duplicate sticker ID: ' + String(sid));
        }
        seenStickers[sid] = true;
      }
    }
    if (!state.eduMetrics || typeof state.eduMetrics !== 'object') {
      errors.push('Missing eduMetrics');
    } else {
      var metricKeys = ['artColorScore', 'mathCountScore', 'shapeLogicScore', 'bilingualWords', 'fineMotorTaps'];
      for (var m = 0; m < metricKeys.length; m++) {
        var mk = metricKeys[m];
        if (!isFiniteNumber(state.eduMetrics[mk]) || state.eduMetrics[mk] < 0) {
          errors.push('eduMetrics.' + mk + ' must be finite >= 0');
        }
      }
    }
    return {
      valid: errors.length === 0,
      errors: errors
    };
  }

  function assertStateInvariants(state) {
    var result = validateStateInvariants(state);
    if (!result.valid) {
      throw new Error('State invariant violation: ' + result.errors.join('; '));
    }
    return true;
  }

  return {
    MODES: MODES,
    MODE_LIST: MODE_LIST,
    CHARACTER_IDS: CHARACTER_IDS,
    CAR_VARIANTS: CAR_VARIANTS,
    CAR_VARIANT_IDS: CAR_VARIANT_IDS,
    CAR_VARIANT_SPRITE_FRAMES: CAR_VARIANT_SPRITE_FRAMES,
    PRIMARY_COLORS: PRIMARY_COLORS,
    ALL_PAINT_COLORS: ALL_PAINT_COLORS,
    COLOR_MIX_TABLE: COLOR_MIX_TABLE,
    FUEL_FRUITS: FUEL_FRUITS,
    BRIDGE_SHAPES: BRIDGE_SHAPES,
    XYLOPHONE_NOTES: XYLOPHONE_NOTES,
    RHYTHM_SONGS: RHYTHM_SONGS,
    XYLOPHONE_SOUND_MODES: XYLOPHONE_SOUND_MODES,
    TOWN_PROP_IDS: TOWN_PROP_IDS,
    STICKER_COMBO_IDS: STICKER_COMBO_IDS,
    PHONICS_ALPHABET: PHONICS_ALPHABET,
    STICKER_IDS: STICKER_IDS,
    MAGNETIC_SNAP_RADIUS: MAGNETIC_SNAP_RADIUS,
    GIANT_HITBOX_MIN_PX: GIANT_HITBOX_MIN_PX,
    HITBOX_EXPAND_MULTIPLIER: HITBOX_EXPAND_MULTIPLIER,
    IDLE_FINGER_HINT_MS: IDLE_FINGER_HINT_MS,
    PARENTAL_GATE_HOLD_MS: PARENTAL_GATE_HOLD_MS,
    CARWASH_SCRUB_STEP: CARWASH_SCRUB_STEP,
    FUEL_MIN_TARGET: FUEL_MIN_TARGET,
    FUEL_MAX_TARGET: FUEL_MAX_TARGET,
    BRIDGE_SLOT_COUNT: BRIDGE_SLOT_COUNT,
    VISUAL_EFFECTS: VISUAL_EFFECTS,
    ACTIONS: ACTIONS,
    clamp: clamp,
    calculateDistance: calculateDistance,
    isWithinMagneticSnapRadius: isWithinMagneticSnapRadius,
    computeMagneticSnap: computeMagneticSnap,
    resolveMixedColor: resolveMixedColor,
    normalizeCarVariant: normalizeCarVariant,
    createDefaultBridgeSlots: createDefaultBridgeSlots,
    createInitialStateSchema: createInitialStateSchema,
    validateStateInvariants: validateStateInvariants,
    assertStateInvariants: assertStateInvariants
  };
});
