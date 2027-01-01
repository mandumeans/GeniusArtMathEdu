/**
 * GeniusArtMathEdu (G.A.M.E.) — Commercial-Grade 5-MQS + Visual/DOM Integrity Audit
 * Verifies:
 *   [MQS-1] Zero-CORS & Zero-CDN 100% Offline Local Execution (vendor/phaser.min.js, no external @import)
 *   [MQS-2] ALL 41 Clean HD PNGs (13 BGs, 9 HD 1024x1024 Sprite Sheets, 18 RGBA Sprites, 1 Crosswalk) + Full Bundle Integrity
 *   [MQS-3] ALL 25 Playlearning & Spooky v5 Modes (9 Spooky), Good Habits 24-Rule Fisher-Yates Expansion, 33 Stickers, Living Car Town v1, Main Slop Removal, Sticker Room z-index/Handlers, 9 Spooky Modes Anti-Slop & Namespace Guards
 *   [MQS-4] Strict 16:9 Canvas Aspect Ratio, 95px Magnetic Snap, Real DOM 3s Hold Parental Gate & 47 Audio APIs
 *   [MQS-5] 19 Engine Unit Tests & 1,000-Episode Toddler Archetype Simulation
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

  // [MQS-2] ALL 41 Clean HD PNG Assets & SnowmanAssetBundle Integrity
  console.log('\n[MQS-2] Auditing ALL 41 Clean HD PNGs (13 BGs, 9 Sheets, 18 RGBA Sprites, 1 Crosswalk) & SnowmanAssetBundle...');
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
    'good_habits_extra_sheet_clean',
    'spooky_props_sheet_clean',
    'spooky_night_sheet_clean',
    'town_props_sheet_clean',
    'dokkaebi_more_sheet_clean'
  ];
  assert.strictEqual(sheetFiles.length, 9, 'Must audit all 9 HD 1024x1024 sprite sheets');
  sheetFiles.forEach(function (name) {
    var rel = 'assets/' + name + '.png';
    var info = readPngInfo(path.join(ROOT, rel));
    assert.strictEqual(info.width, 1024, rel + ' must be 1024px HD');
    assert.strictEqual(info.height, 1024, rel + ' must be 1024px HD');
  });
  assert.ok(
    checkPngCornersTransparent(path.join(ROOT, 'assets/good_habits_extra_sheet_clean.png'), 1024, 1024),
    'assets/good_habits_extra_sheet_clean.png must be 1024x1024 RGBA with all 4 corners transparent'
  );
  assert.ok(
    checkPngCornersTransparent(path.join(ROOT, 'assets/spooky_night_sheet_clean.png'), 1024, 1024),
    'assets/spooky_night_sheet_clean.png must be 1024x1024 RGBA with all 4 corners transparent'
  );
  assert.ok(
    checkPngCornersTransparent(path.join(ROOT, 'assets/town_props_sheet_clean.png'), 1024, 1024),
    'assets/town_props_sheet_clean.png must be 1024x1024 RGBA with all 4 corners transparent'
  );
  assert.ok(
    checkPngCornersTransparent(path.join(ROOT, 'assets/dokkaebi_more_sheet_clean.png'), 1024, 1024),
    'assets/dokkaebi_more_sheet_clean.png must be 1024x1024 RGBA with all 4 corners transparent'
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
  var all41Keys = bgFiles.concat(sheetFiles, transparentSprites, ['crosswalk_road_clean']);
  assert.strictEqual(all41Keys.length, 41, 'Audit must cover all 41 clean PNG assets');
  all41Keys.forEach(function (key) {
    var entry = bundle.PNG_TEXTURES[key];
    assert.ok(entry && entry.width > 0 && entry.height > 0, 'Bundle missing dimensions in PNG_TEXTURES for ' + key);
    assert.ok(entry.dataUri.indexOf('data:image/png;base64,iVBOR') === 0, 'Bundle missing valid Data-URI for ' + key);
  });
  var extendedAliases = [
    'bg_peekaboo_safari',
    'bg_kitchen_cafe',
    'new_modes_sheet_clean',
    'good_habits_sheet_clean',
    'good_habits_extra_sheet_clean',
    'spooky_props_sheet_clean',
    'spooky_night_sheet_clean',
    'town_props_sheet_clean',
    'dokkaebi_more_sheet_clean',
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
  console.log('  [PASS] MQS-2: All 41 HD PNGs (13 BGs, 9x 1024x1024 sheets, 18 RGBA transparent sprites, 1 crosswalk) & Base64 bundle verified.');

  // [MQS-3] ALL 25 Playlearning & Spooky World v5 Modes (9 Spooky), 33 Stickers, Sticker Room & Anti-Slop Guards
  console.log('\n[MQS-3] Auditing ALL 25 Playlearning & Spooky v5 Modes, 33 Stickers, Sticker Room & Anti-Slop Guards...');
  var GameTypes = require(path.join(ROOT, 'src/types.js'));
  var GameEngine = require(path.join(ROOT, 'src/engine.js'));
  var gameSpec = JSON.parse(fs.readFileSync(path.join(ROOT, 'game-spec.json'), 'utf8'));
  var uiCode = fs.readFileSync(path.join(ROOT, 'src/ui.js'), 'utf8');

  assert.strictEqual(GameTypes.MODE_LIST.length, 25, 'MODE_LIST must contain all 25 modes');
  assert.strictEqual(GameTypes.STICKER_IDS.length, 33, 'STICKER_IDS must contain all 33 stickers');
  assert.strictEqual(gameSpec.stickerBook.length, 33, 'game-spec.json stickerBook must contain all 33 stickers');
  assert.strictEqual(/0\s*\/\s*30/.test(html), false, 'index.html must NOT retain stale 0/30 sticker counter');
  assert.ok(!/data-req-clears="[1-9]/.test(html), 'All 25 menu cards must be unlocked from start (data-req-clears="0")');
  assert.ok(html.indexOf('data-random-adventure') === -1, 'Random adventure card must be removed per user request');

  // 2-Page World Separation & 3x3 Spooky Grid Check
  assert.ok(html.indexOf('id="world-page-playground"') !== -1, 'index.html must isolate Page 1 Playground World');
  assert.ok(html.indexOf('id="world-page-spooky"') !== -1, 'index.html must isolate Page 2 Spooky Dokkaebi World');
  assert.ok(html.indexOf('id="tab-world-spooky"') !== -1, 'Topbar must display Page 2 World Switcher tab');
  var pgSectionMatch = html.match(/id="world-page-playground"[\s\S]*?<\/section>/);
  assert.ok(pgSectionMatch, 'Playground section block must exist');
  assert.strictEqual(pgSectionMatch[0].indexOf('spooky-card'), -1, 'Page 1 Playground must NOT mix spooky-card elements');
  var spSectionMatch = html.match(/id="world-page-spooky"[\s\S]*?<\/section>/);
  assert.ok(spSectionMatch, 'Spooky section block must exist');
  var spCardMatches = spSectionMatch[0].match(/class="menu-game-card spooky-card/g) || [];
  assert.strictEqual(spCardMatches.length, 9, 'Page 2 #spooky-menu-grid must render 9 spooky cards (3x3), found ' + spCardMatches.length);
  assert.ok(/\.main-menu-grid\.spooky-grid\s*\{[\s\S]*?grid-template-rows\s*:\s*repeat\(\s*3\s*,/i.test(css), 'style.css .spooky-grid must enforce 3x3 grid rows');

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

  // New Tip-Peek Hide-and-Seek Dokkaebi Magic (dokkaebi_magic) Audit
  assert.ok(html.indexOf('가구 뒤 삐죽! 숨은 도깨비 찾기') !== -1, 'index.html dokkaebi_magic subtitle must be "가구 뒤 삐죽! 숨은 도깨비 찾기"');
  var dmCode = magicBlockMatch[0];
  [
    'ALL_SLOTS',
    'TIP_PEEK_SHIFTS',
    'closed_door',
    'peekDir',
    'hiderSpr',
    'propSpr',
    'decoySpr',
    'DECOY_PROPS',
    '도토리묵',
    '매운 고추',
    '송편',
    'dokkaebi_shy_clean',
    'boo_ghost_shy_clean',
    'dokkaebi_king_clean',
    'spooky_props_sheet',
    'spooky_night_sheet',
    'showGoldenClubFinale',
    '_baseScaleX',
    '_baseScaleY',
    'bringToTop(blackoutRect)',
    'removeFromList(trackedTimers',
    'removeFromList(trackedTweens',
    'lastMissVoiceAt',
    'killTweensOf(so.hiderSpr)',
    "modeContainer.sort('depth')",
    'setAlpha(1)',
    'scene.lupaContainer.setVisible(false)',
    'scene.mossiContainer.setVisible(false)',
    'scene.lupaContainer.setVisible(true)',
    'scene.mossiContainer.setVisible(true)'
  ].forEach(function (reqToken) {
    assert.ok(dmCode.indexOf(reqToken) !== -1, 'buildDokkaebiMagicMode missing required Tip-Peek logic: ' + reqToken);
  });
  assert.strictEqual(dmCode.indexOf('tile_gate'), -1, 'buildDokkaebiMagicMode must NOT use open-arch tile_gate');
  assert.strictEqual(dmCode.indexOf('peekRatio'), -1, 'buildDokkaebiMagicMode must remove unused peekRatio dead code');
  assert.strictEqual(dmCode.indexOf('tipPx'), -1, 'buildDokkaebiMagicMode must replace fixed tipPx with proportional/calibrated placement');
  assert.ok(dmCode.indexOf('t: 0.36') !== -1, 'cauldron bounds must use opaque body t: 0.36');
  assert.strictEqual(
    /spooky_night_sheet['"]?\s*,\s*6\b/.test(dmCode),
    false,
    'buildDokkaebiMagicMode MUST NEVER use spooky_night_sheet frame 6'
  );

  // Real PNG Pixel-Alpha Compositing Occlusion Audit for ALL valid (prop, monster, dir) combos!
  function decodePngRgba(filePath) {
    var info = readPngInfo(filePath);
    var idatChunks = [];
    var offset = 8;
    while (offset < info.buf.length) {
      var len = info.buf.readUInt32BE(offset);
      var type = info.buf.toString('ascii', offset + 4, offset + 8);
      if (type === 'IDAT') idatChunks.push(info.buf.subarray(offset + 8, offset + 8 + len));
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
      }
    }
    return { w: info.width, h: info.height, data: recon };
  }
  function extractAlphaFrame(png, cols, rows, frameIdx) {
    var fw = png.w / cols;
    var fh = png.h / rows;
    var r = Math.floor(frameIdx / cols);
    var c = frameIdx % cols;
    var alpha = new Uint8Array(fw * fh);
    for (var y = 0; y < fh; y++) {
      for (var x = 0; x < fw; x++) {
        alpha[y * fw + x] = png.data[((r * fh + y) * png.w + (c * fw + x)) * 4 + 3];
      }
    }
    return { w: fw, h: fh, a: alpha };
  }
  var dmSlotsMatch = dmCode.match(/var\s+ALL_SLOTS\s*=\s*(\[[\s\S]*?\n\s*\]);/);
  var dmTableMatch = dmCode.match(/var\s+TIP_PEEK_SHIFTS\s*=\s*(\{[\s\S]*?\n\s*\});/);
  assert.ok(dmSlotsMatch && dmTableMatch, 'Could not parse ALL_SLOTS / TIP_PEEK_SHIFTS from buildDokkaebiMagicMode');
  var dmSlots = new Function('return ' + dmSlotsMatch[1])();
  var dmShifts = new Function('return ' + dmTableMatch[1])();
  var propsPng = decodePngRgba(path.join(ROOT, 'assets/spooky_props_sheet_clean.png'));
  var nightPng = decodePngRgba(path.join(ROOT, 'assets/spooky_night_sheet_clean.png'));
  var monFrames = {
    dokkaebi_blue: { fr: extractAlphaFrame(decodePngRgba(path.join(ROOT, 'assets/dokkaebi_creep_clean.png')), 1, 1, 0), isKing: false },
    boo_ghost: { fr: extractAlphaFrame(decodePngRgba(path.join(ROOT, 'assets/boo_ghost_creep_clean.png')), 1, 1, 0), isKing: false },
    shadow_ender: { fr: extractAlphaFrame(decodePngRgba(path.join(ROOT, 'assets/shadow_ender_clean.png')), 1, 1, 0), isKing: false },
    pumpkin_ghost: { fr: extractAlphaFrame(nightPng, 4, 4, 2), isKing: false },
    purple_spider: { fr: extractAlphaFrame(nightPng, 4, 4, 0), isKing: false },
    midnight_bat: { fr: extractAlphaFrame(nightPng, 4, 4, 1), isKing: false },
    dokkaebi_king: { fr: extractAlphaFrame(decodePngRgba(path.join(ROOT, 'assets/dokkaebi_king_clean.png')), 1, 1, 0), isKing: true }
  };
  var propFrameMap = {};
  dmSlots.forEach(function (sl) {
    propFrameMap[sl.id] = extractAlphaFrame(sl.sheet === 'spooky_props_sheet' ? propsPng : nightPng, 4, 4, sl.frame);
  });
  function sampleAlpha(fr, nx, ny) {
    if (nx < 0 || ny < 0 || nx >= 1 || ny >= 1) return 0;
    return fr.a[Math.floor(ny * fr.h) * fr.w + Math.floor(nx * fr.w)];
  }
  function calcOcc(sl, mEntry, dir, shift) {
    var hSize = Math.round(sl.size * (mEntry.isKing ? 0.72 : 0.66));
    var ox = 0, oy = 0, ang = 0;
    var sideYOff = sl.size * (typeof sl.sideY === 'number' ? sl.sideY : -0.04);
    if (dir === 'left') { ox = -shift; oy = sideYOff; ang = -18; }
    else if (dir === 'right') { ox = shift; oy = sideYOff; ang = 18; }
    else { oy = -shift; }
    var rad = -ang * Math.PI / 180;
    var cos = Math.cos(rad), sin = Math.sin(rad);
    var pFr = propFrameMap[sl.id];
    var tot = 0, hid = 0;
    for (var y = -200; y <= 200; y += 2) {
      for (var x = -200; x <= 200; x += 2) {
        var dx = x - ox, dy = y - oy;
        var rx = dx * cos - dy * sin, ry = dx * sin + dy * cos;
        if (sampleAlpha(mEntry.fr, rx / hSize + 0.5, ry / hSize + 0.5) > 128) {
          tot += 1;
          if (sampleAlpha(pFr, x / sl.size + 0.5, y / sl.size + 0.5) > 128) hid += 1;
        }
      }
    }
    return tot ? hid / tot : 1;
  }
  var comboCount = 0;
  var lv1Min = 1, lv1Max = 0, lv4Min = 1, lv4Max = 0;
  dmSlots.forEach(function (sl) {
    Object.keys(monFrames).forEach(function (mId) {
      var mEntry = monFrames[mId];
      if (mEntry.isKing && !sl.isBig) return;
      sl.allowedDirs.forEach(function (dir) {
        assert.ok(dmShifts[sl.id] && dmShifts[sl.id][mId] && Array.isArray(dmShifts[sl.id][mId][dir]),
          'Missing TIP_PEEK_SHIFTS entry for ' + sl.id + '/' + mId + '/' + dir);
        var sh1 = dmShifts[sl.id][mId][dir][0];
        var sh4 = dmShifts[sl.id][mId][dir][3];
        var occ1 = calcOcc(sl, mEntry, dir, sh1);
        var occ4 = calcOcc(sl, mEntry, dir, sh4);
        if (occ1 < lv1Min) lv1Min = occ1;
        if (occ1 > lv1Max) lv1Max = occ1;
        if (occ4 < lv4Min) lv4Min = occ4;
        if (occ4 > lv4Max) lv4Max = occ4;
        assert.ok(occ1 >= 0.78 && occ1 <= 0.90, 'Lv.1 occ out of 78-90% for ' + sl.id + '/' + mId + '/' + dir + ': ' + (occ1 * 100).toFixed(1) + '%');
        assert.ok(occ4 >= 0.86 && occ4 <= 0.94, 'Lv.4 occ out of 86-94% for ' + sl.id + '/' + mId + '/' + dir + ': ' + (occ4 * 100).toFixed(1) + '%');
        comboCount += 1;
      });
    });
  });
  console.log('  [PASS] Dokkaebi Tip-Peek Pixel-Alpha Audit: ' + comboCount + ' combos | Lv.1 occ ' + (lv1Min * 100).toFixed(1) + '%-' + (lv1Max * 100).toFixed(1) + '% | Lv.4 occ ' + (lv4Min * 100).toFixed(1) + '%-' + (lv4Max * 100).toFixed(1) + '%');
  [
    'spooky_props_sheet',
    'spooky_night_sheet',
    'dokkaebi_more_sheet',
    'dokkaebi_back_clean',
    'boo_ghost_back_clean',
    'dokkaebi_king_back_clean',
    'showGoldenClubFinale'
  ].forEach(function (good) {
    assert.ok(spookyCode.indexOf(good) !== -1, 'Spooky v5 modes must actively use dedicated asset/logic: ' + good);
  });
  var cleanupMatches = spookyCode.match(/scene\.spookyCleanup\s*=\s*function/g) || [];
  assert.strictEqual(cleanupMatches.length, 9, 'All 9 Spooky modes must register scene.spookyCleanup, found ' + cleanupMatches.length);

  // New "똑똑! 누구세요?" Door Watch (spooky_door_watch) Core Logic & Korean-Voice Integrity Audit
  assert.ok(html.indexOf('똑똑! 엄마일까 귀신일까?') !== -1, 'index.html spooky_door_watch subtitle must be "똑똑! 엄마일까 귀신일까?"');
  var doorWatchMatch = spookyCode.match(/buildSpookyDoorWatchMode:\s*function[\s\S]*?buildSpookyCobwebForestMode:/);
  assert.ok(doorWatchMatch, 'buildSpookyDoorWatchMode block must exist');
  var dwCode = doorWatchMatch[0];
  [
    "'knocking'",
    "'listening'",
    "'choosing'",
    "'reveal'",
    'playDoorKnock',
    'speakVisitorVoice',
    'dokkaebi_king_clean',
    'dokkaebi_flame_clean',
    'dokkaebi_creep_clean',
    'boo_ghost_creep_clean',
    'shadow_ender_clean',
    'lupa_clean',
    'mossi_clean',
    'spooky_night_sheet',
    'kingTapsLeft',
    '_baseScaleX',
    '_baseScaleY',
    'playJumpScareSting',
    'playDoorSlam',
    'playHeavyStomp',
    'cancelSpeechSafe'
  ].forEach(function (reqToken) {
    assert.ok(dwCode.indexOf(reqToken) !== -1, 'buildSpookyDoorWatchMode missing required core logic: ' + reqToken);
  });
  assert.strictEqual(
    /spooky_night_sheet['"]?\s*,\s*6\b/.test(dwCode),
    false,
    'buildSpookyDoorWatchMode MUST NEVER use spooky_night_sheet frame 6'
  );
  assert.ok(dwCode.indexOf('누구세요?') !== -1, 'Door Watch must display "누구세요?" prompt');
  assert.ok(dwCode.indexOf('다시 듣기') !== -1, 'Door Watch must provide "다시 듣기" replay button');
  assert.ok(dwCode.indexOf('문 열기!') !== -1, 'Door Watch must provide "문 열기!" button');
  assert.ok(dwCode.indexOf('쾅! 안 열어!') !== -1, 'Door Watch must provide "쾅! 안 열어!" button');
  var audioCode = fs.readFileSync(path.join(ROOT, 'src/audio.js'), 'utf8');
  var visitorVoiceMatch = audioCode.match(/function\s+speakVisitorVoice[\s\S]*?\n  \}/);
  assert.ok(visitorVoiceMatch, 'src/audio.js must define speakVisitorVoice');
  assert.ok(visitorVoiceMatch[0].indexOf('cachedKoVoice') !== -1, 'speakVisitorVoice must strictly use cachedKoVoice');
  assert.strictEqual(visitorVoiceMatch[0].indexOf('if (!cachedKoVoice)'), -1, 'speakVisitorVoice must NOT abort when cachedKoVoice is empty');
  assert.strictEqual(visitorVoiceMatch[0].indexOf('cachedEnVoice'), -1, 'speakVisitorVoice must NEVER reference cachedEnVoice');
  assert.strictEqual(visitorVoiceMatch[0].indexOf('en-US'), -1, 'speakVisitorVoice must NEVER use en-US locale');

  // Door Watch QA regression static checks (Z-order, replay cooldown, timer/tween prune, character hide/restore, 10-ghost non-repeating deck)
  assert.ok(dwCode.indexOf('bringToTop(blackoutRect)') !== -1, 'Door Watch must bring blackoutRect above HUD/buttons');
  assert.ok(dwCode.indexOf('lastReplayAt') !== -1 && dwCode.indexOf('600') !== -1, 'Door Watch replayHit must enforce 600ms cooldown');
  assert.ok(dwCode.indexOf('removeFromList(trackedTweens') !== -1 && dwCode.indexOf('removeFromList(trackedTimers') !== -1, 'Door Watch must prune finished timers/tweens');
  assert.ok(dwCode.indexOf('scene.lupaContainer.setVisible(false)') !== -1 && dwCode.indexOf('scene.mossiContainer.setVisible(false)') !== -1, 'Door Watch must hide Lupa/Mossi on entry');
  assert.ok(dwCode.indexOf('scene.lupaContainer.setVisible(true)') !== -1 && dwCode.indexOf('scene.mossiContainer.setVisible(true)') !== -1, 'Door Watch spookyCleanup must restore Lupa/Mossi');
  var ghostVisitorsMatch = dwCode.match(/var\s+GHOST_VISITORS\s*=\s*\[([\s\S]*?)\];/);
  assert.ok(ghostVisitorsMatch, 'Door Watch must define GHOST_VISITORS array');
  var ghostIdMatches = ghostVisitorsMatch[1].match(/\bid\s*:\s*'[^']+'/g) || [];
  assert.strictEqual(ghostIdMatches.length, 10, 'Door Watch GHOST_VISITORS must contain 10 distinct ghost variations, found ' + ghostIdMatches.length);
  ['usedGoodIds', 'usedGhostIds', 'lastVisitorId', 'pickFreshFromDeck', 'swapCurrentVisitorToFresh'].forEach(function (tok) {
    assert.ok(dwCode.indexOf(tok) !== -1, 'Door Watch missing non-repeating visitor deck logic: ' + tok);
  });
  var swapCalls = dwCode.match(/swapCurrentVisitorToFresh\s*\(\s*visitor\s*\)/g) || [];
  assert.ok(swapCalls.length >= 2, 'Door Watch must swap visitor on both ghost-open and good-lock failure paths');

  // Mode 21 Cobweb Forest eye-safe & progressive toddler curve audit
  var forestMatch = spookyCode.match(/buildSpookyCobwebForestMode:\s*function[\s\S]*?buildSpookySkeletonCryptMode:/);
  assert.ok(forestMatch, 'buildSpookyCobwebForestMode block must exist');
  var forestCode = forestMatch[0];
  assert.strictEqual(forestCode.indexOf('cameras.main.flash'), -1, 'Cobweb Forest must NOT call cameras.main.flash (eye-safe)');
  ['getSpeedProfile', 'size: 168', 'dropMs: 6200', 'size: 96', 'dropMs: 2450', "ease: 'Linear'", 'stormDark.setAlpha(0)'].forEach(function (tok) {
    assert.ok(forestCode.indexOf(tok) !== -1, 'buildSpookyCobwebForestMode missing progressive/eye-safe token: ' + tok);
  });

  // Skeleton Crypt unlimited rapid-fire & progressive stage profile regression guard (ZERO magazine/reload, ZERO flash)
  var cryptMatch = spookyCode.match(/buildSpookySkeletonCryptMode:\s*function[\s\S]*?buildDokkaebiImpostorMirrorMode:/);
  assert.ok(cryptMatch, 'buildSpookySkeletonCryptMode block must exist');
  var cryptCode = cryptMatch[0];
  assert.strictEqual(cryptCode.indexOf('cameras.main.flash'), -1, 'Skeleton Crypt must NOT call cameras.main.flash (eye-safe)');
  ['getCryptStageProfile', 'baseSize: 176', 'startScale: 0.78', 'rushDur: 6800', 'bossMaxHp: 8', 'bossCycleDur: 5400', "ease: 'Linear'"].forEach(function (tok) {
    assert.ok(cryptCode.indexOf(tok) !== -1, 'buildSpookySkeletonCryptMode missing stage profile token: ' + tok);
  });
  [
    'reloadWrap',
    'reloadHit',
    '장전!',
    'RELOAD',
    'MAX_AMMO',
    'magWrap',
    'magEmptyBanner',
    'ammoSlots',
    'isReloading',
    'autoReloadTimer',
    'triggerReload',
    'syncAmmoVisual',
    'checkEmptyAutoReload'
  ].forEach(function (forbidden) {
    assert.strictEqual(
      cryptCode.indexOf(forbidden),
      -1,
      'buildSpookySkeletonCryptMode MUST NOT contain magazine/reload artifact: ' + forbidden
    );
  });

  // New 3 Spooky Modes (Modes 23, 24, 25) Core Logic & 3-Depth Gate Audits
  var mirrorMatch = spookyCode.match(/buildDokkaebiImpostorMirrorMode:\s*function[\s\S]*?buildDokkaebiFlameEscapeMode:/);
  assert.ok(mirrorMatch, 'buildDokkaebiImpostorMirrorMode block must exist');
  [
    'dokkaebi_more_sheet', 'fakeFrame', 'scanEntity', 'catchImpostor', 'bossPhase',
    'dokkaebi_shy_clean', 'dokkaebi_king_clean', 'playMagicMirrorScan',
    'speechSynthesis.cancel()', 'scene.lupaContainer.setVisible(false)', 'scene.lupaContainer.setVisible(true)',
    'scene.mossiContainer.setVisible(false)', 'scene.mossiContainer.setVisible(true)'
  ].forEach(function (tok) {
    assert.ok(mirrorMatch[0].indexOf(tok) !== -1, 'buildDokkaebiImpostorMirrorMode missing required logic: ' + tok);
  });

  // Mode 24: True Wall-Edge Square Maze + Real BFS Solvability Verification for ALL 4 Levels
  var flameMatch = spookyCode.match(/buildDokkaebiFlameEscapeMode:\s*function[\s\S]*?buildDokkaebiClubRhythmMode:/);
  assert.ok(flameMatch, 'buildDokkaebiFlameEscapeMode block must exist');
  var flameCode = flameMatch[0];
  [
    'dokkaebi_more_sheet', 'var MAZES', 'parseWallMaze', 'canStep', 'drawWallSegment', 'redrawTrail',
    'computeNextHintStep', 'tryMoveTo', 'dist !== 1',
    'showBlueFlameHint', 'isDraggingPath', 'clearPtr()', 'killTweensInContainer',
    'dokkaebi_flame_clean', 'dokkaebi_king_clean', 'boo_ghost_creep_clean',
    'speechSynthesis.cancel()', 'scene.lupaContainer.setVisible(false)', 'scene.lupaContainer.setVisible(true)',
    'scene.mossiContainer.setVisible(false)', 'scene.mossiContainer.setVisible(true)'
  ].forEach(function (tok) {
    assert.ok(flameCode.indexOf(tok) !== -1, 'buildDokkaebiFlameEscapeMode missing required wall-edge maze logic: ' + tok);
  });
  var mazesObjMatch = flameCode.match(/var\s+MAZES\s*=\s*(\{[\s\S]*?\});/);
  assert.ok(mazesObjMatch, 'Could not parse MAZES from buildDokkaebiFlameEscapeMode');
  var parsedMazes = new Function('return ' + mazesObjMatch[1])();
  [1, 2, 3, 4].forEach(function (lv) {
    var ascii = parsedMazes[lv];
    assert.ok(Array.isArray(ascii) && ascii.length >= 7, 'Missing wall-edge maze for Lv.' + lv);
    var rows = Math.floor((ascii.length - 1) / 2);
    var cols = Math.floor((ascii[0].length - 1) / 2);
    var sx = -1, sy = -1, ex = -1, ey = -1;
    for (var r = 0; r < rows; r++) {
      assert.strictEqual(ascii[r * 2 + 1].length, cols * 2 + 1, 'Maze Lv.' + lv + ' row length mismatch at row ' + r);
      for (var c = 0; c < cols; c++) {
        var ch = ascii[r * 2 + 1][c * 2 + 1];
        if (ch === 'S') { sx = c; sy = r; }
        if (ch === 'E') { ex = c; ey = r; }
      }
    }
    assert.ok(sx >= 0 && ex >= 0, 'Maze Lv.' + lv + ' must contain S and E');
    var q = [{ x: sx, y: sy, d: 0 }];
    var vis = {};
    vis[sx + ',' + sy] = true;
    var solvedDist = -1;
    while (q.length > 0) {
      var cur = q.shift();
      if (cur.x === ex && cur.y === ey) { solvedDist = cur.d; break; }
      var ar = cur.y * 2 + 1, ac = cur.x * 2 + 1;
      [
        { dx: 1, dy: 0, open: ascii[ar][ac + 1] === ' ' },
        { dx: -1, dy: 0, open: ascii[ar][ac - 1] === ' ' },
        { dx: 0, dy: 1, open: ascii[ar + 1][ac] === ' ' },
        { dx: 0, dy: -1, open: ascii[ar - 1][ac] === ' ' }
      ].forEach(function (step) {
        if (!step.open) return;
        var nx = cur.x + step.dx, ny = cur.y + step.dy, k = nx + ',' + ny;
        if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !vis[k]) {
          var nch = ascii[ny * 2 + 1][nx * 2 + 1];
          if (nch !== 'T' && nch !== 'G') {
            vis[k] = true;
            q.push({ x: nx, y: ny, d: cur.d + 1 });
          }
        }
      });
    }
    assert.ok(solvedDist >= 4, 'Wall-edge Maze Lv.' + lv + ' (' + cols + 'x' + rows + ') MUST be BFS-solvable from S to E without traps (got dist=' + solvedDist + ')');
  });

  // Mode 25: Light-Up Percussion Hit (ZERO playSquashStretch on Container!)
  var rhythmMatch = spookyCode.match(/buildDokkaebiClubRhythmMode:\s*function[\s\S]*$/);
  assert.ok(rhythmMatch, 'buildDokkaebiClubRhythmMode block must exist');
  var rhythmCode = rhythmMatch[0];
  assert.strictEqual(
    rhythmCode.indexOf('playSquashStretch'),
    -1,
    'buildDokkaebiClubRhythmMode MUST NOT call playSquashStretch (use pure scaleX/scaleY bounceScale)'
  );
  [
    'dokkaebi_more_sheet', 'playBukDrum', 'playDokkaebiClubBeat', 'playSpiritBell', 'playJangguBeat',
    'getRhythmProfile', 'lightUpNextPad', 'applyPadVisuals', 'litMarker', 'bounceScale', 'padIdx === litIdx',
    'killTweensInContainer', 'speechSynthesis.cancel()',
    'scene.lupaContainer.setVisible(false)', 'scene.lupaContainer.setVisible(true)',
    'scene.mossiContainer.setVisible(false)', 'scene.mossiContainer.setVisible(true)'
  ].forEach(function (tok) {
    assert.ok(rhythmCode.indexOf(tok) !== -1, 'buildDokkaebiClubRhythmMode missing required light-up drum logic: ' + tok);
  });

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

  // Verify build dispatch switch handles all 25 modes
  var buildFns = [
    'buildTownHubMode', 'buildCarWashMode', 'buildFuelStationMode', 'buildShapeBridgeMode', 'buildXylophoneMode',
    'buildPeekabooSafariMode', 'buildKitchenTreatsMode', 'buildCarAssemblyMode', 'buildPicturePuzzleMode',
    'buildColorSortMode', 'buildSizeOrderMode', 'buildMemoryCardsMode', 'buildHangulPlayMode',
    'buildAlphabetPlayMode', 'buildNumberPlayMode', 'buildGoodHabitsMode',
    'buildSpookyFlashlightMode', 'buildDokkaebiRedLightMode', 'buildDokkaebiMagicMode',
    'buildSpookyDoorWatchMode', 'buildSpookyCobwebForestMode', 'buildSpookySkeletonCryptMode',
    'buildDokkaebiImpostorMirrorMode', 'buildDokkaebiFlameEscapeMode', 'buildDokkaebiClubRhythmMode'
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

  // Verify [data-new-frame], [data-spooky-night-frame] & [data-dokkaebi-more-frame] hydration strictly scoped to their dedicated sheets
  var hydrateGuardRe = /if\s*\(\s*item\.key\s*===\s*'new_modes_sheet'\s*\)\s*\{[\s\S]{0,600}data-new-frame/;
  assert.ok(hydrateGuardRe.test(uiCode), '[data-new-frame] hydration MUST be strictly scoped to item.key === \'new_modes_sheet\'');
  var spookyNightGuardRe = /if\s*\(\s*item\.key\s*===\s*'spooky_night_sheet'\s*\)\s*\{[\s\S]{0,900}data-spooky-night-frame/;
  assert.ok(spookyNightGuardRe.test(uiCode), '[data-spooky-night-frame] hydration MUST be strictly scoped to item.key === \'spooky_night_sheet\'');
  var dokkaebiMoreBlockMatch = uiCode.match(/if\s*\(\s*item\.key\s*===\s*'dokkaebi_more_sheet'\s*\)\s*\{[\s\S]*?catch\s*\(\s*e\s*\)\s*\{\s*\}\s*\}/);
  assert.ok(dokkaebiMoreBlockMatch, 'src/ui.js must isolate dokkaebi_more_sheet hydration in its own branch');
  assert.ok(dokkaebiMoreBlockMatch[0].indexOf('data-dokkaebi-more-frame') !== -1, 'dokkaebi_more_sheet branch must hydrate [data-dokkaebi-more-frame]');
  assert.strictEqual(dokkaebiMoreBlockMatch[0].indexOf('data-new-frame'), -1, 'dokkaebi_more_sheet branch MUST NOT touch [data-new-frame]');
  assert.strictEqual(dokkaebiMoreBlockMatch[0].indexOf('data-spooky-night-frame'), -1, 'dokkaebi_more_sheet branch MUST NOT touch [data-spooky-night-frame]');

  // Good Habits 24-Rule Expansion, Extra Sprite Sheet Cell Hygiene & Fisher-Yates Deck-Bag Audit
  assert.ok(
    /if\s*\(\s*bundle\.good_habits_extra_sheet_clean\s*\)\s*extraList\.push\(\{\s*key:\s*'good_habits_extra_sheet'\s*,\s*uri:\s*bundle\.good_habits_extra_sheet_clean\s*,\s*sheet:\s*true\s*\}\)/.test(uiCode),
    'src/ui.js must register good_habits_extra_sheet_clean under dedicated spritesheet key good_habits_extra_sheet'
  );
  assert.strictEqual(
    /if\s*\(\s*item\.key\s*===\s*'good_habits_extra_sheet'\s*\)/.test(uiCode),
    false,
    'good_habits_extra_sheet must NOT overwrite any existing menu icon hydration slots'
  );
  assert.ok(
    html.indexOf('24가지 바른 생활 랜덤 퀴즈') !== -1,
    'index.html good_habits menu card must reflect 24-rule random quiz metadata'
  );

  // Per-cell 256x256 transparency & zero boundary-bleed audit for good_habits_extra_sheet_clean.png
  var ghExtraPng = decodePngRgba(path.join(ROOT, 'assets/good_habits_extra_sheet_clean.png'));
  assert.strictEqual(ghExtraPng.w, 1024, 'good_habits_extra_sheet_clean.png must be 1024px wide');
  assert.strictEqual(ghExtraPng.h, 1024, 'good_habits_extra_sheet_clean.png must be 1024px tall');
  for (var ghCell = 0; ghCell < 16; ghCell++) {
    var ghCellFr = extractAlphaFrame(ghExtraPng, 4, 4, ghCell);
    var ghCellCorners = [
      ghCellFr.a[0],
      ghCellFr.a[255],
      ghCellFr.a[255 * 256],
      ghCellFr.a[255 * 256 + 255]
    ];
    assert.deepStrictEqual(
      ghCellCorners,
      [0, 0, 0, 0],
      'good_habits_extra_sheet_clean frame ' + ghCell + ' must have all 4 corners transparent (alpha=0)'
    );
    var ghCellOpaque = 0;
    var ghBorderBleed = 0;
    for (var gy = 0; gy < 256; gy++) {
      for (var gx = 0; gx < 256; gx++) {
        var ga = ghCellFr.a[gy * 256 + gx];
        if (ga > 10) {
          ghCellOpaque += 1;
          if (gx === 0 || gx === 255 || gy === 0 || gy === 255) ghBorderBleed += 1;
        }
      }
    }
    assert.ok(ghCellOpaque > 5000, 'good_habits_extra_sheet_clean frame ' + ghCell + ' appears empty/missing artwork');
    assert.strictEqual(ghBorderBleed, 0, 'good_habits_extra_sheet_clean frame ' + ghCell + ' bleeds across 256x256 cell boundary');
  }

  // Structural, Anti-Slop, Semantic & Fisher-Yates Deck-Bag Runtime Audit on buildGoodHabitsMode
  var goodHabitsMatch = uiCode.match(/buildGoodHabitsMode:\s*function\s*\(\s*\)\s*\{[\s\S]*?(?=\n\s*\/\/\s*={10,}\s*\n\s*\/\/\s*MODE 17:)/);
  assert.ok(goodHabitsMatch, 'buildGoodHabitsMode block must exist in src/ui.js');
  var ghCode = goodHabitsMatch[0];
  var ghCodeNoComments = ghCode.replace(/\/\/[^\n]*/g, '');
  ['add.circle', 'add.triangle', 'add.ellipse', 'fillRect', 'fillCircle', 'fillTriangle'].forEach(function (badShape) {
    assert.strictEqual(
      ghCodeNoComments.indexOf(badShape),
      -1,
      'Good Habits Anti-Slop violation: forbidden geometric draw "' + badShape + '" found in buildGoodHabitsMode'
    );
  });
  var ghRectCalls = ghCodeNoComments.match(/scene\.add\.rectangle\s*\(/g) || [];
  assert.strictEqual(
    ghRectCalls.length,
    5,
    'buildGoodHabitsMode must only use scene.add.rectangle for the 5 UI frames/buttons (awardBg, againBg, qBg, cardBg, bg), found ' + ghRectCalls.length
  );
  assert.strictEqual(
    /Math\.random\s*\(\s*\)\s*-\s*0\.5/.test(ghCodeNoComments),
    false,
    'buildGoodHabitsMode MUST NOT use biased Math.random() - 0.5 sort shuffle'
  );
  [
    'var ROUND_LENGTH = 10;',
    'function shuffleArray(arr)',
    'function drawHabitSession(count)',
    'var sessionQuizzes = drawHabitSession(ROUND_LENGTH);',
    'sessionQuizzes = drawHabitSession(ROUND_LENGTH);',
    'var shuffled = shuffleArray(q.choices);',
    'Audio.playPop()'
  ].forEach(function (reqTok) {
    assert.ok(ghCode.indexOf(reqTok) !== -1, 'buildGoodHabitsMode missing required Fisher-Yates / No-Fail token: ' + reqTok);
  });

  var ghQuizzesMatch = ghCode.match(/var\s+QUIZZES\s*=\s*(\[[\s\S]*?\n\s*\]);/);
  assert.ok(ghQuizzesMatch, 'Could not parse QUIZZES array from buildGoodHabitsMode');
  var ghQuizzes = new Function('return ' + ghQuizzesMatch[1])();
  assert.strictEqual(ghQuizzes.length, 24, 'buildGoodHabitsMode QUIZZES must contain exactly 24 rules, found ' + ghQuizzes.length);
  var expected24HabitIds = [
    'traffic_green', 'traffic_red', 'trash_bin', 'recycle_plastic',
    'recycle_paper', 'recycle_leaf', 'wash_hands', 'brush_teeth',
    'crosswalk_safe', 'fire_emergency', 'police_help', 'park_clean',
    'seatbelt_click', 'bike_helmet', 'rainy_umbrella', 'sneeze_tissue',
    'tidy_toys', 'bedtime_sleep', 'healthy_veggies', 'ambulance_help',
    'drink_water', 'neat_shoes', 'potty_habit', 'wash_after_potty'
  ];
  var allowedHabitSheets = {
    good_habits_sheet: true,
    good_habits_extra_sheet: true,
    new_modes_sheet: true,
    cars_sheet: true
  };
  var seenHabitIds = {};
  var usedExtraFrames = {};
  ghQuizzes.forEach(function (q, qIdx) {
    assert.ok(q && typeof q.id === 'string' && q.id.length > 0, 'Rule #' + qIdx + ' missing id');
    assert.ok(!seenHabitIds[q.id], 'Duplicate good_habits rule id: ' + q.id);
    seenHabitIds[q.id] = true;
    assert.ok(typeof q.titleKo === 'string' && q.titleKo.length > 4, 'Rule ' + q.id + ' missing titleKo');
    assert.ok(typeof q.voiceQ === 'string' && q.voiceQ.length > 4, 'Rule ' + q.id + ' missing voiceQ');
    assert.ok(typeof q.voiceOk === 'string' && q.voiceOk.length > 4, 'Rule ' + q.id + ' missing voiceOk');
    assert.ok(allowedHabitSheets[q.promptSheet], 'Rule ' + q.id + ' invalid promptSheet: ' + q.promptSheet);
    assert.ok(Number.isInteger(q.promptFrame) && q.promptFrame >= 0 && q.promptFrame <= 15, 'Rule ' + q.id + ' invalid promptFrame: ' + q.promptFrame);
    if (q.promptSheet === 'good_habits_extra_sheet') usedExtraFrames[q.promptFrame] = true;
    assert.ok(Array.isArray(q.choices) && q.choices.length === 3, 'Rule ' + q.id + ' must have exactly 3 choices');
    var okCount = 0;
    var choiceSpriteKeys = {};
    q.choices.forEach(function (ch, cIdx) {
      if (ch.ok === true) okCount += 1;
      else assert.strictEqual(ch.ok, false, 'Rule ' + q.id + ' choice #' + cIdx + ' ok must be boolean');
      assert.ok(allowedHabitSheets[ch.sheet], 'Rule ' + q.id + ' choice #' + cIdx + ' invalid sheet: ' + ch.sheet);
      assert.ok(Number.isInteger(ch.frame) && ch.frame >= 0 && ch.frame <= 15, 'Rule ' + q.id + ' choice #' + cIdx + ' invalid frame: ' + ch.frame);
      assert.ok(typeof ch.label === 'string' && ch.label.length > 0, 'Rule ' + q.id + ' choice #' + cIdx + ' missing label');
      var sprKey = ch.sheet + ':' + ch.frame;
      assert.ok(!choiceSpriteKeys[sprKey], 'Rule ' + q.id + ' has duplicate choice sprite ' + sprKey);
      choiceSpriteKeys[sprKey] = true;
      if (ch.sheet === 'good_habits_extra_sheet') usedExtraFrames[ch.frame] = true;
    });
    assert.strictEqual(okCount, 1, 'Rule ' + q.id + ' must have exactly 1 correct choice, found ' + okCount);
  });
  expected24HabitIds.forEach(function (eid) {
    assert.ok(seenHabitIds[eid], 'Missing expected good_habits rule id: ' + eid);
  });
  for (var ef = 0; ef < 16; ef++) {
    assert.ok(usedExtraFrames[ef], 'good_habits_extra_sheet frame ' + ef + ' is unused across all 24 rules');
  }

  // Empirical runtime execution of extracted Fisher-Yates shuffleArray + drawHabitSession across 30 rounds (300 questions)
  function extractNamedFn(src, fnName) {
    var start = src.indexOf('function ' + fnName + '(');
    assert.ok(start !== -1, 'Could not locate function ' + fnName + ' in buildGoodHabitsMode');
    var braceStart = src.indexOf('{', start);
    var depth = 0;
    for (var i = braceStart; i < src.length; i++) {
      if (src[i] === '{') depth += 1;
      else if (src[i] === '}') {
        depth -= 1;
        if (depth === 0) return src.slice(start, i + 1);
      }
    }
    throw new Error('Unbalanced braces in function ' + fnName);
  }
  var ghShuffleFnSrc = extractNamedFn(ghCode, 'shuffleArray');
  var ghDrawFnSrc = extractNamedFn(ghCode, 'drawHabitSession');
  var ghDeckHarness = new Function(
    'QUIZZES',
    'var scene = {};\n' +
    ghShuffleFnSrc + '\n' +
    ghDrawFnSrc + '\n' +
    'return { shuffleArray: shuffleArray, drawHabitSession: drawHabitSession, scene: scene };'
  )(ghQuizzes);

  var allSeenAcrossFirst3 = {};
  var prevRoundSet = null;
  var uniqueRoundOrders = {};
  for (var ghRound = 0; ghRound < 30; ghRound++) {
    var pickedRound = ghDeckHarness.drawHabitSession(10);
    assert.strictEqual(pickedRound.length, 10, 'drawHabitSession(10) must return exactly 10 quizzes');
    var roundIds = {};
    var orderSig = [];
    pickedRound.forEach(function (item) {
      assert.ok(!roundIds[item.id], 'Intra-round duplicate detected in good_habits round ' + ghRound + ': ' + item.id);
      roundIds[item.id] = true;
      orderSig.push(item.id);
      if (ghRound < 3) allSeenAcrossFirst3[item.id] = true;
      if (prevRoundSet) {
        assert.ok(!prevRoundSet[item.id], 'Immediate back-to-back repeat across consecutive good_habits rounds: ' + item.id);
      }
    });
    uniqueRoundOrders[orderSig.join(',')] = true;
    prevRoundSet = roundIds;
  }
  assert.strictEqual(Object.keys(allSeenAcrossFirst3).length, 24, 'Deck-Bag must exhaust all 24 unique rules within the first 3 rounds (30 draws)');
  assert.ok(Object.keys(uniqueRoundOrders).length >= 25, 'Fisher-Yates Deck-Bag must produce randomized non-repeating round orders');

  // Verify choice shuffle does not mutate original q.choices and varies correct-answer slot position
  var sampleChoices = ghQuizzes[0].choices;
  var origChoiceSnapshot = JSON.stringify(sampleChoices);
  var okSlotPositions = {};
  for (var shTry = 0; shTry < 60; shTry++) {
    var shOut = ghDeckHarness.shuffleArray(sampleChoices);
    assert.strictEqual(shOut.length, 3, 'Shuffled choices must keep all 3 options');
    var okIdx = shOut.findIndex(function (c) { return c.ok === true; });
    okSlotPositions[okIdx] = true;
  }
  assert.strictEqual(JSON.stringify(sampleChoices), origChoiceSnapshot, 'shuffleArray must NOT mutate original q.choices');
  assert.strictEqual(Object.keys(okSlotPositions).length, 3, 'Choice Fisher-Yates shuffle must distribute correct answer across all 3 slots (0, 1, 2)');
  console.log('  [PASS] Good Habits 24-Rule & Fisher-Yates Deck-Bag Audit: 16/16 extra sheet cells clean, 24 unique rules, 30-round Deck-Bag 0 intra-round/back-to-back duplicates.');

  // Living Car Town v1 Core Guards (Persistence, Namespace Isolation, Return Button, 5 Sticker Combos, 7 New Actions)
  assert.ok(uiCode.indexOf("'GAME_WORLD_STATE_V1'") !== -1, 'src/ui.js must persist world state to GAME_WORLD_STATE_V1');
  assert.ok(uiCode.indexOf('function saveWorldStatePersistence(') !== -1, 'src/ui.js must define saveWorldStatePersistence');
  assert.ok(uiCode.indexOf('function restoreWorldStatePersistence(') !== -1, 'src/ui.js must define restoreWorldStatePersistence');

  var townPropsBlockMatch = uiCode.match(/if\s*\(\s*item\.key\s*===\s*'town_props_sheet'\s*\)\s*\{[\s\S]*?catch\s*\(\s*e\s*\)\s*\{\s*\}\s*\}/);
  assert.ok(townPropsBlockMatch, 'src/ui.js must isolate town_props_sheet hydration in its own branch');
  assert.strictEqual(townPropsBlockMatch[0].indexOf('data-new-frame'), -1, 'town_props_sheet branch MUST NOT touch [data-new-frame]');
  assert.strictEqual(townPropsBlockMatch[0].indexOf('data-spooky-night-frame'), -1, 'town_props_sheet branch MUST NOT touch [data-spooky-night-frame]');

  assert.ok(html.indexOf('id="ingame-return-town-btn"') !== -1, 'index.html must render #ingame-return-town-btn');
  assert.ok(css.indexOf('.ingame-return-town-btn') !== -1, 'style.css must style .ingame-return-town-btn');
  assert.ok(uiCode.indexOf('function syncReturnTownButton(') !== -1, 'src/ui.js must define syncReturnTownButton');

  var required5Combos = [
    'car_ghost_ride',
    'dokkaebi_dance',
    'friend_eat_fruit',
    'fire_extinguish_flame',
    'egg_hatch_friend'
  ];
  assert.deepStrictEqual(Array.from(GameTypes.STICKER_COMBO_IDS), required5Combos, 'GameTypes.STICKER_COMBO_IDS must define all 5 sticker combos');
  required5Combos.forEach(function (cid) {
    assert.ok(uiCode.indexOf("'" + cid + "'") !== -1, 'src/ui.js missing sticker combo handler for ' + cid);
  });
  assert.ok(
    uiCode.indexOf("item.id !== 'sticker_dokkaebi_egg'") !== -1,
    'Sticker sandbox must protect sticker_dokkaebi_egg from double-tap deletion so 3-tap hatch always succeeds'
  );

  var livingTown7Actions = [
    'COMPLETE_CAR_ASSEMBLY',
    'SPLASH_MUD_PUDDLE',
    'SPLASH_WATER_PUDDLE',
    'TRIGGER_TOWN_PROP',
    'USE_VEHICLE_ACTION',
    'TRIGGER_STICKER_COMBO',
    'HYDRATE_WORLD_STATE'
  ];
  var ltState = GameEngine.createInitialState();
  livingTown7Actions.forEach(function (actName) {
    assert.strictEqual(GameTypes.ACTIONS[actName], actName, 'GameTypes.ACTIONS missing Living Town action: ' + actName);
  });
  ltState = GameEngine.dispatch(ltState, { type: GameTypes.ACTIONS.COMPLETE_CAR_ASSEMBLY, variant: 'fire_truck' });
  ltState = GameEngine.dispatch(ltState, { type: GameTypes.ACTIONS.SPLASH_MUD_PUDDLE });
  ltState = GameEngine.dispatch(ltState, { type: GameTypes.ACTIONS.SPLASH_WATER_PUDDLE });
  ltState = GameEngine.dispatch(ltState, { type: GameTypes.ACTIONS.TRIGGER_TOWN_PROP, prop: 'cloud' });
  ltState = GameEngine.dispatch(ltState, { type: GameTypes.ACTIONS.USE_VEHICLE_ACTION, variant: 'fire_truck' });
  ltState = GameEngine.dispatch(ltState, { type: GameTypes.ACTIONS.TRIGGER_STICKER_COMBO, comboId: 'egg_hatch_friend' });
  ltState = GameEngine.dispatch(ltState, { type: GameTypes.ACTIONS.HYDRATE_WORLD_STATE, snapshot: { stars: ltState.stars, selectedCarVariant: ltState.selectedCarVariant } });
  assert.strictEqual(GameTypes.validateStateInvariants(ltState).valid, true, 'All 7 Living Town engine actions must preserve state invariants');

  // Verify isNewLogicMode suppresses idle tutorial hand for all 20 extended modes
  var extended20Modes = [
    'peekaboo_safari', 'kitchen_treats', 'car_assembly', 'picture_puzzle',
    'color_sort', 'size_order', 'memory_cards', 'hangul_play',
    'alphabet_play', 'number_play', 'good_habits',
    'spooky_flashlight', 'dokkaebi_redlight', 'dokkaebi_magic',
    'spooky_door_watch', 'spooky_cobweb_forest', 'spooky_skeleton_crypt',
    'dokkaebi_impostor_mirror', 'dokkaebi_flame_escape', 'dokkaebi_club_rhythm'
  ];
  var newLogicMatch = uiCode.match(/var\s+isNewLogicMode\s*=\s*Boolean\([^\n]+/);
  assert.ok(newLogicMatch, 'src/ui.js must define isNewLogicMode');
  extended20Modes.forEach(function (m) {
    assert.ok(newLogicMatch[0].indexOf("'" + m + "'") !== -1, 'isNewLogicMode must suppress idle tutorial hand for ' + m);
  });

  console.log('  [PASS] MQS-3: All 25 modes, 33 stickers, Living Car Town v1 guards, Sticker Room, 9 Spooky v5 modes, namespace isolation & anti-slop checks verified.');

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
  assert.strictEqual(uiCode.indexOf('cameras.main.flash('), -1, 'Toddler eye-comfort guard: src/ui.js must NOT use harsh full-screen cameras.main.flash() strobes');

  assert.ok(GameTypes.MAGNETIC_SNAP_RADIUS >= 85);
  s = GameEngine.dispatch(s, { type: GameTypes.ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: 1500 });
  assert.strictEqual(s.parentalReportOpen, false);
  s = GameEngine.dispatch(s, { type: GameTypes.ACTIONS.HOLD_PARENTAL_GATE, holdDurationMs: 3200 });
  assert.strictEqual(s.parentalReportOpen, true);

  var GameAudio = require(path.join(ROOT, 'src/audio.js'));
  var required47AudioApis = [
    'playVroom', 'playHonk', 'playSiren', 'playPop', 'playGiggle',
    'playBubbleScrub', 'playWaterSpray', 'playPaintSplash', 'playFuelGlug',
    'playMagneticSnap', 'playTowerCrash', 'playXylophoneNote', 'playFanfare',
    'playBoosterZoom', 'speakBilingual',
    'playSunChime', 'playCloudRain', 'playTrafficDing', 'playFruitPluck',
    'playHeartbeat', 'playSpookyCreep', 'playEnderWarp', 'playCreakDoor',
    'playThunderBoo', 'playDokkaebiClub', 'playEggCrack',
    'playRedLightChantStep', 'playRedLightFreeze',
    'playDoorSlam', 'playBoneRattle', 'playSpiderDrop', 'playLightningStrike',
    'playBatSwoop', 'playTiptoeStep', 'playChestOpen',
    'playHeavyStomp', 'playLightningZap', 'playJumpScareSting',
    'playArcadeShot', 'playArcadeReload',
    'playBukDrum', 'playDokkaebiClubBeat', 'playSpiritBell', 'playJangguBeat', 'playMagicMirrorScan',
    'playDoorKnock', 'speakVisitorVoice'
  ];
  assert.strictEqual(required47AudioApis.length, 47, 'Must audit all 47 Audio APIs');
  required47AudioApis.forEach(function (fnName) {
    assert.strictEqual(typeof GameAudio[fnName], 'function', 'Missing GameAudio.' + fnName);
  });

  // Runtime regression test: speakVisitorVoice with empty getVoices() MUST return true & force lang='ko-KR'
  var prevWindow = global.window;
  var spokenUtterances = [];
  var cancelCount = 0;
  try {
    global.window = {
      SpeechSynthesisUtterance: function (text) {
        this.text = text;
        this.lang = '';
        this.voice = null;
        this.pitch = 1;
        this.rate = 1;
        this.volume = 1;
      },
      speechSynthesis: {
        getVoices: function () { return []; },
        cancel: function () { cancelCount += 1; },
        speak: function (u) { spokenUtterances.push(u); }
      }
    };
    var spokeMom = GameAudio.speakVisitorVoice('엄마야~ 문 열어줘!', false, 1);
    assert.strictEqual(spokeMom, true, 'speakVisitorVoice must return true even when getVoices() returns []');
    var spokeGhost = GameAudio.speakVisitorVoice('으흐흐... 나 엄마야!', true, 1);
    assert.strictEqual(spokeGhost, true, 'speakVisitorVoice (ghost) must return true even when getVoices() returns []');
    assert.strictEqual(spokenUtterances.length, 2, 'speakVisitorVoice must enqueue exactly 1 utterance per call');
    assert.strictEqual(spokenUtterances[0].lang, 'ko-KR', 'Mom utterance must force lang === ko-KR');
    assert.strictEqual(spokenUtterances[0].voice, null, 'Mom utterance must leave voice unset when voice list empty');
    assert.strictEqual(spokenUtterances[1].lang, 'ko-KR', 'Ghost utterance must force lang === ko-KR');
    assert.strictEqual(spokenUtterances[1].pitch, 0.42, 'Lv.1 ghost utterance must use pitch 0.42');
    assert.strictEqual(cancelCount, 2, 'speakVisitorVoice must cancel previous speech before speaking');
  } finally {
    if (prevWindow === undefined) delete global.window;
    else global.window = prevWindow;
  }
  console.log('  [PASS] MQS-4: 16:9 aspect-ratio lock, 3s Hold Parental Gate & STEAM Report DOM, all 47 Audio APIs & empty-voices ko-KR regression verified.');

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
