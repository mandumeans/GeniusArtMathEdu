/**
 * GeniusArtMathEdu (G.A.M.E.) — Pure Deterministic Playlearning State Machine Engine
 * Zero-DOM dependency. Works identically in Node.js (CommonJS) and Browser (window.GameEngine).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    var types = require('./types.js');
    module.exports = factory(types);
  } else {
    root.GameEngine = factory(root.GameTypes);
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function (GameTypes) {
  'use strict';

  if (!GameTypes) {
    throw new Error('GameTypes module is required before initializing GameEngine.');
  }

  var MODES = GameTypes.MODES;
  var MODE_LIST = GameTypes.MODE_LIST;
  var CHARACTER_IDS = GameTypes.CHARACTER_IDS;
  var CAR_VARIANTS = GameTypes.CAR_VARIANTS;
  var CAR_VARIANT_IDS = GameTypes.CAR_VARIANT_IDS;
  var FUEL_FRUITS = GameTypes.FUEL_FRUITS;
  var BRIDGE_SHAPES = GameTypes.BRIDGE_SHAPES;
  var XYLOPHONE_NOTES = GameTypes.XYLOPHONE_NOTES;
  var PHONICS_ALPHABET = GameTypes.PHONICS_ALPHABET || [];
  var STICKER_IDS = GameTypes.STICKER_IDS;
  var MAGNETIC_SNAP_RADIUS = GameTypes.MAGNETIC_SNAP_RADIUS;
  var PARENTAL_GATE_HOLD_MS = GameTypes.PARENTAL_GATE_HOLD_MS;
  var CARWASH_SCRUB_STEP = GameTypes.CARWASH_SCRUB_STEP;
  var FUEL_MIN_TARGET = GameTypes.FUEL_MIN_TARGET;
  var FUEL_MAX_TARGET = GameTypes.FUEL_MAX_TARGET;
  var BRIDGE_SLOT_COUNT = GameTypes.BRIDGE_SLOT_COUNT;
  var VISUAL_EFFECTS = GameTypes.VISUAL_EFFECTS;
  var ACTIONS = GameTypes.ACTIONS;

  var COLOR_VOICE_MAP = Object.freeze({
    red: { voiceKey: 'color_red', en: 'Red! Bright Red Car!', ko: '빨간색! 멋진 빨간 자동차!' },
    yellow: { voiceKey: 'color_yellow', en: 'Yellow! Sunny Yellow Car!', ko: '노란색! 반짝반짝 노란 자동차!' },
    blue: { voiceKey: 'color_blue', en: 'Blue! Cool Blue Car!', ko: '파란색! 시원한 파란 자동차!' },
    orange: { voiceKey: 'color_orange', en: 'Orange! Red and Yellow make Orange!', ko: '주황색! 빨강이랑 노랑이 만나 주황색이 됐어요!' },
    green: { voiceKey: 'color_green', en: 'Green! Yellow and Blue make Green!', ko: '초록색! 노랑이랑 파랑이 만나 초록색이 됐어요!' },
    purple: { voiceKey: 'color_purple', en: 'Purple! Red and Blue make Purple!', ko: '보라색! 빨강이랑 파랑이 만나 보라색이 됐어요!' },
    rainbow: { voiceKey: 'color_rainbow', en: 'Rainbow! Special Rainbow Vroomy!', ko: '무지개색! 우와~ 무지개 스페셜 부릉이 완성!' }
  });

  var CAR_VOICE_MAP = Object.freeze({
    red_sport: { voiceKey: 'red_car', en: 'Red Car! Vroom Vroom!', ko: '빨간 스포츠카 부릉이 출발!' },
    fire_truck: { voiceKey: 'fire_truck', en: 'Fire Truck! Wee-oo Wee-oo!', ko: '용감한 소방차 삐뽀삐뽀 출동!' },
    police_car: { voiceKey: 'police_car', en: 'Police Car! To the rescue!', ko: '폴리 경찰차 위잉위잉 출동!' },
    dump_truck: { voiceKey: 'dump_truck', en: 'Dump Truck! Mighty power!', ko: '힘센 덤프트럭 영차영차!' },
    rainbow_racer: { voiceKey: 'rainbow_car', en: 'Rainbow Car! Super turbo!', ko: '반짝반짝 무지개 레이서 슝~!' }
  });

  var COUNT_VOICE_MAP = Object.freeze({
    1: { voiceKey: 'count_1', en: 'One! One Fruit Fuel!', ko: '하나! 과일 연료 하나 꿀꺽!' },
    2: { voiceKey: 'count_2', en: 'Two! Two Fruit Fuels!', ko: '둘! 과일 연료 둘 꿀꺽!' },
    3: { voiceKey: 'count_3', en: 'Three! Three Fruit Fuels!', ko: '셋! 과일 연료 셋 꿀꺽!' },
    4: { voiceKey: 'count_4', en: 'Four! Four Fruit Fuels!', ko: '넷! 과일 연료 넷 꿀꺽!' },
    5: { voiceKey: 'count_5', en: 'Five! Full Tank! Let\'s Go!', ko: '다섯! 에너지 풀충전 부릉 출발!' }
  });

  var SHAPE_VOICE_MAP = Object.freeze({
    circle: { voiceKey: 'shape_circle', en: 'Circle! Round wheel block!', ko: '동그라미! 둥근 바퀴 블록 착!' },
    triangle: { voiceKey: 'shape_triangle', en: 'Triangle! Road sign block!', ko: '세모! 멋진 표지판 블록 착!' },
    square: { voiceKey: 'shape_square', en: 'Square! Strong bridge block!', ko: '네모! 튼튼한 다리 블록 착!' },
    star: { voiceKey: 'shape_star', en: 'Star! Sparkling booster block!', ko: '별! 반짝반짝 부스터 블록 착!' }
  });

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function safeRandom(rng) {
    if (typeof rng === 'function') {
      var val = rng();
      if (typeof val === 'number' && Number.isFinite(val)) {
        return Math.max(0, Math.min(0.999999, val));
      }
    }
    return Math.random();
  }

  function unlockNextSticker(state, preferredId) {
    if (preferredId && STICKER_IDS.indexOf(preferredId) !== -1) {
      if (state.unlockedStickers.indexOf(preferredId) === -1) {
        state.unlockedStickers.push(preferredId);
        return preferredId;
      }
    }
    for (var i = 0; i < STICKER_IDS.length; i++) {
      var candidate = STICKER_IDS[i];
      if (state.unlockedStickers.indexOf(candidate) === -1) {
        state.unlockedStickers.push(candidate);
        return candidate;
      }
    }
    return STICKER_IDS[state.stepCount % STICKER_IDS.length];
  }

  function createBridgeRoundSlots(roundIndex) {
    var r = typeof roundIndex === 'number' && Number.isFinite(roundIndex) ? Math.max(0, Math.floor(roundIndex)) : 0;
    var xs = [300, 460, 620];
    var slots = [];
    for (var i = 0; i < BRIDGE_SLOT_COUNT; i++) {
      var shapeId = BRIDGE_SHAPES[(r + i) % BRIDGE_SHAPES.length];
      slots.push({
        slotId: 'slot_' + i,
        expectedShape: shapeId,
        x: xs[i],
        y: 340,
        filled: false,
        snappedShape: null
      });
    }
    return slots;
  }

  function createInitialState(customOverrides) {
    var base = GameTypes.createInitialStateSchema();
    base.shapeBridge.slots = createBridgeRoundSlots(0);
    if (customOverrides && typeof customOverrides === 'object') {
      var keys = Object.keys(customOverrides);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (k in base) {
          base[k] = deepClone(customOverrides[k]);
        }
      }
    }
    GameTypes.assertStateInvariants(base);
    return base;
  }

  function setLastEvent(state, type, effect, voiceKey, messageEn, messageKo, extra) {
    state.lastEvent = {
      type: type,
      effect: effect || VISUAL_EFFECTS.GLOBAL_TOUCH_RIPPLE,
      voiceKey: voiceKey || 'red_car',
      messageEn: messageEn || 'Vroom Vroom!',
      messageKo: messageKo || '부릉부릉!',
      extra: extra || null,
      timestamp: state.stepCount
    };
  }

  function dispatch(prevState, action, rng) {
    var state = prevState ? deepClone(prevState) : createInitialState();
    if (!action || typeof action !== 'object' || typeof action.type !== 'string') {
      return state;
    }

    var payload = action.payload && typeof action.payload === 'object' ? action.payload : action;
    state.stepCount += 1;
    state.focusGauge = 100;
    state.eduMetrics.fineMotorTaps += 1;

    switch (action.type) {
      case ACTIONS.SWITCH_MODE: {
        var nextMode = payload.mode;
        if (MODE_LIST.indexOf(nextMode) !== -1) {
          state.mode = nextMode;
          setLastEvent(
            state,
            ACTIONS.SWITCH_MODE,
            VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
            'red_car',
            'Let\'s play in ' + nextMode + '!',
            '신나는 놀이 모드로 출발 부릉부릉!',
            { mode: nextMode }
          );
        }
        break;
      }

      case ACTIONS.TAP_WORLD:
      case ACTIONS.POP_TOWN_BUBBLE: {
        var tx = typeof payload.x === 'number' && Number.isFinite(payload.x) ? GameTypes.clamp(payload.x, 60, 900) : 480;
        var ty = typeof payload.y === 'number' && Number.isFinite(payload.y) ? GameTypes.clamp(payload.y, 120, 460) : 340;
        state.carPosition = { x: tx, y: ty };
        state.stars += 1;
        state.eduMetrics.bilingualWords += 1;
        var bubbleWord = payload.voiceKey || 'red_car';
        setLastEvent(
          state,
          action.type,
          VISUAL_EFFECTS.GLOBAL_TOUCH_RIPPLE,
          bubbleWord,
          'Vroom Vroom! Pop!',
          '부릉부릉! 팡팡 터졌어요!',
          { x: tx, y: ty }
        );
        break;
      }

      case ACTIONS.TAP_CHARACTER: {
        var charId = payload.characterId || payload.id || 'vroomy';
        if (CHARACTER_IDS.indexOf(charId) === -1) {
          charId = 'vroomy';
        }
        if (!state.characterStats[charId]) {
          state.characterStats[charId] = { taps: 0, affinity: 0 };
        }
        state.characterStats[charId].taps += 1;
        state.characterStats[charId].affinity += 5;
        state.stars += 1;
        state.eduMetrics.bilingualWords += 1;

        if (charId === 'lupa') {
          state.eduMetrics.artColorScore += 2;
          unlockNextSticker(state, 'sticker_lupa_bubble');
          setLastEvent(
            state,
            ACTIONS.TAP_CHARACTER,
            VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
            'friend_lupa',
            'Lupa! Rainbow bubbles!',
            '핑크 루파 꺄르르~ 무지개 비눗방울!'
          );
        } else if (charId === 'mossi') {
          state.eduMetrics.shapeLogicScore += 2;
          unlockNextSticker(state, 'sticker_mossi_smash');
          setLastEvent(
            state,
            ACTIONS.TAP_CHARACTER,
            VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
            'friend_mossi',
            'Mossi! Woof woof let\'s go!',
            '신나는 강아지 모시 멍멍! 함께 달리자!'
          );
        } else {
          state.eduMetrics.mathCountScore += 2;
          unlockNextSticker(state, 'sticker_vroomy_red');
          var carVoice = CAR_VOICE_MAP[state.selectedCarVariant] || CAR_VOICE_MAP.red_sport;
          setLastEvent(
            state,
            ACTIONS.TAP_CHARACTER,
            VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
            carVoice.voiceKey,
            carVoice.en,
            carVoice.ko
          );
        }
        break;
      }

      case ACTIONS.SELECT_CAR_VARIANT: {
        var rawVariant = payload.variant || payload.carVariant || payload.id;
        var variant = GameTypes.normalizeCarVariant(rawVariant);
        state.selectedCarVariant = variant;
        if (variant !== CAR_VARIANTS.RAINBOW_RACER) {
          state.carwash.baseVariant = variant;
        }
        if (payload.keepPaint !== true) {
          state.carwash.hasCustomPaint = false;
          state.carwash.appliedPrimaries = [];
          state.carwash.paintColor = 'red';
        }
        state.stars += 1;
        state.eduMetrics.bilingualWords += 1;

        var variantStickerMap = {
          red_sport: 'sticker_vroomy_red',
          fire_truck: 'sticker_fire_truck',
          police_car: 'sticker_police_car',
          dump_truck: 'sticker_dump_truck',
          rainbow_racer: 'sticker_rainbow_racer'
        };
        unlockNextSticker(state, variantStickerMap[variant]);

        var vInfo = CAR_VOICE_MAP[variant] || CAR_VOICE_MAP.red_sport;
        setLastEvent(
          state,
          ACTIONS.SELECT_CAR_VARIANT,
          VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX,
          vInfo.voiceKey,
          vInfo.en,
          vInfo.ko,
          { variant: variant, keepPaint: payload.keepPaint === true }
        );
        break;
      }

      case ACTIONS.COMPLETE_CAR_ASSEMBLY: {
        var asmRaw = payload.variant || payload.carVariant || payload.id || state.selectedCarVariant;
        var asmVariant = GameTypes.normalizeCarVariant(asmRaw);
        state.selectedCarVariant = asmVariant;
        if (asmVariant !== CAR_VARIANTS.RAINBOW_RACER) {
          state.carwash.baseVariant = asmVariant;
        }
        state.carwash.mudLevel = 0;
        state.carwash.foamLevel = 0;
        state.carwash.isClean = true;
        state.stars += 3;
        state.eduMetrics.shapeLogicScore += 6;
        state.eduMetrics.bilingualWords += 1;

        var asmStickerMap = {
          red_sport: 'sticker_vroomy_red',
          fire_truck: 'sticker_fire_truck',
          police_car: 'sticker_police_car',
          dump_truck: 'sticker_dump_truck',
          rainbow_racer: 'sticker_rainbow_racer'
        };
        unlockNextSticker(state, asmStickerMap[asmVariant]);

        var asmInfo = CAR_VOICE_MAP[asmVariant] || CAR_VOICE_MAP.red_sport;
        setLastEvent(
          state,
          ACTIONS.COMPLETE_CAR_ASSEMBLY,
          VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX,
          asmInfo.voiceKey,
          asmInfo.en + ' Assembled!',
          asmInfo.ko + ' 조립 완료! 타운에서 타 볼까!',
          { variant: asmVariant }
        );
        break;
      }

      case ACTIONS.SPLASH_MUD_PUDDLE: {
        var mudAdd = typeof payload.amount === 'number' && Number.isFinite(payload.amount) && payload.amount > 0
          ? payload.amount
          : 35;
        state.carwash.mudLevel = GameTypes.clamp(state.carwash.mudLevel + mudAdd, 0, 100);
        state.carwash.isClean = state.carwash.mudLevel === 0;
        state.townWorld.mudSplashes += 1;
        state.stars += 1;
        state.eduMetrics.bilingualWords += 1;
        setLastEvent(
          state,
          ACTIONS.SPLASH_MUD_PUDDLE,
          VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX,
          'red_car',
          'Splat! Muddy puddle splash!',
          '첨벙! 진흙탕에 첨벙! 부릉이에 진흙이 묻었어요!',
          { mudLevel: state.carwash.mudLevel }
        );
        break;
      }

      case ACTIONS.SPLASH_WATER_PUDDLE: {
        var waterClean = typeof payload.amount === 'number' && Number.isFinite(payload.amount) && payload.amount > 0
          ? payload.amount
          : 35;
        state.carwash.mudLevel = GameTypes.clamp(state.carwash.mudLevel - waterClean, 0, 100);
        state.carwash.isClean = state.carwash.mudLevel === 0;
        state.townWorld.waterSplashes += 1;
        state.stars += 1;
        state.eduMetrics.artColorScore += 1;
        state.eduMetrics.bilingualWords += 1;
        setLastEvent(
          state,
          ACTIONS.SPLASH_WATER_PUDDLE,
          VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX,
          'color_blue',
          'Splash! Sparkling water puddle!',
          state.carwash.isClean ? '첨벙첨벙! 물웅덩이에서 반짝반짝 깨끗해졌어요!' : '첨벙! 시원한 물이 튀며 진흙이 씻겨 내려가요!',
          { mudLevel: state.carwash.mudLevel, isClean: state.carwash.isClean }
        );
        break;
      }

      case ACTIONS.TRIGGER_TOWN_PROP: {
        var propId = typeof payload.prop === 'string' ? payload.prop : (typeof payload.propId === 'string' ? payload.propId : 'sun');
        state.townWorld.propTaps += 1;
        state.stars += 1;
        state.eduMetrics.bilingualWords += 1;

        var propVoice = 'shape_star';
        var propEn = 'Sparkle! Fun town surprise!';
        var propKo = '반짝반짝! 즐거운 타운 깜짝 놀이!';

        if (propId === 'cloud') {
          state.carwash.mudLevel = GameTypes.clamp(state.carwash.mudLevel - 50, 0, 100);
          state.carwash.isClean = state.carwash.mudLevel === 0;
          state.eduMetrics.artColorScore += 2;
          propVoice = 'color_blue';
          propEn = 'Rain Cloud! Shower wash!';
          propKo = '보슬보슬 비구름! 빗방울 세차 시원해!';
        } else if (propId === 'sun') {
          propVoice = 'color_yellow';
          propEn = 'Sunny Sun! Twinkle twinkle!';
          propKo = '방긋방긋 황금 해님! 반짝 별 선물!';
        } else if (propId === 'tree') {
          state.eduMetrics.mathCountScore += 1;
          propVoice = 'count_1';
          propEn = 'Apple Tree! Shake shake fruit!';
          propKo = '흔들흔들 사과나무! 맛있는 사과가 톡!';
        } else if (propId === 'mole') {
          propVoice = 'friend_mossi';
          propEn = 'Peek-a-boo Mole!';
          propKo = '까꿍! 땅속 두더지 친구 안녕!';
        } else if (propId === 'traffic_light') {
          state.townWorld.trafficLightGreen = !state.townWorld.trafficLightGreen;
          state.eduMetrics.shapeLogicScore += 1;
          propVoice = state.townWorld.trafficLightGreen ? 'color_green' : 'color_red';
          propEn = state.townWorld.trafficLightGreen ? 'Green Light! Go Vroomy!' : 'Red Light! Stop gently!';
          propKo = state.townWorld.trafficLightGreen ? '초록불! 씽씽 출발!' : '빨간불! 잠깐 멈춰요!';
        } else if (propId === 'mud_puddle') {
          state.carwash.mudLevel = GameTypes.clamp(state.carwash.mudLevel + 35, 0, 100);
          state.carwash.isClean = state.carwash.mudLevel === 0;
          state.townWorld.mudSplashes += 1;
          propVoice = 'red_car';
          propEn = 'Splat! Mud puddle!';
          propKo = '첨벙! 진흙탕 웅덩이!';
        } else if (propId === 'water_puddle') {
          state.carwash.mudLevel = GameTypes.clamp(state.carwash.mudLevel - 35, 0, 100);
          state.carwash.isClean = state.carwash.mudLevel === 0;
          state.townWorld.waterSplashes += 1;
          propVoice = 'color_blue';
          propEn = 'Splash! Water puddle!';
          propKo = '첨벙! 시원한 물웅덩이!';
        }

        setLastEvent(
          state,
          ACTIONS.TRIGGER_TOWN_PROP,
          VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
          propVoice,
          propEn,
          propKo,
          { prop: propId, trafficLightGreen: state.townWorld.trafficLightGreen, mudLevel: state.carwash.mudLevel }
        );
        break;
      }

      case ACTIONS.USE_VEHICLE_ACTION: {
        var actVariant = GameTypes.normalizeCarVariant(payload.variant || state.selectedCarVariant);
        state.townWorld.vehicleActionsUsed += 1;
        state.stars += 1;
        state.eduMetrics.bilingualWords += 1;

        var actVoice = 'red_car';
        var actEn = 'Vroom! Special Turbo Jump!';
        var actKo = '부릉! 신나는 점프 트릭!';

        if (actVariant === CAR_VARIANTS.FIRE_TRUCK) {
          state.carwash.mudLevel = GameTypes.clamp(state.carwash.mudLevel - 40, 0, 100);
          state.carwash.isClean = state.carwash.mudLevel === 0;
          state.eduMetrics.artColorScore += 2;
          actVoice = 'fire_truck';
          actEn = 'Fire Truck! Water Spray!';
          actKo = '소방차 쏴아~ 물대포 출동! 진흙 씻어내기!';
        } else if (actVariant === CAR_VARIANTS.POLICE_CAR) {
          state.eduMetrics.shapeLogicScore += 2;
          actVoice = 'police_car';
          actEn = 'Police Car! Siren Turbo!';
          actKo = '경찰차 삐뽀삐뽀! 경광등 번쩍 초고속 출동!';
        } else if (actVariant === CAR_VARIANTS.DUMP_TRUCK) {
          state.eduMetrics.mathCountScore += 2;
          actVoice = 'dump_truck';
          actEn = 'Dump Truck! Rumble Shake!';
          actKo = '덤프트럭 우르릉! 쿵쿵 과일 흔들기!';
        } else if (actVariant === CAR_VARIANTS.RAINBOW_RACER) {
          state.eduMetrics.artColorScore += 2;
          actVoice = 'rainbow_car';
          actEn = 'Rainbow Racer! Super Boost!';
          actKo = '무지개 레이서! 반짝반짝 무지개 부스터!';
        } else {
          state.eduMetrics.artColorScore += 1;
        }

        setLastEvent(
          state,
          ACTIONS.USE_VEHICLE_ACTION,
          VISUAL_EFFECTS.CAMERA_SHAKE_ZOOM_PUNCH,
          actVoice,
          actEn,
          actKo,
          { variant: actVariant, mudLevel: state.carwash.mudLevel }
        );
        break;
      }

      case ACTIONS.TRIGGER_STICKER_COMBO: {
        var comboId = typeof payload.comboId === 'string' ? payload.comboId : (typeof payload.id === 'string' ? payload.id : 'dokkaebi_dance');
        var validCombos = GameTypes.STICKER_COMBO_IDS || [];
        if (validCombos.indexOf(comboId) === -1) {
          comboId = 'dokkaebi_dance';
        }
        state.townWorld.stickerCombosTriggered += 1;
        state.stars += 2;
        state.eduMetrics.artColorScore += 3;
        state.eduMetrics.bilingualWords += 2;

        var comboMap = {
          car_ghost_ride: { voice: 'spooky_boo', en: 'Zoom! Ghost car ride!', ko: '우와~ 유령이 자동차에 타서 씽씽 드라이브!' },
          dokkaebi_dance: { voice: 'spooky_dokkaebi_boo', en: 'Dance party! Silly Dokkaebi!', ko: '얼씨구! 도깨비 친구들이 빙글빙글 춤춰요!' },
          friend_eat_fruit: { voice: 'count_1', en: 'Yum yum! Delicious fruit!', ko: '냠냠 짭짭! 달콤한 과일 맛있어!' },
          fire_extinguish_flame: { voice: 'fire_truck', en: 'Splash! Cool water spray!', ko: '소방차 쏴아~ 파란 불꽃이 꺄르르 줄어들어요!' },
          egg_hatch_friend: { voice: 'spooky_egg', en: 'Crack! Baby Dino hatched!', ko: '똑딱! 신비한 알에서 아기 공룡이 까꿍 태어났어요!' }
        };
        var cb = comboMap[comboId] || comboMap.dokkaebi_dance;
        setLastEvent(
          state,
          ACTIONS.TRIGGER_STICKER_COMBO,
          VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX,
          cb.voice,
          cb.en,
          cb.ko,
          { comboId: comboId }
        );
        break;
      }

      case ACTIONS.HYDRATE_WORLD_STATE: {
        var snap = (payload.snapshot && typeof payload.snapshot === 'object')
          ? payload.snapshot
          : ((payload.worldState && typeof payload.worldState === 'object') ? payload.worldState : payload);

        if (snap && typeof snap === 'object') {
          if (typeof snap.selectedCarVariant === 'string') {
            state.selectedCarVariant = GameTypes.normalizeCarVariant(snap.selectedCarVariant);
          }
          if (typeof snap.stars === 'number' && Number.isFinite(snap.stars) && snap.stars >= 0) {
            state.stars = Math.floor(snap.stars);
          }
          if (snap.carwash && typeof snap.carwash === 'object') {
            var cwIn = snap.carwash;
            if (typeof cwIn.mudLevel === 'number' && Number.isFinite(cwIn.mudLevel)) {
              state.carwash.mudLevel = GameTypes.clamp(cwIn.mudLevel, 0, 100);
            }
            if (typeof cwIn.foamLevel === 'number' && Number.isFinite(cwIn.foamLevel)) {
              state.carwash.foamLevel = GameTypes.clamp(cwIn.foamLevel, 0, 100);
            }
            state.carwash.isClean = typeof cwIn.isClean === 'boolean'
              ? (cwIn.isClean && state.carwash.mudLevel === 0)
              : (state.carwash.mudLevel === 0);
            if (typeof cwIn.hasCustomPaint === 'boolean') {
              state.carwash.hasCustomPaint = cwIn.hasCustomPaint;
            }
            if (typeof cwIn.paintColor === 'string' && GameTypes.ALL_PAINT_COLORS.indexOf(cwIn.paintColor) !== -1) {
              state.carwash.paintColor = cwIn.paintColor;
            }
            if (Array.isArray(cwIn.appliedPrimaries)) {
              state.carwash.appliedPrimaries = cwIn.appliedPrimaries.filter(function (c) {
                return GameTypes.PRIMARY_COLORS.indexOf(c) !== -1;
              });
            }
            if (Array.isArray(cwIn.decals)) {
              state.carwash.decals = cwIn.decals.filter(function (d) {
                return typeof d === 'string' && d.length > 0 && d.length <= 40;
              }).slice(-6);
            }
            if (typeof cwIn.washCycles === 'number' && Number.isFinite(cwIn.washCycles) && cwIn.washCycles >= 0) {
              state.carwash.washCycles = Math.floor(cwIn.washCycles);
            }
            if (typeof cwIn.baseVariant === 'string') {
              state.carwash.baseVariant = GameTypes.normalizeCarVariant(cwIn.baseVariant);
            }
          }
          if (snap.characterStats && typeof snap.characterStats === 'object') {
            for (var chi = 0; chi < CHARACTER_IDS.length; chi++) {
              var chKey = CHARACTER_IDS[chi];
              var chIn = snap.characterStats[chKey];
              if (chIn && typeof chIn === 'object') {
                if (!state.characterStats[chKey]) state.characterStats[chKey] = { taps: 0, affinity: 0 };
                if (typeof chIn.taps === 'number' && Number.isFinite(chIn.taps) && chIn.taps >= 0) {
                  state.characterStats[chKey].taps = Math.floor(chIn.taps);
                }
                if (typeof chIn.affinity === 'number' && Number.isFinite(chIn.affinity) && chIn.affinity >= 0) {
                  state.characterStats[chKey].affinity = Math.floor(chIn.affinity);
                }
              }
            }
          }
          if (snap.eduMetrics && typeof snap.eduMetrics === 'object') {
            var mKeys = ['artColorScore', 'mathCountScore', 'shapeLogicScore', 'bilingualWords', 'fineMotorTaps'];
            for (var mi = 0; mi < mKeys.length; mi++) {
              var mKey = mKeys[mi];
              var mv = snap.eduMetrics[mKey];
              if (typeof mv === 'number' && Number.isFinite(mv) && mv >= 0) {
                state.eduMetrics[mKey] = Math.floor(mv);
              }
            }
          }
          if (Array.isArray(snap.unlockedStickers)) {
            for (var sti = 0; sti < snap.unlockedStickers.length; sti++) {
              var stId = snap.unlockedStickers[sti];
              if (typeof stId === 'string' && STICKER_IDS.indexOf(stId) !== -1 && state.unlockedStickers.indexOf(stId) === -1) {
                state.unlockedStickers.push(stId);
              }
            }
          }
          if (snap.townWorld && typeof snap.townWorld === 'object') {
            var twIn = snap.townWorld;
            if (twIn.returnMode === null) {
              state.townWorld.returnMode = null;
            } else if (typeof twIn.returnMode === 'string' && MODE_LIST.indexOf(twIn.returnMode) !== -1) {
              state.townWorld.returnMode = twIn.returnMode;
            }
            var twKeys = ['propTaps', 'mudSplashes', 'waterSplashes', 'vehicleActionsUsed', 'stickerCombosTriggered'];
            for (var twkIdx = 0; twkIdx < twKeys.length; twkIdx++) {
              var twk = twKeys[twkIdx];
              if (typeof twIn[twk] === 'number' && Number.isFinite(twIn[twk]) && twIn[twk] >= 0) {
                state.townWorld[twk] = Math.floor(twIn[twk]);
              }
            }
            if (typeof twIn.trafficLightGreen === 'boolean') {
              state.townWorld.trafficLightGreen = twIn.trafficLightGreen;
            }
          }
        }
        setLastEvent(
          state,
          ACTIONS.HYDRATE_WORLD_STATE,
          VISUAL_EFFECTS.GLOBAL_TOUCH_RIPPLE,
          'red_car',
          'Welcome back to your Car Town!',
          '다시 만나 반가워! 내 자동차 타운 불러오기 완료!'
        );
        break;
      }

      case ACTIONS.SCRUB_CAR_MUD: {
        var amount = typeof payload.amount === 'number' && Number.isFinite(payload.amount) && payload.amount > 0
          ? payload.amount
          : CARWASH_SCRUB_STEP;
        var prevMud = state.carwash.mudLevel;
        state.carwash.mudLevel = GameTypes.clamp(prevMud - amount, 0, 100);
        var prevFoam = state.carwash.foamLevel;
        state.carwash.foamLevel = GameTypes.clamp(prevFoam + 30, 0, 100);
        state.carwash.hasCustomPaint = false;
        state.carwash.appliedPrimaries = [];
        state.carwash.paintColor = 'red';
        if (state.selectedCarVariant === CAR_VARIANTS.RAINBOW_RACER) {
          state.selectedCarVariant = state.carwash.baseVariant || CAR_VARIANTS.RED_SPORT;
        }
        state.eduMetrics.artColorScore += 2;

        if (state.carwash.mudLevel === 0) {
          if (!state.carwash.isClean) {
            state.carwash.isClean = true;
            state.carwash.washCycles += 1;
            state.stars += 2;
            unlockNextSticker(state, 'sticker_bubble_sponge');
          } else {
            state.stars += 1;
          }
          setLastEvent(
            state,
            ACTIONS.SCRUB_CAR_MUD,
            VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX,
            'color_blue',
            'Sparkling Clean! Bubble Car Wash!',
            '반짝반짝 보글보글 세차 완료!'
          );
        } else {
          setLastEvent(
            state,
            ACTIONS.SCRUB_CAR_MUD,
            VISUAL_EFFECTS.DRAG_RAINBOW_TRAIL,
            'friend_lupa',
            'Scrub scrub! Soapy bubbles!',
            '보글보글 뽀드득 거품 세차!'
          );
        }
        break;
      }

      case ACTIONS.APPLY_CAR_PAINT: {
        var incomingColor = payload.color || 'red';
        var mixResult;
        if (payload.replace === true) {
          mixResult = GameTypes.resolveMixedColor([], incomingColor);
        } else {
          mixResult = GameTypes.resolveMixedColor(state.carwash.appliedPrimaries, incomingColor);
        }
        state.carwash.hasCustomPaint = true;
        state.carwash.appliedPrimaries = mixResult.primaries;
        state.carwash.paintColor = mixResult.mixedColor;
        state.carwash.mudLevel = 0;
        state.carwash.isClean = true;
        state.stars += 2;
        state.eduMetrics.artColorScore += 5;
        state.eduMetrics.bilingualWords += 1;

        if (mixResult.mixedColor === 'rainbow') {
          state.selectedCarVariant = CAR_VARIANTS.RAINBOW_RACER;
          unlockNextSticker(state, 'sticker_rainbow_racer');
        }
        unlockNextSticker(state, 'sticker_paint_palette');

        var cInfo = COLOR_VOICE_MAP[mixResult.mixedColor] || COLOR_VOICE_MAP.red;
        setLastEvent(
          state,
          ACTIONS.APPLY_CAR_PAINT,
          VISUAL_EFFECTS.FLOATING_BOUNCE_POPUPS,
          cInfo.voiceKey,
          cInfo.en,
          cInfo.ko,
          { paintColor: mixResult.mixedColor, primaries: mixResult.primaries }
        );
        break;
      }

      case ACTIONS.RINSE_CAR_FOAM: {
        state.carwash.foamLevel = 0;
        state.carwash.isClean = true;
        state.carwash.hasCustomPaint = false;
        state.carwash.appliedPrimaries = [];
        state.carwash.paintColor = 'red';
        if (state.selectedCarVariant === CAR_VARIANTS.RAINBOW_RACER) {
          state.selectedCarVariant = state.carwash.baseVariant || CAR_VARIANTS.RED_SPORT;
        }
        state.stars += 1;
        state.eduMetrics.artColorScore += 2;
        setLastEvent(
          state,
          ACTIONS.RINSE_CAR_FOAM,
          VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX,
          'color_blue',
          'Splash! Foam rinsed clean!',
          '쏴아~ 거품 헹구기 완료!'
        );
        break;
      }

      case ACTIONS.ADD_CAR_DECAL: {
        var decalId = typeof payload.decalId === 'string' && payload.decalId.length > 0
          ? payload.decalId
          : null;
        if (decalId) {
          if (state.carwash.decals.length >= 6) {
            state.carwash.decals.shift();
          }
          state.carwash.decals.push(decalId);
          state.stars += 1;
          state.eduMetrics.artColorScore += 3;
        }
        setLastEvent(
          state,
          ACTIONS.ADD_CAR_DECAL,
          VISUAL_EFFECTS.FLOATING_BOUNCE_POPUPS,
          'friend_lupa',
          'Cool decal sticker!',
          '멋진 스티커 데칼 완성!',
          { decalId: decalId }
        );
        break;
      }

      case ACTIONS.RESET_CARWASH: {
        state.carwash.mudLevel = 100;
        state.carwash.foamLevel = 0;
        state.carwash.isClean = false;
        state.carwash.hasCustomPaint = false;
        state.carwash.appliedPrimaries = [];
        state.carwash.paintColor = 'red';
        state.carwash.decals = [];
        setLastEvent(
          state,
          ACTIONS.RESET_CARWASH,
          VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
          'red_car',
          'Muddy car ready for a new wash!',
          '진흙 묻은 부릉이를 다시 깨끗이 닦아줄까!'
        );
        break;
      }

      case ACTIONS.ADD_FUEL_ITEM: {
        var fruit = payload.fruit || FUEL_FRUITS[state.fuelStation.currentCount % FUEL_FRUITS.length];
        if (FUEL_FRUITS.indexOf(fruit) === -1) {
          fruit = 'apple';
        }
        state.fuelStation.currentCount += 1;
        state.fuelStation.addedFruits.push(fruit);
        state.eduMetrics.mathCountScore += 4;
        state.eduMetrics.bilingualWords += 1;

        var fruitStickerMap = {
          apple: 'sticker_happy_apple',
          banana: 'sticker_sunny_banana',
          strawberry: 'sticker_sweet_strawberry'
        };
        unlockNextSticker(state, fruitStickerMap[fruit]);

        var countIdx = GameTypes.clamp(state.fuelStation.currentCount, 1, 5);
        var countInfo = COUNT_VOICE_MAP[countIdx] || COUNT_VOICE_MAP[5];

        if (state.fuelStation.currentCount >= state.fuelStation.targetNumber) {
          state.fuelStation.fuelMissionCleared = true;
          state.fuelStation.roundsCleared += 1;
          state.stars += 3;
          unlockNextSticker(state, 'sticker_fruit_fuel_pump');
          setLastEvent(
            state,
            ACTIONS.ADD_FUEL_ITEM,
            VISUAL_EFFECTS.CAMERA_SHAKE_ZOOM_PUNCH,
            countInfo.voiceKey,
            countInfo.en + ' Turbo Booster Go!',
            countInfo.ko + ' 풀차지 터보 부스터 출발~!',
            { cleared: true, count: state.fuelStation.currentCount, target: state.fuelStation.targetNumber }
          );
        } else {
          state.stars += 1;
          setLastEvent(
            state,
            ACTIONS.ADD_FUEL_ITEM,
            VISUAL_EFFECTS.FLOATING_BOUNCE_POPUPS,
            countInfo.voiceKey,
            countInfo.en,
            countInfo.ko,
            { cleared: false, count: state.fuelStation.currentCount, target: state.fuelStation.targetNumber }
          );
        }
        break;
      }

      case ACTIONS.NEXT_FUEL_MISSION: {
        var nextTarget = payload.targetNumber;
        if (
          typeof nextTarget !== 'number' ||
          !Number.isFinite(nextTarget) ||
          nextTarget < FUEL_MIN_TARGET ||
          nextTarget > FUEL_MAX_TARGET
        ) {
          nextTarget = ((state.fuelStation.targetNumber) % FUEL_MAX_TARGET) + 1;
        }
        state.fuelStation.targetNumber = Math.floor(nextTarget);
        state.fuelStation.currentCount = 0;
        state.fuelStation.addedFruits = [];
        state.fuelStation.fuelMissionCleared = false;
        setLastEvent(
          state,
          ACTIONS.NEXT_FUEL_MISSION,
          VISUAL_EFFECTS.FLOATING_BOUNCE_POPUPS,
          'count_' + state.fuelStation.targetNumber,
          'Let\'s load ' + state.fuelStation.targetNumber + ' fruit fuels!',
          '과일 연료를 ' + state.fuelStation.targetNumber + '개 넣어주세요!'
        );
        break;
      }

      case ACTIONS.TRY_SNAP_SHAPE: {
        var shapeId = payload.shape || payload.shapeId;
        var slots = state.shapeBridge.slots;
        var matchedSlot = null;

        // Find matching unfilled slot by shape or slotIndex
        for (var s = 0; s < slots.length; s++) {
          var slot = slots[s];
          if (slot.filled) continue;
          var shapeMatches = !shapeId || slot.expectedShape === shapeId;
          if (!shapeMatches) continue;

          if (payload.tapAssist === true || (typeof payload.x !== 'number' && typeof payload.y !== 'number')) {
            matchedSlot = slot;
            break;
          }
          var snapCheck = GameTypes.computeMagneticSnap(
            { x: payload.x, y: payload.y },
            { x: slot.x, y: slot.y },
            { radius: MAGNETIC_SNAP_RADIUS, tapAssist: Boolean(payload.tapAssist) }
          );
          if (snapCheck.snapped) {
            matchedSlot = slot;
            break;
          }
        }

        // Toddler No-Fail fallback: if coordinates were within radius of ANY unfilled slot regardless of shapeId
        if (!matchedSlot && typeof payload.x === 'number' && typeof payload.y === 'number') {
          for (var k = 0; k < slots.length; k++) {
            var candidateSlot = slots[k];
            if (candidateSlot.filled) continue;
            if (GameTypes.isWithinMagneticSnapRadius(payload.x, payload.y, candidateSlot.x, candidateSlot.y, MAGNETIC_SNAP_RADIUS)) {
              if (!shapeId || candidateSlot.expectedShape === shapeId) {
                matchedSlot = candidateSlot;
                break;
              }
            }
          }
        }

        if (matchedSlot) {
          matchedSlot.filled = true;
          matchedSlot.snappedShape = matchedSlot.expectedShape;
          var filledCount = 0;
          for (var f = 0; f < slots.length; f++) {
            if (slots[f].filled) filledCount += 1;
          }
          state.shapeBridge.snappedCount = filledCount;
          state.shapeBridge.bridgeComplete = filledCount >= slots.length;
          state.stars += 2;
          state.eduMetrics.shapeLogicScore += 5;
          state.eduMetrics.bilingualWords += 1;
          unlockNextSticker(state, 'sticker_circle_wheel');

          var sInfo = SHAPE_VOICE_MAP[matchedSlot.expectedShape] || SHAPE_VOICE_MAP.circle;
          setLastEvent(
            state,
            ACTIONS.TRY_SNAP_SHAPE,
            VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX,
            sInfo.voiceKey,
            sInfo.en,
            sInfo.ko,
            { snapped: true, slotId: matchedSlot.slotId, bridgeComplete: state.shapeBridge.bridgeComplete }
          );
        } else {
          // No-Fail gentle bounce hint: zero penalty, keeps focusGauge at 100
          var hintShape = shapeId && SHAPE_VOICE_MAP[shapeId] ? SHAPE_VOICE_MAP[shapeId] : SHAPE_VOICE_MAP.circle;
          setLastEvent(
            state,
            ACTIONS.TRY_SNAP_SHAPE,
            VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
            hintShape.voiceKey,
            'Boing! Let\'s bring the block closer to the glowing slot!',
            '통통! 반짝이는 모양 빈칸 근처로 가져가면 자석처럼 착 붙어요!',
            { snapped: false }
          );
        }
        break;
      }

      case ACTIONS.SMASH_BLOCK_TOWER: {
        // Auto-complete bridge if toddler taps tower directly (No-Fail joy!)
        for (var b = 0; b < state.shapeBridge.slots.length; b++) {
          state.shapeBridge.slots[b].filled = true;
          state.shapeBridge.slots[b].snappedShape = state.shapeBridge.slots[b].expectedShape;
        }
        state.shapeBridge.snappedCount = state.shapeBridge.slots.length;
        state.shapeBridge.bridgeComplete = true;
        state.shapeBridge.towerIntact = false;
        state.shapeBridge.towerSmashedCount += 1;
        state.stars += 3;
        state.eduMetrics.shapeLogicScore += 6;
        unlockNextSticker(state, 'sticker_star_booster');

        setLastEvent(
          state,
          ACTIONS.SMASH_BLOCK_TOWER,
          VISUAL_EFFECTS.CAMERA_SHAKE_ZOOM_PUNCH,
          'friend_mossi',
          'CRASH! Vroomy and Mossi smashed the block tower!',
          '와장창! 부릉이와 모시가 블록 타워를 시원하게 날려버렸어요!'
        );
        break;
      }

      case ACTIONS.RESET_BRIDGE_ROUND: {
        var nextRound = state.shapeBridge.towerSmashedCount;
        state.shapeBridge.slots = createBridgeRoundSlots(nextRound);
        state.shapeBridge.snappedCount = 0;
        state.shapeBridge.bridgeComplete = false;
        state.shapeBridge.towerIntact = true;
        setLastEvent(
          state,
          ACTIONS.RESET_BRIDGE_ROUND,
          VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
          'shape_square',
          'New Shape Bridge ready to build!',
          '새로운 모양 다리를 조립해 볼까요!'
        );
        break;
      }

      case ACTIONS.PLAY_XYLOPHONE_NOTE: {
        var rawIdx = typeof payload.noteIndex === 'number' && Number.isFinite(payload.noteIndex)
          ? Math.floor(payload.noteIndex)
          : 0;
        var noteIdx = ((rawIdx % XYLOPHONE_NOTES.length) + XYLOPHONE_NOTES.length) % XYLOPHONE_NOTES.length;
        var noteObj = XYLOPHONE_NOTES[noteIdx];
        state.xylophone.lastNoteIndex = noteIdx;
        state.xylophone.notesPlayed += 1;
        state.stars += 1;
        state.eduMetrics.bilingualWords += 2;
        state.eduMetrics.artColorScore += 1;

        var songs = GameTypes.RHYTHM_SONGS || [];
        var activeSong = songs[0];
        for (var si = 0; si < songs.length; si++) {
          if (songs[si].id === state.xylophone.activeSongId) {
            activeSong = songs[si];
            break;
          }
        }
        var songCompleted = false;
        state.xylophone.lastSongCompleted = false;
        if (activeSong && activeSong.notes && activeSong.notes.length > 0) {
          var expectedNote = activeSong.notes[state.xylophone.songProgress % activeSong.notes.length];
          if (noteIdx === expectedNote) {
            state.xylophone.songProgress += 1;
            if (state.xylophone.songProgress >= activeSong.notes.length) {
              songCompleted = true;
              state.xylophone.lastSongCompleted = true;
              state.xylophone.songProgress = 0;
              state.stars += 3;
              unlockNextSticker(state, 'sticker_golden_trophy');
            }
          }
        } else {
          state.xylophone.songProgress += 1;
        }

        if (state.xylophone.notesPlayed % 4 === 0) {
          unlockNextSticker(state, 'sticker_golden_trophy');
        }

        setLastEvent(
          state,
          ACTIONS.PLAY_XYLOPHONE_NOTE,
          songCompleted ? VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX : VISUAL_EFFECTS.FLOATING_BOUNCE_POPUPS,
          songCompleted ? 'shape_star' : 'rainbow_car',
          songCompleted ? ('Hooray! ' + activeSong.titleEn + ' Complete!') : ('Note ' + noteObj.note + '! Honk Honk Xylophone!'),
          songCompleted ? ('우와~ ' + activeSong.titleKo + ' 연주 성공!') : (noteObj.solfegeKo + '~ 빵빵 경적 실로폰 멜로디!'),
          { noteIndex: noteIdx, freqHz: noteObj.freqHz, solfegeKo: noteObj.solfegeKo, songCompleted: songCompleted }
        );
        break;
      }

      case ACTIONS.SET_XYLOPHONE_SOUND_MODE: {
        var nextSoundMode = payload.soundMode;
        if (GameTypes.XYLOPHONE_SOUND_MODES.indexOf(nextSoundMode) !== -1) {
          state.xylophone.soundMode = nextSoundMode;
        }
        setLastEvent(
          state,
          ACTIONS.SET_XYLOPHONE_SOUND_MODE,
          VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
          'rainbow_car',
          'Sound mode: ' + state.xylophone.soundMode + '!',
          '소리 모드 변경: ' + state.xylophone.soundMode + '!',
          { soundMode: state.xylophone.soundMode }
        );
        break;
      }

      case ACTIONS.PLAY_PHONICS_LETTER: {
        var letterStr = typeof payload.letter === 'string' ? payload.letter.toUpperCase() : null;
        var pIdx = typeof payload.letterIndex === 'number' && Number.isFinite(payload.letterIndex)
          ? Math.floor(payload.letterIndex)
          : 0;
        if (letterStr && PHONICS_ALPHABET.length > 0) {
          for (var li = 0; li < PHONICS_ALPHABET.length; li++) {
            if (PHONICS_ALPHABET[li].letter === letterStr) {
              pIdx = li;
              break;
            }
          }
        }
        if (PHONICS_ALPHABET.length > 0) {
          pIdx = ((pIdx % PHONICS_ALPHABET.length) + PHONICS_ALPHABET.length) % PHONICS_ALPHABET.length;
        }
        var pItem = PHONICS_ALPHABET[pIdx] || {
          letter: 'A',
          pair: 'Aa',
          chantEn: 'A! ah, ah, Apple!',
          chantKo: '에이! 애, 애, 애플 사과!'
        };
        state.xylophone.lastNoteIndex = pIdx % 8;
        state.xylophone.notesPlayed += 1;
        state.stars += 1;
        state.eduMetrics.bilingualWords += 3;
        state.eduMetrics.artColorScore += 1;

        if (state.xylophone.notesPlayed % 4 === 0) {
          unlockNextSticker(state, 'sticker_golden_trophy');
        }

        setLastEvent(
          state,
          ACTIONS.PLAY_PHONICS_LETTER,
          VISUAL_EFFECTS.FLOATING_BOUNCE_POPUPS,
          'phonics_' + pItem.letter,
          pItem.chantEn,
          pItem.chantKo,
          { letter: pItem.letter, letterIndex: pIdx }
        );
        break;
      }

      case ACTIONS.SELECT_RHYTHM_SONG: {
        var songId = payload.songId || 'twinkle_star';
        state.xylophone.activeSongId = songId;
        state.xylophone.songProgress = 0;
        setLastEvent(
          state,
          ACTIONS.SELECT_RHYTHM_SONG,
          VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
          'friend_mossi',
          'Let\'s play the rhythm song together!',
          '반짝이는 별 건반을 따라 신나게 연주해 봐요!'
        );
        break;
      }

      case ACTIONS.OPEN_GIFT_STICKER: {
        var preferred = payload.stickerId || STICKER_IDS[Math.floor(safeRandom(rng) * STICKER_IDS.length)];
        var costStars = typeof payload.costStars === 'number' && payload.costStars > 0 ? Math.floor(payload.costStars) : 0;
        if (costStars > 0) {
          if (state.stars < costStars) {
            setLastEvent(
              state,
              ACTIONS.OPEN_GIFT_STICKER,
              VISUAL_EFFECTS.GLOBAL_TOUCH_RIPPLE,
              'shape_star',
              'Collect 3 stars in play modes to unlock!',
              '놀이에서 별을 모아 스티커를 열어봐요!',
              { unlocked: false, requiredStars: costStars }
            );
            break;
          }
          state.stars -= costStars;
          var unlockedPaid = unlockNextSticker(state, preferred);
          setLastEvent(
            state,
            ACTIONS.OPEN_GIFT_STICKER,
            VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX,
            'shape_star',
            'Hooray! New Sticker Unlocked: ' + unlockedPaid,
            '우와~ 별 3개로 칭찬 스티커 선물 상자가 열렸어요!',
            { stickerId: unlockedPaid, unlocked: true }
          );
          break;
        }
        var unlocked = unlockNextSticker(state, preferred);
        state.stars += 2;
        setLastEvent(
          state,
          ACTIONS.OPEN_GIFT_STICKER,
          VISUAL_EFFECTS.SIGNATURE_PARTICLE_VFX,
          'shape_star',
          'Hooray! New Sticker Unlocked: ' + unlocked,
          '우와~ 반짝반짝 칭찬 스티커 선물 상자가 열렸어요!',
          { stickerId: unlocked, unlocked: true }
        );
        break;
      }

      case ACTIONS.TAP_STICKER: {
        var tappedId = payload.stickerId || STICKER_IDS[0];
        state.eduMetrics.bilingualWords += 1;
        setLastEvent(
          state,
          ACTIONS.TAP_STICKER,
          VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
          'shape_star',
          'Sticker bounce! ' + tappedId,
          '반짝반짝 귀여운 스티커!'
        );
        break;
      }

      case ACTIONS.OPEN_STICKER_BOOK: {
        state.stickerBookOpen = true;
        setLastEvent(
          state,
          ACTIONS.OPEN_STICKER_BOOK,
          VISUAL_EFFECTS.SQUASH_STRETCH_JELLY,
          'shape_star',
          'Sticker Book Open!',
          '내가 모은 반짝반짝 칭찬 스티커북!'
        );
        break;
      }

      case ACTIONS.CLOSE_STICKER_BOOK: {
        state.stickerBookOpen = false;
        setLastEvent(
          state,
          ACTIONS.CLOSE_STICKER_BOOK,
          VISUAL_EFFECTS.GLOBAL_TOUCH_RIPPLE,
          'red_car',
          'Back to play!',
          '다시 신나게 놀아볼까!'
        );
        break;
      }

      case ACTIONS.HOLD_PARENTAL_GATE: {
        var holdMs = typeof payload.holdDurationMs === 'number' && Number.isFinite(payload.holdDurationMs)
          ? payload.holdDurationMs
          : 0;
        if (holdMs >= PARENTAL_GATE_HOLD_MS) {
          state.parentalReportOpen = true;
          setLastEvent(
            state,
            ACTIONS.HOLD_PARENTAL_GATE,
            VISUAL_EFFECTS.GLOBAL_TOUCH_RIPPLE,
            'shape_star',
            'Parental gate unlocked',
            '학부모 확인 게이트 통과'
          );
        } else {
          state.parentalReportOpen = false;
          setLastEvent(
            state,
            ACTIONS.HOLD_PARENTAL_GATE,
            VISUAL_EFFECTS.GLOBAL_TOUCH_RIPPLE,
            'red_car',
            'Toddler tap protected',
            '아기 오터치 보호 작동'
          );
        }
        break;
      }

      case ACTIONS.CLOSE_PARENTAL_REPORT: {
        state.parentalReportOpen = false;
        break;
      }

      default: {
        setLastEvent(
          state,
          'UNKNOWN_ACTION_SAFE_BOUNCE',
          VISUAL_EFFECTS.GLOBAL_TOUCH_RIPPLE,
          'red_car',
          'Vroom Vroom!',
          '부릉부릉!'
        );
        break;
      }
    }

    GameTypes.assertStateInvariants(state);
    return state;
  }

  return {
    createInitialState: createInitialState,
    dispatch: dispatch,
    createBridgeRoundSlots: createBridgeRoundSlots
  };
});
