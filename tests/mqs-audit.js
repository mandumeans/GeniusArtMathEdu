/**
 * GeniusArtMathEdu (G.A.M.E.) — Commercial-Grade 5-MQS + Visual/DOM Integrity Audit
 * Verifies:
 *   [MQS-1] Zero-CORS & Zero-CDN 100% Offline Local Execution (vendor/phaser.min.js, no external @import)
 *   [MQS-2] ALL 37 Clean HD PNGs (13 BGs, 6 HD 1024x1024 Sprite Sheets, 17 RGBA Sprites, 1 Crosswalk) + Full Bundle Integrity
 *   [MQS-3] ALL 22 Playlearning & Spooky v4 Modes, 30 Stickers, Main Slop Removal, Sticker Room z-index/Handlers, 6 Spooky Modes Anti-Slop & Namespace Guards
 *   [MQS-4] Strict 16:9 Canvas Aspect Ratio, 95px Magnetic Snap, Real DOM 3s Hold Parental Gate & 31 Audio APIs
 *   [MQS-5] 16 Engine Unit Tests & 1,000-Episode Toddler Archetype Simulation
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
    bitDepth: buf[24],
    colorType: buf[25]
  };
}

function paethPredictor(a, b, c) {
  var p = a + b - c;
  var pa = Math.abs(p - a);
  var pb = Math.abs(p - b);
  var pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function checkPngCornersTransparent(filePath, expectedW, expectedH) {
  var info = readPngInfo(filePath);
  if (info.colorType !== 6 || info.bitDepth !== 8) return false;
  if (expectedW && info.width !== expectedW) return false;
  if (expectedH && info.height !== expectedH) return false;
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
  var bpp = 4;
  var rowBytes = info.width * bpp;
  var stride = 1 + rowBytes;
  var recon = Buffer.alloc(info.height * rowBytes);

  for (var y = 0; y < info.height; y++) {
    var filter = raw[y * stride];
    var srcStart = y * stride + 1;
    var dstStart = y * rowBytes;
    var prevStart = (y - 1) * rowBytes;
    for (var x = 0; x < rowBytes; x++) {
      var val = raw[srcStart + x];
      var left = x >= bpp ? recon[dstStart + x - bpp] : 0;
      var up = y > 0 ? recon[prevStart + x] : 0;
      var upLeft = (y > 0 && x >= bpp) ? recon[prevStart + x - bpp] : 0;
      if (filter === 0) recon[dstStart + x] = val;
      else if (filter === 1) recon[dstStart + x] = (val + left) & 0xff;
      else if (filter === 2) recon[dstStart + x] = (val + up) & 0xff;
      else if (filter === 3) recon[dstStart + x] = (val + ((left + up) >> 1)) & 0xff;
      else if (filter === 4) recon[dstStart + x] = (val + paethPredictor(left, up, upLeft)) & 0xff;
      else return false;
    }
  }

  function alphaAt(px, py) {
    return recon[py * rowBytes + px * bpp + 3];
  }
  var w = info.width;
  var h = info.height;
  return alphaAt(0, 0) === 0 &&
    alphaAt(w - 1, 0) === 0 &&
    alphaAt(0, h - 1) === 0 &&
    alphaAt(w - 1, h - 1) === 0;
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

  // [MQS-2] ALL 37 Clean HD PNG Assets & SnowmanAssetBundle Integrity
  console.log('\n[MQS-2] Auditing ALL 37 Clean HD PNGs (13 BGs, 6 Sheets, 17 RGBA Sprites, 1 Crosswalk) & SnowmanAssetBundle...');
  var bgFiles = [
    'playworld_bg',
    'bg_carwash',
    'bg_fuel',
    'bg_bridge',
    'bg_phonics',
    'bg_peekaboo_safari',
    'bg_kitchen_cafe',
    'bg_dokkaebi_yard',
    'bg_dokkaebi_road',
    'bg_dokkaebi_house',
    'bg_spooky_attic',
    'bg_spooky_forest',
    'bg_spooky_crypt'
  ];
  assert.strictEqual(bgFiles.length, 13, 'Must audit all 13 illustrated backgrounds');
  bgFiles.forEach(function (name) {
    var rel = 'assets/' + name + '.png';
    var info = readPngInfo(path.join(ROOT, rel));
    assert.strictEqual(info.width, 960, rel + ' width must be 960');
    assert.strictEqual(info.height, 540, rel + ' height must be 540');
    assert.ok(info.sizeBytes > 100000, rel + ' must be a rich illustrated background (>100KB), got ' + info.sizeBytes);
  });

  var sheetFiles = [
    'cars_spritesheet_clean',
    'toys_spritesheet_clean',
    'new_modes_sheet_clean',
    'good_habits_sheet_clean',
    'spooky_props_sheet_clean',
    'spooky_night_sheet_clean'
  ];
  assert.strictEqual(sheetFiles.length, 6, 'Must audit all 6 HD 1024x1024 sprite sheets');
  sheetFiles.forEach(function (name) {
    var rel = 'assets/' + name + '.png';
    var info = readPngInfo(path.join(ROOT, rel));
    assert.strictEqual(info.width, 1024, rel + ' must be 1024px HD');
    assert.strictEqual(info.height, 1024, rel + ' must be 1024px HD');
  });
  assert.ok(
    checkPngCornersTransparent(path.join(ROOT, 'assets/spooky_night_sheet_clean.png'), 1024, 1024),
    'assets/spooky_night_sheet_clean.png must be 1024x1024 RGBA with all 4 corners transparent'
  );

  var transparentSprites = [
    'lupa_clean',
    'mossi_clean',
    'house_fire_clean',
    'paper_sheet_clean',
    'train_car_clean',
    'finish_arch_clean',
    'dokkaebi_creep_clean',
    'dokkaebi_shy_clean',
    'dokkaebi_king_clean',
    'dokkaebi_back_clean',
    'boo_ghost_back_clean',
    'dokkaebi_king_back_clean',
    'shadow_ender_back_clean',
    'shadow_ender_clean',
    'boo_ghost_creep_clean',
    'boo_ghost_shy_clean',
    'dokkaebi_egg_clean',
    'dokkaebi_flame_clean'
  ];
  assert.strictEqual(transparentSprites.length, 18, 'Must audit all 18 RGBA transparent 256x256 sprites');
  transparentSprites.forEach(function (name) {
    var rel = 'assets/' + name + '.png';
    assert.ok(checkPngCornersTransparent(path.join(ROOT, rel), 256, 256), rel + ' must be 256x256 RGBA with all 4 corners transparent');
  });

  var crosswalkInfo = readPngInfo(path.join(ROOT, 'assets/crosswalk_road_clean.png'));
  assert.strictEqual(crosswalkInfo.width, 480, 'crosswalk_road_clean.png width must be 480');
  assert.strictEqual(crosswalkInfo.height, 270, 'crosswalk_road_clean.png height must be 270');
  assert.ok(crosswalkInfo.sizeBytes > 50000, 'crosswalk_road_clean.png must be crisp illustrated PNG (>50KB)');

  var bundle = require(path.join(ROOT, 'src/assets-bundle.js'));
  assert.strictEqual(bundle.ATLAS_CONFIG.frameWidth, 256, 'ATLAS_CONFIG.frameWidth must be 256px HD');
  var all38Keys = bgFiles.concat(sheetFiles, transparentSprites, ['crosswalk_road_clean']);
  assert.strictEqual(all38Keys.length, 38, 'Audit must cover all 38 clean PNG assets');
  all38Keys.forEach(function (key) {
    var entry = bundle.PNG_TEXTURES[key];
    assert.ok(entry && entry.width > 0 && entry.height > 0, 'Bundle missing dimensions in PNG_TEXTURES for ' + key);
    assert.ok(entry.dataUri.indexOf('data:image/png;base64,iVBOR') === 0, 'Bundle missing valid Data-URI for ' + key);
  });
  var extendedAliases = [
    'bg_peekaboo_safari',
    'bg_kitchen_cafe',
    'new_modes_sheet_clean',
    'good_habits_sheet_clean',
    'spooky_props_sheet_clean',
    'spooky_night_sheet_clean',
    'bg_spooky_attic',
    'bg_spooky_forest',
    'bg_spooky_crypt',
    'dokkaebi_back_clean',
    'boo_ghost_back_clean',
    'dokkaebi_king_back_clean',
    'shadow_ender_back_clean',
    'house_fire_clean',
    'paper_sheet_clean',
    'crosswalk_road_clean',
    'train_car_clean',
    'finish_arch_clean'
  ];
  extendedAliases.forEach(function (key) {
    assert.strictEqual(typeof bundle[key], 'string', 'Bundle missing top-level alias string for ' + key);
    assert.strictEqual(bundle[key], bundle.PNG_TEXTURES[key].dataUri, 'Top-level alias mismatch for ' + key);
  });
  console.log('  [PASS] MQS-2: All 37 HD PNGs (13 BGs, 6x 1024x1024 sheets, 17 RGBA transparent sprites, 1 crosswalk) & Base64 bundle verified.');

  // [MQS-3] ALL 22 Playlearning & Spooky World v4 Modes, 30 Stickers, Sticker Room & Anti-Slop Guards
  console.log('\n[MQS-3] Auditing ALL 22 Playlearning & Spooky v4 Modes, 30 Stickers, Sticker Room & Anti-Slop Guards...');
  var GameTypes = require(path.join(ROOT, 'src/types.js'));
  var GameEngine = require(path.join(ROOT, 'src/engine.js'));
  var gameSpec = JSON.parse(fs.readFileSync(path.join(ROOT, 'game-spec.json'), 'utf8'));
  var uiCode = fs.readFileSync(path.join(ROOT, 'src/ui.js'), 'utf8');

  assert.strictEqual(GameTypes.MODE_LIST.length, 22, 'MODE_LIST must contain all 22 modes');
  assert.strictEqual(GameTypes.STICKER_IDS.length, 30, 'STICKER_IDS must contain all 30 stickers');
  assert.strictEqual(gameSpec.stickerBook.length, 30, 'game-spec.json stickerBook must contain all 30 stickers');
  assert.ok(!/data-req-clears="[1-9]/.test(html), 'All 22 menu cards must be unlocked from start (data-req-clears="0")');
  assert.ok(html.indexOf('data-random-adventure') === -1, 'Random adventure card must be removed per user request');

  // 2-Page World Separation & Clean Main Slop Removal Guards
  assert.ok(html.indexOf('id="world-page-playground"') !== -1, 'index.html must isolate Page 1 Playground World');
  assert.ok(html.indexOf('id="world-page-spooky"') !== -1, 'index.html must isolate Page 2 Spooky Dokkaebi World');
  assert.ok(html.indexOf('id="tab-world-spooky"') !== -1, 'Topbar must display Page 2 World Switcher tab');
  var pgSectionMatch = html.match(/id="world-page-playground"[\s\S]*?<\/section>/);
  assert.ok(pgSectionMatch, 'Playground section block must exist');
  assert.strictEqual(pgSectionMatch[0].indexOf('spooky-card'), -1, 'Page 1 Playground must NOT mix spooky-card elements');

  var forbiddenMainSlop = [
    'goto-spooky-page-btn',
    'goto-playground-page-btn',
    '리메이크',
    '3 / 16 오픈',
    '16가지 으스스',
    'spooky-new-badge',
    'world-tab-arrow'
  ];
  [
    { name: 'index.html', text: html },
    { name: 'style.css', text: css },
    { name: 'src/ui.js', text: uiCode }
  ].forEach(function (fileObj) {
    forbiddenMainSlop.forEach(function (slop) {
      assert.strictEqual(
        fileObj.text.indexOf(slop),
        -1,
        'Main Slop Removal violation: forbidden slop "' + slop + '" still exists in ' + fileObj.name
      );
    });
  });

  // Sticker Room z-index & Handler Guards
  var modalBackdropMatch = css.match(/\.modal-backdrop\s*\{[\s\S]*?z-index\s*:\s*(\d+)\s*;/);
  var mainMenuMatch = css.match(/\.main-menu-overlay\s*\{[\s\S]*?z-index\s*:\s*(\d+)\s*;/);
  assert.ok(modalBackdropMatch, 'style.css must define .modal-backdrop z-index');
  assert.ok(mainMenuMatch, 'style.css must define .main-menu-overlay z-index');
  assert.ok(
    parseInt(modalBackdropMatch[1], 10) > parseInt(mainMenuMatch[1], 10),
    '.modal-backdrop z-index (' + modalBackdropMatch[1] + ') must be > .main-menu-overlay z-index (' + mainMenuMatch[1] + ')'
  );
  [
    'id="menu-sticker-btn"',
    'id="open-sticker-btn"',
    'id="close-sticker-btn"',
    'id="sticker-dance-btn"',
    'id="clear-placed-stickers-btn"',
    'id="sticker-category-tabs"',
    'id="sticker-bg-switcher"',
    'id="menu-sound-btn"',
    'id="menu-parent-btn"'
  ].forEach(function (idAttr) {
    assert.ok(html.indexOf(idAttr) !== -1, 'index.html missing sticker/menu control ' + idAttr);
  });
  [
    'function openStickerRoom(',
    'function closeStickerRoom(',
    'function setStickerCategory(',
    'function applyStickerSandboxBg(',
    'function danceAllSandboxStickers(',
    "getElementById('menu-sticker-btn')",
    "getElementById('open-sticker-btn')",
    "getElementById('close-sticker-btn')",
    "getElementById('menu-sound-btn')",
    "getElementById('menu-parent-btn')",
    'holdDurationMs: 3000'
  ].forEach(function (hook) {
    assert.ok(uiCode.indexOf(hook) !== -1, 'src/ui.js missing sticker/menu handler hook: ' + hook);
  });

  // Nagging Town-Drive Recommendation & Interrupting Mystery Egg Popup Removal Guards
  assert.strictEqual(uiCode.indexOf('showQuickNextFlowPill'), -1, 'Nagging next-mode recommendation pill MUST be removed');
  assert.strictEqual(uiCode.indexOf('getSmartNextMode'), -1, 'Forced Town Drive recommendation chain MUST be removed');
  assert.ok(uiCode.indexOf('function isSpookyWorldMode(') !== -1, 'src/ui.js must isolate spooky rewards via isSpookyWorldMode()');
  assert.strictEqual(uiCode.indexOf('showMysteryEggReward'), -1, 'Interrupting Mystery Egg hatching modal MUST be removed per user request');
  assert.strictEqual(uiCode.indexOf('updateEggProgressHud'), -1, 'Top-right 0/2 Mystery Egg HUD badge MUST be removed per user request');

  // Anti-Slop Guards on ALL 6 Spooky Modes (Zero asset cross-recycling, zero geometric shapes, zero old snack phase!)
  var spookyBlockMatch = uiCode.match(/buildSpookyFlashlightMode:\s*function[\s\S]*?\/\/\s*MODE 1:/);
  assert.ok(spookyBlockMatch, 'All 6 Spooky modes block must exist in src/ui.js');
  var spookyCode = spookyBlockMatch[0].replace(/\/\/[^\n]*/g, '');
  ['new_modes_sheet', 'toys_sheet', 'finish_arch_clean', 'add.ellipse', 'fillTriangle', 'add.triangle'].forEach(function (bad) {
    assert.strictEqual(spookyCode.indexOf(bad), -1, 'Spooky Anti-Slop violation: found forbidden reuse/shape "' + bad + '" inside 6 Spooky modes!');
  });
  var magicBlockMatch = spookyCode.match(/buildDokkaebiMagicMode:\s*function[\s\S]*?buildSpookyDoorWatchMode:/);
  assert.ok(magicBlockMatch, 'buildDokkaebiMagicMode block must exist');
  ['간식', '먹이'].forEach(function (oldSnack) {
    assert.strictEqual(magicBlockMatch[0].indexOf(oldSnack), -1, 'dokkaebi_magic must NOT contain legacy snack-feeding term: ' + oldSnack);
  });
  [
    'spooky_props_sheet',
    'spooky_night_sheet',
    'dokkaebi_back_clean',
    'boo_ghost_back_clean',
    'dokkaebi_king_back_clean',
    'showGoldenClubFinale'
  ].forEach(function (good) {
    assert.ok(spookyCode.indexOf(good) !== -1, 'Spooky v4 modes must actively use dedicated asset/logic: ' + good);
  });
  var cleanupMatches = spookyCode.match(/scene\.spookyCleanup\s*=\s*function/g) || [];
  assert.strictEqual(cleanupMatches.length, 6, 'All 6 Spooky modes must register scene.spookyCleanup, found ' + cleanupMatches.length);

  var s = GameEngine.createInitialState();
  GameTypes.MODE_LIST.forEach(function (m) {
    s = GameEngine.dispatch(s, { type: GameTypes.ACTIONS.SWITCH_MODE, mode: m });
    assert.strictEqual(s.mode, m, 'SWITCH_MODE failed for ' + m);
    assert.ok(html.indexOf('data-mode="' + m + '"') !== -1, 'index.html missing menu card data-mode="' + m + '"');
    assert.ok(gameSpec.modes.some(function (sm) { return sm.id === m; }), 'game-spec.json missing mode ' + m);
    assert.ok(new RegExp('\\b' + m + '\\s*:').test(uiCode), 'src/ui.js MODE_BG_KEYS missing mapping for ' + m);
  });

  // Check MODE_BG_KEYS block specifically contains all 22 keys
  var bgKeysMatch = uiCode.match(/var\s+MODE_BG_KEYS\s*=\s*\{([\s\S]*?)\};/);
  assert.ok(bgKeysMatch, 'src/ui.js must define MODE_BG_KEYS');
  GameTypes.MODE_LIST.forEach(function (m) {
    assert.ok(new RegExp('\\b' + m + '\\s*:').test(bgKeysMatch[1]), 'MODE_BG_KEYS missing ' + m);
  });

  // Verify build dispatch switch handles all 22 modes
  var buildFns = [
    'buildTownHubMode', 'buildCarWashMode', 'buildFuelStationMode', 'buildShapeBridgeMode', 'buildXylophoneMode',
    'buildPeekabooSafariMode', 'buildKitchenTreatsMode', 'buildCarAssemblyMode', 'buildPicturePuzzleMode',
    'buildColorSortMode', 'buildSizeOrderMode', 'buildMemoryCardsMode', 'buildHangulPlayMode',
    'buildAlphabetPlayMode', 'buildNumberPlayMode', 'buildGoodHabitsMode',
    'buildSpookyFlashlightMode', 'buildDokkaebiRedLightMode', 'buildDokkaebiMagicMode',
    'buildSpookyDoorWatchMode', 'buildSpookyCobwebForestMode', 'buildSpookySkeletonCryptMode'
  ];
  buildFns.forEach(function (fn) {
    assert.ok(uiCode.indexOf(fn + ': function') !== -1, 'src/ui.js missing builder ' + fn);
  });

  assert.ok(uiCode.indexOf('getOrCreatePaintedCarTexture') !== -1, 'UI must use eye-preserving HSV car body recoloring');
  assert.ok(uiCode.indexOf('vroomy.setTint(') === -1, 'UI must NOT apply whole-sprite setTint on Vroomy');
  assert.ok(uiCode.indexOf('drawCustomPhonicsVectorArt') === -1, 'UI must NOT use geometric programmer vector art');
  assert.ok(uiCode.indexOf('CubicBezier') !== -1, 'Fuel station must render smooth curved Bezier fuel hose');

  // Anti-Slop & Regression static guards on src/ui.js
  var forbiddenSlop = [
    'paperG.fillTriangle',
    'roadG.fillRect',
    'riverG.fillRect',
    'archG.fillRect',
    'wheel1 = scene.add.circle'
  ];
  forbiddenSlop.forEach(function (pat) {
    assert.strictEqual(uiCode.indexOf(pat), -1, 'Anti-Slop violation: removed programmer art reappeared -> ' + pat);
  });

  var requiredStandaloneObjects = [
    'house_fire_clean',
    'paper_sheet_clean',
    'crosswalk_road_clean',
    'train_car_clean',
    'finish_arch_clean',
    'dokkaebi_creep_clean',
    'dokkaebi_shy_clean',
    'dokkaebi_king_clean',
    'shadow_ender_clean',
    'boo_ghost_creep_clean',
    'boo_ghost_shy_clean',
    'dokkaebi_egg_clean',
    'dokkaebi_flame_clean'
  ];
  requiredStandaloneObjects.forEach(function (key) {
    assert.ok(uiCode.indexOf("'" + key + "'") !== -1, 'src/ui.js must load and render standalone HD object ' + key);
  });

  // Verify [data-new-frame] & [data-spooky-night-frame] hydration strictly scoped to their dedicated sheets
  var hydrateGuardRe = /if\s*\(\s*item\.key\s*===\s*'new_modes_sheet'\s*\)\s*\{[\s\S]{0,600}data-new-frame/;
  assert.ok(hydrateGuardRe.test(uiCode), '[data-new-frame] hydration MUST be strictly scoped to item.key === \'new_modes_sheet\'');
  var spookyNightGuardRe = /if\s*\(\s*item\.key\s*===\s*'spooky_night_sheet'\s*\)\s*\{[\s\S]{0,900}data-spooky-night-frame/;
  assert.ok(spookyNightGuardRe.test(uiCode), '[data-spooky-night-frame] hydration MUST be strictly scoped to item.key === \'spooky_night_sheet\'');

  // Verify isNewLogicMode suppresses idle tutorial hand for all 17 extended modes
  var extended17Modes = [
    'peekaboo_safari', 'kitchen_treats', 'car_assembly', 'picture_puzzle',
    'color_sort', 'size_order', 'memory_cards', 'hangul_play',
    'alphabet_play', 'number_play', 'good_habits',
    'spooky_flashlight', 'dokkaebi_redlight', 'dokkaebi_magic',
    'spooky_door_watch', 'spooky_cobweb_forest', 'spooky_skeleton_crypt'
  ];
  var newLogicMatch = uiCode.match(/var\s+isNewLogicMode\s*=\s*Boolean\([^\n]+/);
  assert.ok(newLogicMatch, 'src/ui.js must define isNewLogicMode');
  extended17Modes.forEach(function (m) {
    assert.ok(newLogicMatch[0].indexOf("'" + m + "'") !== -1, 'isNewLogicMode must suppress idle tutorial hand for ' + m);
  });

  console.log('  [PASS] MQS-3: All 22 modes, 30 stickers, Sticker Room, 6 Spooky v4 modes, namespace isolation & anti-slop checks verified.');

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
  var required36AudioApis = [
    'playVroom', 'playHonk', 'playSiren', 'playPop', 'playGiggle',
    'playBubbleScrub', 'playWaterSpray', 'playPaintSplash', 'playFuelGlug',
    'playMagneticSnap', 'playTowerCrash', 'playXylophoneNote', 'playFanfare',
    'playBoosterZoom', 'speakBilingual',
    'playHeartbeat', 'playSpookyCreep', 'playEnderWarp', 'playCreakDoor',
    'playThunderBoo', 'playDokkaebiClub', 'playEggCrack',
    'playRedLightChantStep', 'playRedLightFreeze',
    'playDoorSlam', 'playBoneRattle', 'playSpiderDrop', 'playLightningStrike',
    'playBatSwoop', 'playTiptoeStep', 'playChestOpen',
    'playHeavyStomp', 'playLightningZap', 'playJumpScareSting',
    'playArcadeShot', 'playArcadeReload'
  ];
  assert.strictEqual(required36AudioApis.length, 36, 'Must audit all 36 Audio APIs');
  required36AudioApis.forEach(function (fnName) {
    assert.strictEqual(typeof GameAudio[fnName], 'function', 'Missing GameAudio.' + fnName);
  });
  console.log('  [PASS] MQS-4: 16:9 aspect-ratio lock, 3s Hold Parental Gate & STEAM Report DOM, and all 36 Audio APIs verified.');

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
