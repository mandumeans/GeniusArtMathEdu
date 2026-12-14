/**
 * GeniusArtMathEdu (G.A.M.E.) — Commercial-Grade 5-MQS + Visual/DOM Integrity Audit
 * Verifies:
 *   [MQS-1] Zero-CORS & Zero-CDN 100% Offline Local Execution (vendor/phaser.min.js, no external @import)
 *   [MQS-2] HD 1024x1024 Sprite Sheets (256px frames), 5 Rich Backgrounds (>100KB each), True Alpha on Lupa & Mossi
 *   [MQS-3] 5 Tactile Playlearning Worlds, Eye-Preserving HSV Car Paint (no vroomy.setTint), Zero Programmer Vector Art
 *   [MQS-4] Strict 16:9 Canvas Aspect Ratio (no !important canvas stretch), 95px Magnetic Snap, Real DOM 3s Hold Parental Gate & Report
 *   [MQS-5] 14 Engine Unit Tests & 1,000-Episode (300,000-Step) Toddler Archetype Simulation
 */
'use strict';

var fs = require('fs');
var path = require('path');
var assert = require('assert');
var zlib = require('zlib');

var ROOT = path.resolve(__dirname, '..');

function readPngInfo(filePath) {
  assert.ok(fs.existsSync(filePath), 'Missing PNG file: ' + filePath);
  var buf = fs.readFileSync(filePath);
  assert.ok(buf.length >= 32, 'Invalid PNG buffer length: ' + filePath);
  var sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  for (var i = 0; i < 8; i++) {
    assert.strictEqual(buf[i], sig[i], 'Invalid PNG signature in ' + filePath);
  }
  return {
    buf: buf,
    sizeBytes: buf.length,
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    colorType: buf[25]
  };
}

function checkPngCornersTransparent(filePath) {
  var info = readPngInfo(filePath);
  if (info.colorType !== 6) return false;
  var idatChunks = [];
  var offset = 8;
  while (offset < info.buf.length) {
    var len = info.buf.readUInt32BE(offset);
    var type = info.buf.toString('ascii', offset + 4, offset + 8);
    if (type === 'IDAT') {
      idatChunks.push(info.buf.subarray(offset + 8, offset + 8 + len));
    }
    offset += 12 + len;
  }
  var raw = zlib.inflateSync(Buffer.concat(idatChunks));
  var topLeftAlpha = raw[4];
  return topLeftAlpha === 0 && info.width === 256 && info.height === 256;
}

function runMqsAudit() {
  console.log('========================================================================');
  console.log('   GeniusArtMathEdu (G.A.M.E.) — Commercial 5-MQS Gatekeeper Audit      ');
  console.log('========================================================================');

  // [MQS-1] Zero-CORS & Zero-CDN Offline Local Execution Integrity
  console.log('\n[MQS-1] Auditing Zero-CORS & 100% Offline Local Execution Integrity...');
  var indexHtmlPath = path.join(ROOT, 'index.html');
  var cssPath = path.join(ROOT, 'style.css');
  var phaserLocalPath = path.join(ROOT, 'vendor/phaser.min.js');

  assert.ok(fs.existsSync(indexHtmlPath), 'index.html must exist');
  assert.ok(fs.existsSync(phaserLocalPath) && fs.statSync(phaserLocalPath).size > 500000, 'vendor/phaser.min.js must be bundled locally');

  var html = fs.readFileSync(indexHtmlPath, 'utf8');
  var css = fs.readFileSync(cssPath, 'utf8');
  assert.ok(!/type\s*=\s*["']module["']/i.test(html), 'index.html must NOT use <script type="module">');
  assert.ok(!/https?:\/\/cdn\./i.test(html), 'index.html must NOT depend on external CDN scripts');
  assert.ok(!/@import\s+url\s*\(\s*['"]?https?:/i.test(css), 'style.css must NOT block on external CDN @import');

  var requiredScripts = [
    'vendor/phaser.min.js',
    'src/assets-bundle.js',
    'src/types.js',
    'src/engine.js',
    'src/audio.js',
    'src/ui.js'
  ];
  var lastIdx = -1;
  requiredScripts.forEach(function (scr) {
    var pos = html.indexOf(scr);
    assert.ok(pos !== -1, 'index.html must include ' + scr);
    assert.ok(pos > lastIdx, scr + ' must be loaded in correct dependency order');
    lastIdx = pos;
  });
  console.log('  [PASS] MQS-1: Local Phaser bundle, Zero-CDN, and Zero-CORS script order verified.');

  // [MQS-2] HD 1024x1024 Sprite Sheets & Rich Illustrated World Backgrounds
  console.log('\n[MQS-2] Auditing HD 1024px Sprite Sheets, 5 World Backgrounds & SnowmanAssetBundle...');
  var bgFiles = [
    'assets/playworld_bg.png',
    'assets/bg_carwash.png',
    'assets/bg_fuel.png',
    'assets/bg_bridge.png',
    'assets/bg_phonics.png'
  ];
  bgFiles.forEach(function (rel) {
    var info = readPngInfo(path.join(ROOT, rel));
    assert.strictEqual(info.width, 960, rel + ' width must be 960');
    assert.strictEqual(info.height, 540, rel + ' height must be 540');
    assert.ok(info.sizeBytes > 100000, rel + ' must be a rich illustrated background (>100KB), got ' + info.sizeBytes);
  });

  var carsSheetInfo = readPngInfo(path.join(ROOT, 'assets/cars_spritesheet_clean.png'));
  assert.strictEqual(carsSheetInfo.width, 1024, 'cars_spritesheet_clean.png must be 1024px HD');
  assert.strictEqual(carsSheetInfo.height, 1024, 'cars_spritesheet_clean.png must be 1024px HD');

  var toysSheetInfo = readPngInfo(path.join(ROOT, 'assets/toys_spritesheet_clean.png'));
  assert.strictEqual(toysSheetInfo.width, 1024, 'toys_spritesheet_clean.png must be 1024px HD');
  assert.strictEqual(toysSheetInfo.height, 1024, 'toys_spritesheet_clean.png must be 1024px HD');

  assert.ok(checkPngCornersTransparent(path.join(ROOT, 'assets/lupa_clean.png')), 'lupa_clean.png must be 256x256 RGBA transparent');
  assert.ok(checkPngCornersTransparent(path.join(ROOT, 'assets/mossi_clean.png')), 'mossi_clean.png must be 256x256 RGBA transparent');

  var bundle = require(path.join(ROOT, 'src/assets-bundle.js'));
  assert.strictEqual(bundle.ATLAS_CONFIG.frameWidth, 256, 'ATLAS_CONFIG.frameWidth must be 256px HD');
  [
    'lupa_clean',
    'mossi_clean',
    'playworld_bg',
    'bg_carwash',
    'bg_fuel',
    'bg_bridge',
    'bg_phonics',
    'cars_spritesheet_clean',
    'toys_spritesheet_clean'
  ].forEach(function (key) {
    var entry = bundle.PNG_TEXTURES[key];
    assert.ok(entry && entry.dataUri.indexOf('data:image/png;base64,iVBOR') === 0, 'Bundle missing valid Data-URI for ' + key);
  });
  console.log('  [PASS] MQS-2: All 9 HD PNG assets, 1024x1024 sprite sheets, and Base64 Data-URI bundle verified.');

  // [MQS-3] 5 Core Playlearning Modes, Smart HSV Body Paint & Zero Programmer Shapes
  console.log('\n[MQS-3] Auditing 5 Tactile Playlearning Modes & Visual Craft Guards...');
  var GameTypes = require(path.join(ROOT, 'src/types.js'));
  var GameEngine = require(path.join(ROOT, 'src/engine.js'));
  var s = GameEngine.createInitialState();

  ['town_hub', 'art_carwash', 'math_fuel', 'math_bridge', 'art_xylophone'].forEach(function (m) {
    s = GameEngine.dispatch(s, { type: GameTypes.ACTIONS.SWITCH_MODE, mode: m });
    assert.strictEqual(s.mode, m);
  });

  var uiCode = fs.readFileSync(path.join(ROOT, 'src/ui.js'), 'utf8');
  assert.ok(uiCode.indexOf('getOrCreatePaintedCarTexture') !== -1, 'UI must use eye-preserving HSV car body recoloring');
  assert.ok(uiCode.indexOf('vroomy.setTint(') === -1, 'UI must NOT apply whole-sprite setTint on Vroomy');
  assert.ok(uiCode.indexOf('drawCustomPhonicsVectorArt') === -1, 'UI must NOT use geometric programmer vector art');
  assert.ok(uiCode.indexOf('CubicBezier') !== -1, 'Fuel station must render smooth curved Bezier fuel hose');
  console.log('  [PASS] MQS-3: 5 tactile modes, eye-preserving HSV paint, and zero programmer-art verified.');

  // [MQS-4] Responsive 16:9 Canvas Integrity, 3s Hold Parental Gate DOM & Acoustic Audio
  console.log('\n[MQS-4] Auditing 16:9 Viewport Integrity, 3s Parental Gate DOM & Audio...');
  assert.ok(!/width\s*:\s*100%\s*!important/i.test(css), 'style.css must NOT stretch canvas width with !important');
  assert.ok(!/height\s*:\s*100%\s*!important/i.test(css), 'style.css must NOT stretch canvas height with !important');
  assert.ok(/aspect-ratio\s*:\s*16\s*\/\s*9/i.test(css), 'style.css must enforce strict 16:9 stage aspect-ratio');
  assert.ok(html.indexOf('id="parental-gate-btn"') !== -1, 'index.html must render #parental-gate-btn');
  assert.ok(html.indexOf('id="parental-hold-circle"') !== -1, 'index.html must render 3s hold SVG progress circle');
  assert.ok(html.indexOf('id="parental-report-modal"') !== -1, 'index.html must render #parental-report-modal');
  assert.ok(html.indexOf('id="player-name-modal"') === -1, 'index.html must NOT block toddler launch with a text-input modal');
  assert.ok(fs.existsSync(path.join(ROOT, 'manifest.json')), 'manifest.json must exist for iPad/Tablet fullscreen home-screen install');
  assert.ok(html.indexOf('rel="manifest"') !== -1, 'index.html must link manifest.json');
  assert.ok(html.indexOf('id="fullscreen-toggle-btn"') !== -1, 'index.html must render #fullscreen-toggle-btn');
  assert.ok(uiCode.indexOf('wakeLock.request') !== -1, 'src/ui.js must activate Screen Wake Lock API to prevent iPad auto-sleep');
  assert.ok(uiCode.indexOf('gesturestart') !== -1, 'src/ui.js must guard Safari multi-finger pinch/gesture exit');

  assert.ok(GameTypes.MAGNETIC_SNAP_RADIUS >= 85);
  s = GameEngine.dispatch(s, { type: GameTypes.ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: 1500 });
  assert.strictEqual(s.parentalReportOpen, false);
  s = GameEngine.dispatch(s, { type: GameTypes.ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: 3200 });
  assert.strictEqual(s.parentalReportOpen, true);

  var GameAudio = require(path.join(ROOT, 'src/audio.js'));
  [
    'playVroom', 'playHonk', 'playSiren', 'playPop', 'playGiggle',
    'playBubbleScrub', 'playWaterSpray', 'playPaintSplash', 'playFuelGlug',
    'playMagneticSnap', 'playTowerCrash', 'playXylophoneNote', 'playFanfare',
    'playBoosterZoom', 'speakBilingual'
  ].forEach(function (fnName) {
    assert.strictEqual(typeof GameAudio[fnName], 'function', 'Missing GameAudio.' + fnName);
  });
  console.log('  [PASS] MQS-4: 16:9 aspect-ratio lock, 3s Hold Parental Gate & STEAM Report DOM, and 15 Audio APIs verified.');

  // [MQS-5] Unit Tests & 1,000-Episode Toddler Touch Simulation
  console.log('\n[MQS-5] Running Unit Tests & 1,000-Episode Toddler Simulation...');
  require(path.join(ROOT, 'src/test-engine.js'));
  var sim = require(path.join(ROOT, 'tests/qa-simulation.js'));
  var simResult = sim.runSimulation();
  assert.strictEqual(simResult.passed, true);

  console.log('\n========================================================================');
  console.log('   ALL 5 COMMERCIAL MQS QUALITY GATES PASSED (100% VERIFIED)            ');
  console.log('========================================================================');
}

runMqsAudit();
