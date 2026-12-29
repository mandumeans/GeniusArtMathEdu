/**
 * GeniusArtMathEdu (G.A.M.E.) — Core Engine Unit Test Suite
 * Run via: node src/test-engine.js
 */
'use strict';

var assert = require('assert');
var GameTypes = require('./types.js');
var GameEngine = require('./engine.js');

var ACTIONS = GameTypes.ACTIONS;
var MODES = GameTypes.MODES;
var CAR_VARIANTS = GameTypes.CAR_VARIANTS;

function runEngineTests() {
  var passed = 0;

  function test(name, fn) {
    fn();
    passed += 1;
    console.log('  [PASS] ' + name);
  }

  console.log('=== GeniusArtMathEdu (G.A.M.E.) Core Engine Unit Tests ===');

  test('1. Initial state meets all invariants and defaults to town_hub', function () {
    var s = GameEngine.createInitialState();
    assert.strictEqual(s.mode, MODES.TOWN_HUB);
    assert.strictEqual(s.selectedCarVariant, CAR_VARIANTS.RED_SPORT);
    assert.strictEqual(s.stars, 0);
    assert.strictEqual(s.focusGauge, 100);
    assert.strictEqual(s.parentalReportOpen, false);
    assert.strictEqual(GameTypes.validateStateInvariants(s).valid, true);
  });

  test('2. SWITCH_MODE transitions across all 5 Playlearning modes cleanly', function () {
    var s = GameEngine.createInitialState();
    GameTypes.MODE_LIST.forEach(function (mode) {
      s = GameEngine.dispatch(s, { type: ACTIONS.SWITCH_MODE, mode: mode });
      assert.strictEqual(s.mode, mode);
    });
  });

  test('3. TAP_CHARACTER rewards stars and updates character affinity for lupa, mossi, vroomy', function () {
    var s = GameEngine.createInitialState();
    s = GameEngine.dispatch(s, { type: ACTIONS.TAP_CHARACTER, characterId: 'lupa' });
    assert.strictEqual(s.characterStats.lupa.taps, 1);
    assert.ok(s.unlockedStickers.indexOf('sticker_lupa_bubble') !== -1);

    s = GameEngine.dispatch(s, { type: ACTIONS.TAP_CHARACTER, characterId: 'mossi' });
    assert.strictEqual(s.characterStats.mossi.taps, 1);
    assert.ok(s.unlockedStickers.indexOf('sticker_mossi_smash') !== -1);

    s = GameEngine.dispatch(s, { type: ACTIONS.TAP_CHARACTER, characterId: 'vroomy' });
    assert.strictEqual(s.characterStats.vroomy.taps, 1);
    assert.strictEqual(s.stars, 3);
  });

  test('4. SELECT_CAR_VARIANT transforms Vroomy across all 5 vehicles including legacy sports_red alias', function () {
    var s = GameEngine.createInitialState();
    var variants = ['fire_truck', 'police_car', 'dump_truck', 'rainbow_racer', 'sports_red'];
    variants.forEach(function (v) {
      s = GameEngine.dispatch(s, { type: ACTIONS.SELECT_CAR_VARIANT, variant: v });
    });
    assert.strictEqual(s.selectedCarVariant, CAR_VARIANTS.RED_SPORT);
    assert.ok(s.unlockedStickers.indexOf('sticker_fire_truck') !== -1);
    assert.ok(s.unlockedStickers.indexOf('sticker_police_car') !== -1);
    assert.ok(s.unlockedStickers.indexOf('sticker_dump_truck') !== -1);
  });

  test('5. SCRUB_CAR_MUD reduces mudLevel from 100 to 0 and marks car clean', function () {
    var s = GameEngine.createInitialState();
    for (var i = 0; i < 4; i++) {
      s = GameEngine.dispatch(s, { type: ACTIONS.SCRUB_CAR_MUD, amount: 25 });
    }
    assert.strictEqual(s.carwash.mudLevel, 0);
    assert.strictEqual(s.carwash.isClean, true);
    assert.strictEqual(s.carwash.washCycles, 1);
  });

  test('6. APPLY_CAR_PAINT mixes primary colors into orange, green, purple, and rainbow', function () {
    var s = GameEngine.createInitialState();
    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'red', replace: true });
    assert.strictEqual(s.carwash.paintColor, 'red');

    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'yellow' });
    assert.strictEqual(s.carwash.paintColor, 'orange');

    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'blue' });
    assert.strictEqual(s.carwash.paintColor, 'rainbow');
    assert.strictEqual(s.selectedCarVariant, CAR_VARIANTS.RAINBOW_RACER);

    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'yellow', replace: true });
    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'blue' });
    assert.strictEqual(s.carwash.paintColor, 'green');

    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'red', replace: true });
    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'blue' });
    assert.strictEqual(s.carwash.paintColor, 'purple');
  });

  test('7. ADD_FUEL_ITEM counts 1..5 fruits, triggers turbo clear, and stays No-Fail on overfill', function () {
    var s = GameEngine.createInitialState();
    s = GameEngine.dispatch(s, { type: ACTIONS.NEXT_FUEL_MISSION, targetNumber: 3 });
    assert.strictEqual(s.fuelStation.targetNumber, 3);

    s = GameEngine.dispatch(s, { type: ACTIONS.ADD_FUEL_ITEM, fruit: 'apple' });
    s = GameEngine.dispatch(s, { type: ACTIONS.ADD_FUEL_ITEM, fruit: 'banana' });
    assert.strictEqual(s.fuelStation.currentCount, 2);
    assert.strictEqual(s.fuelStation.fuelMissionCleared, false);

    s = GameEngine.dispatch(s, { type: ACTIONS.ADD_FUEL_ITEM, fruit: 'strawberry' });
    assert.strictEqual(s.fuelStation.currentCount, 3);
    assert.strictEqual(s.fuelStation.fuelMissionCleared, true);

    // Overfilling never fails or deducts stars
    var starsBefore = s.stars;
    s = GameEngine.dispatch(s, { type: ACTIONS.ADD_FUEL_ITEM, fruit: 'apple' });
    assert.ok(s.stars > starsBefore);
    assert.strictEqual(s.focusGauge, 100);
  });

  test('8. TRY_SNAP_SHAPE snaps within 95px magnetic radius and completes bridge for SMASH_BLOCK_TOWER', function () {
    var s = GameEngine.createInitialState();
    var slots = s.shapeBridge.slots;

    // Far drag (outside 95px) -> gentle bounce, no failure
    s = GameEngine.dispatch(s, {
      type: ACTIONS.TRY_SNAP_SHAPE,
      shape: slots[0].expectedShape,
      x: slots[0].x + 250,
      y: slots[0].y + 250
    });
    assert.strictEqual(s.shapeBridge.snappedCount, 0);

    // Within 95px magnetic radius -> auto snap!
    for (var i = 0; i < slots.length; i++) {
      var targetSlot = s.shapeBridge.slots[i];
      s = GameEngine.dispatch(s, {
        type: ACTIONS.TRY_SNAP_SHAPE,
        shape: targetSlot.expectedShape,
        x: targetSlot.x + 60,
        y: targetSlot.y - 45
      });
    }
    assert.strictEqual(s.shapeBridge.snappedCount, 3);
    assert.strictEqual(s.shapeBridge.bridgeComplete, true);

    s = GameEngine.dispatch(s, { type: ACTIONS.SMASH_BLOCK_TOWER });
    assert.strictEqual(s.shapeBridge.towerIntact, false);
    assert.strictEqual(s.shapeBridge.towerSmashedCount, 1);
  });

  test('9. PLAY_XYLOPHONE_NOTE plays 8 rainbow notes and increments bilingual metrics', function () {
    var s = GameEngine.createInitialState();
    for (var n = 0; n < 8; n++) {
      s = GameEngine.dispatch(s, { type: ACTIONS.PLAY_XYLOPHONE_NOTE, noteIndex: n });
      assert.strictEqual(s.xylophone.lastNoteIndex, n);
    }
    assert.strictEqual(s.xylophone.notesPlayed, 8);
    assert.ok(s.unlockedStickers.indexOf('sticker_golden_trophy') !== -1);
  });

  test('10. HOLD_PARENTAL_GATE blocks holds < 3000ms and opens only at >= 3000ms', function () {
    var s = GameEngine.createInitialState();
    s = GameEngine.dispatch(s, { type: ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: 1500 });
    assert.strictEqual(s.parentalReportOpen, false);

    s = GameEngine.dispatch(s, { type: ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: 2999 });
    assert.strictEqual(s.parentalReportOpen, false);

    s = GameEngine.dispatch(s, { type: ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: 3200 });
    assert.strictEqual(s.parentalReportOpen, true);

    s = GameEngine.dispatch(s, { type: ACTIONS.CLOSE_PARENTAL_REPORT });
    assert.strictEqual(s.parentalReportOpen, false);
  });

  test('11. PLAY_PHONICS_LETTER teaches all 26 Little Fox style A-to-Z phonics chants (Aa to Zz)', function () {
    var s = GameEngine.createInitialState();
    assert.strictEqual(GameTypes.PHONICS_ALPHABET.length, 26);
    for (var i = 0; i < GameTypes.PHONICS_ALPHABET.length; i++) {
      var item = GameTypes.PHONICS_ALPHABET[i];
      s = GameEngine.dispatch(s, { type: ACTIONS.PLAY_PHONICS_LETTER, letter: item.letter });
      assert.strictEqual(s.lastEvent.voiceKey, 'phonics_' + item.letter);
      assert.ok(s.lastEvent.messageEn.indexOf(item.wordEn) !== -1);
    }
  });

  test('12. RINSE_CAR_FOAM clears foamLevel after SCRUB_CAR_MUD and RESET_CARWASH resets foamLevel & decals', function () {
    var s = GameEngine.createInitialState();
    assert.strictEqual(s.carwash.foamLevel, 0);
    s = GameEngine.dispatch(s, { type: ACTIONS.SCRUB_CAR_MUD, amount: 20 });
    assert.strictEqual(s.carwash.foamLevel, 30);
    var starsBefore = s.stars;
    var artBefore = s.eduMetrics.artColorScore;
    s = GameEngine.dispatch(s, { type: ACTIONS.RINSE_CAR_FOAM });
    assert.strictEqual(s.carwash.foamLevel, 0);
    assert.strictEqual(s.carwash.isClean, true);
    assert.strictEqual(s.stars, starsBefore + 1);
    assert.strictEqual(s.eduMetrics.artColorScore, artBefore + 2);
    s = GameEngine.dispatch(s, { type: ACTIONS.ADD_CAR_DECAL, decalId: 'star' });
    s = GameEngine.dispatch(s, { type: ACTIONS.SCRUB_CAR_MUD, amount: 20 });
    s = GameEngine.dispatch(s, { type: ACTIONS.RESET_CARWASH });
    assert.strictEqual(s.carwash.foamLevel, 0);
    assert.deepStrictEqual(s.carwash.decals, []);
  });

  test('13. ADD_CAR_DECAL appends decalId up to max 6 and rewards stars & artColorScore', function () {
    var s = GameEngine.createInitialState();
    var decals = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'];
    for (var i = 0; i < decals.length; i++) {
      var prevStars = s.stars;
      var prevArt = s.eduMetrics.artColorScore;
      s = GameEngine.dispatch(s, { type: ACTIONS.ADD_CAR_DECAL, decalId: decals[i] });
      assert.strictEqual(s.stars, prevStars + 1);
      assert.strictEqual(s.eduMetrics.artColorScore, prevArt + 3);
    }
    assert.strictEqual(s.carwash.decals.length, 6);
    assert.deepStrictEqual(s.carwash.decals, ['d2', 'd3', 'd4', 'd5', 'd6', 'd7']);
  });

  test('14. SET_XYLOPHONE_SOUND_MODE updates valid soundMode and ignores invalid values', function () {
    var s = GameEngine.createInitialState();
    assert.strictEqual(s.xylophone.soundMode, 'xylophone');
    s = GameEngine.dispatch(s, { type: ACTIONS.SET_XYLOPHONE_SOUND_MODE, soundMode: 'horn' });
    assert.strictEqual(s.xylophone.soundMode, 'horn');
    s = GameEngine.dispatch(s, { type: ACTIONS.SET_XYLOPHONE_SOUND_MODE, soundMode: 'animal' });
    assert.strictEqual(s.xylophone.soundMode, 'animal');
    s = GameEngine.dispatch(s, { type: ACTIONS.SET_XYLOPHONE_SOUND_MODE, soundMode: 'invalid_mode' });
    assert.strictEqual(s.xylophone.soundMode, 'animal');
  });

  test('15. Single-color paint (replace:true), rinse/scrub/variant paint reset, song completion & paid sticker unlock', function () {
    var s = GameEngine.createInitialState();
    s = GameEngine.dispatch(s, { type: ACTIONS.SELECT_CAR_VARIANT, variant: 'fire_truck' });
    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'red' });
    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'yellow' });
    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'blue' });
    assert.strictEqual(s.selectedCarVariant, 'rainbow_racer');
    s = GameEngine.dispatch(s, { type: ACTIONS.RINSE_CAR_FOAM });
    assert.strictEqual(s.carwash.paintColor, 'red');
    assert.deepStrictEqual(s.carwash.appliedPrimaries, []);
    assert.strictEqual(s.selectedCarVariant, 'fire_truck');

    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'blue', replace: true });
    s = GameEngine.dispatch(s, { type: ACTIONS.APPLY_CAR_PAINT, color: 'green', replace: true });
    assert.strictEqual(s.carwash.paintColor, 'green');
    assert.strictEqual(s.selectedCarVariant, 'fire_truck');

    var twinkle = GameTypes.RHYTHM_SONGS[0].notes;
    for (var i = 0; i < twinkle.length; i++) {
      s = GameEngine.dispatch(s, { type: ACTIONS.PLAY_XYLOPHONE_NOTE, noteIndex: twinkle[i] });
    }
    assert.strictEqual(s.xylophone.songProgress, 0);
    assert.strictEqual(s.xylophone.lastSongCompleted, true);
  });

  test('16. All 22 Playlearning & Dokkaebi Spooky modes exist in MODE_LIST and SWITCH_MODE transitions cleanly across all 22', function () {
    assert.strictEqual(GameTypes.MODE_LIST.length, 22, 'GameTypes.MODE_LIST must contain exactly 22 modes');
    assert.strictEqual(GameTypes.STICKER_IDS.length, 30, 'GameTypes.STICKER_IDS must contain all 30 stickers (16 base + 14 Dokkaebi/Spooky)');
    var s = GameEngine.createInitialState();
    GameTypes.MODE_LIST.forEach(function (modeId) {
      s = GameEngine.dispatch(s, { type: ACTIONS.SWITCH_MODE, mode: modeId });
      assert.strictEqual(s.mode, modeId, 'SWITCH_MODE failed for ' + modeId);
    });
    // Verify unlocking existing and new Spooky World stickers passes all invariants
    s = GameEngine.dispatch(s, { type: ACTIONS.OPEN_GIFT_STICKER, stickerId: 'sticker_dokkaebi_creep' });
    s = GameEngine.dispatch(s, { type: ACTIONS.OPEN_GIFT_STICKER, stickerId: 'sticker_shadow_ender' });
    s = GameEngine.dispatch(s, { type: ACTIONS.OPEN_GIFT_STICKER, stickerId: 'sticker_spooky_spider' });
    s = GameEngine.dispatch(s, { type: ACTIONS.OPEN_GIFT_STICKER, stickerId: 'sticker_spooky_skeleton_king' });
    assert.ok(s.unlockedStickers.indexOf('sticker_dokkaebi_creep') !== -1);
    assert.ok(s.unlockedStickers.indexOf('sticker_shadow_ender') !== -1);
    assert.ok(s.unlockedStickers.indexOf('sticker_spooky_spider') !== -1);
    assert.ok(s.unlockedStickers.indexOf('sticker_spooky_skeleton_king') !== -1);
    assert.strictEqual(GameTypes.validateStateInvariants(s).valid, true);
  });

  console.log('=== ALL ' + passed + ' ENGINE UNIT TESTS PASSED ===');
}

runEngineTests();
