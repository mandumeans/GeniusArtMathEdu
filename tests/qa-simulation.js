/**
 * GeniusArtMathEdu (G.A.M.E.) — 1,000-Episode Toddler Touch Archetype Simulation
 * Simulates 1,000 episodes × 300 actions = 300,000 toddler touch steps across 3 archetypes:
 *   - Archetype A: CarLoverToddler (350 episodes)
 *   - Archetype B: ChaoticMasherToddler (350 episodes)
 *   - Archetype C: AllRoundPlaylearner (300 episodes)
 */
'use strict';

var assert = require('assert');
var GameTypes = require('../src/types.js');
var GameEngine = require('../src/engine.js');

var ACTIONS = GameTypes.ACTIONS;
var MODE_LIST = GameTypes.MODE_LIST;
var CAR_VARIANT_IDS = GameTypes.CAR_VARIANT_IDS;
var PRIMARY_COLORS = GameTypes.PRIMARY_COLORS;
var FUEL_FRUITS = GameTypes.FUEL_FRUITS;
var BRIDGE_SHAPES = GameTypes.BRIDGE_SHAPES;
var CHARACTER_IDS = GameTypes.CHARACTER_IDS;

function createSeededRng(seed) {
  var s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function pickRandom(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

function generateArchetypeAction(archetype, state, stepIdx, rng) {
  var r = rng();

  if (archetype === 'CarLoverToddler') {
    if (r < 0.15) {
      return { type: ACTIONS.SELECT_CAR_VARIANT, variant: pickRandom(CAR_VARIANT_IDS, rng) };
    }
    if (r < 0.30) {
      return { type: ACTIONS.SWITCH_MODE, mode: pickRandom(MODE_LIST, rng) };
    }
    if (r < 0.45) {
      return { type: ACTIONS.SCRUB_CAR_MUD, amount: 25 };
    }
    if (r < 0.60) {
      return { type: ACTIONS.APPLY_CAR_PAINT, color: pickRandom(PRIMARY_COLORS, rng) };
    }
    if (r < 0.75) {
      var fuelAct = state.fuelStation.fuelMissionCleared
        ? { type: ACTIONS.NEXT_FUEL_MISSION }
        : { type: ACTIONS.ADD_FUEL_ITEM, fruit: pickRandom(FUEL_FRUITS, rng) };
      return fuelAct;
    }
    if (r < 0.90) {
      var unfilled = state.shapeBridge.slots.filter(function (sl) { return !sl.filled; });
      if (unfilled.length > 0) {
        var targetSlot = unfilled[0];
        return {
          type: ACTIONS.TRY_SNAP_SHAPE,
          shape: targetSlot.expectedShape,
          x: targetSlot.x + (rng() * 80 - 40),
          y: targetSlot.y + (rng() * 80 - 40)
        };
      }
      return state.shapeBridge.towerIntact
        ? { type: ACTIONS.SMASH_BLOCK_TOWER }
        : { type: ACTIONS.RESET_BRIDGE_ROUND };
    }
    return { type: ACTIONS.TAP_CHARACTER, characterId: 'vroomy' };
  }

  if (archetype === 'ChaoticMasherToddler') {
    if (r < 0.20) {
      // Accidental short taps on parental gate (100ms ~ 2500ms) -> MUST NEVER open report!
      var shortHold = Math.floor(100 + rng() * 2400);
      return { type: ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: shortHold };
    }
    if (r < 0.35) {
      // Random inaccurate shape drops anywhere on screen
      return {
        type: ACTIONS.TRY_SNAP_SHAPE,
        shape: pickRandom(BRIDGE_SHAPES, rng),
        x: Math.floor(rng() * 960),
        y: Math.floor(rng() * 540)
      };
    }
    if (r < 0.50) {
      return { type: ACTIONS.PLAY_XYLOPHONE_NOTE, noteIndex: Math.floor(rng() * 20) - 5 };
    }
    if (r < 0.65) {
      return {
        type: ACTIONS.TAP_WORLD,
        x: Math.floor(rng() * 1200) - 100,
        y: Math.floor(rng() * 800) - 100
      };
    }
    if (r < 0.80) {
      return { type: ACTIONS.ADD_FUEL_ITEM, fruit: pickRandom(FUEL_FRUITS, rng) };
    }
    return { type: ACTIONS.TAP_CHARACTER, characterId: pickRandom(CHARACTER_IDS, rng) };
  }

  // AllRoundPlaylearner
  if (r < 0.14) {
    return { type: ACTIONS.SWITCH_MODE, mode: MODE_LIST[stepIdx % MODE_LIST.length] };
  }
  if (r < 0.28) {
    return { type: ACTIONS.TAP_CHARACTER, characterId: CHARACTER_IDS[stepIdx % CHARACTER_IDS.length] };
  }
  if (r < 0.42) {
    return { type: ACTIONS.APPLY_CAR_PAINT, color: PRIMARY_COLORS[stepIdx % PRIMARY_COLORS.length] };
  }
  if (r < 0.56) {
    return state.fuelStation.fuelMissionCleared
      ? { type: ACTIONS.NEXT_FUEL_MISSION }
      : { type: ACTIONS.ADD_FUEL_ITEM, fruit: FUEL_FRUITS[stepIdx % FUEL_FRUITS.length] };
  }
  if (r < 0.70) {
    return { type: ACTIONS.TRY_SNAP_SHAPE, tapAssist: true };
  }
  if (r < 0.84) {
    return { type: ACTIONS.PLAY_XYLOPHONE_NOTE, noteIndex: stepIdx % 8 };
  }
  return { type: ACTIONS.OPEN_GIFT_STICKER };
}

function runSimulation() {
  console.log('=== GeniusArtMathEdu (G.A.M.E.) 1,000-Episode Toddler Touch Simulation ===');
  var episodes = [
    { name: 'CarLoverToddler', count: 350 },
    { name: 'ChaoticMasherToddler', count: 350 },
    { name: 'AllRoundPlaylearner', count: 300 }
  ];

  var stepsPerEpisode = 300;
  var totalEpisodes = 0;
  var totalSteps = 0;
  var invariantErrors = 0;
  var accidentalGateBreaches = 0;
  var totalStars = 0;
  var totalStickers = 0;

  for (var a = 0; a < episodes.length; a++) {
    var arch = episodes[a];
    var archStars = 0;
    for (var ep = 0; ep < arch.count; ep++) {
      totalEpisodes += 1;
      var rng = createSeededRng(totalEpisodes * 7919 + a * 104729);
      var state = GameEngine.createInitialState();

      for (var step = 0; step < stepsPerEpisode; step++) {
        var action = generateArchetypeAction(arch.name, state, step, rng);
        state = GameEngine.dispatch(state, action, rng);
        totalSteps += 1;

        var check = GameTypes.validateStateInvariants(state);
        if (!check.valid) {
          invariantErrors += 1;
          throw new Error('Invariant failure at episode ' + totalEpisodes + ': ' + check.errors.join(', '));
        }
        if (arch.name === 'ChaoticMasherToddler' && state.parentalReportOpen === true) {
          accidentalGateBreaches += 1;
        }
      }
      archStars += state.stars;
      totalStars += state.stars;
      totalStickers += state.unlockedStickers.length;
    }
    console.log(
      '  [PASS] Archetype ' +
        arch.name +
        ' (' +
        arch.count +
        ' episodes × ' +
        stepsPerEpisode +
        ' steps) | Avg Stars: ' +
        (archStars / arch.count).toFixed(1)
    );
  }

  assert.strictEqual(totalEpisodes, 1000, 'Must run 1,000 episodes');
  assert.strictEqual(totalSteps, 300000, 'Must run 300,000 total steps');
  assert.strictEqual(invariantErrors, 0, 'Must have 0 invariant errors');
  assert.strictEqual(accidentalGateBreaches, 0, 'Must have 0 accidental parental gate breaches');

  console.log('------------------------------------------------------------------------');
  console.log('  Total Episodes Simulated : ' + totalEpisodes);
  console.log('  Total Touch Steps        : ' + totalSteps);
  console.log('  Runtime/Invariant Errors : ' + invariantErrors);
  console.log('  Parental Gate Breaches   : ' + accidentalGateBreaches + ' (100% defended)');
  console.log('  Average Stars Earned     : ' + (totalStars / totalEpisodes).toFixed(1));
  console.log('  Average Stickers Unlocked: ' + (totalStickers / totalEpisodes).toFixed(1) + ' / ' + GameTypes.STICKER_IDS.length);
  console.log('=== 1,000-EPISODE TODDLER QA SIMULATION 100% PASSED ===');

  return {
    passed: true,
    totalEpisodes: totalEpisodes,
    totalSteps: totalSteps,
    invariantErrors: invariantErrors,
    accidentalGateBreaches: accidentalGateBreaches
  };
}

if (require.main === module) {
  runSimulation();
}

module.exports = { runSimulation: runSimulation };
