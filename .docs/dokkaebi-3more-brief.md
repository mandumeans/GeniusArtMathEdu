# Spooky Dokkaebi World Expansion (3 New Games -> 3x3 Grid, 25 Total Modes, 33 Stickers)

## 1. New HD Sprite Sheet (`assets/dokkaebi_more_sheet_clean.png`)
- **Tool**: MUST use `image-generator` (Nano Banana) + Edge-Connected BFS Flood-Fill RGBA transparency + `read_file` visual QA.
- **Resolution & Layout**: `1024x1024` RGBA PNG (4x4 grid, `256x256` per frame, all 4 corners & 16 cell corners transparent, ZERO text/numbers/labels, bold dark outlines, rich storybook cartoon style matching `dokkaebi_creep_clean.png` & `spooky_night_sheet_clean.png`).
- **Namespace**: Texture key `dokkaebi_more_sheet`, bundle key `dokkaebi_more_sheet_clean`, DOM icon attribute `data-dokkaebi-more-frame` (NEVER touch `cars_sheet`, `toys_sheet`, `new_modes_sheet`, `spooky_props_sheet`, `spooky_night_sheet`, `town_props_sheet`, `[data-new-frame]`, or `[data-spooky-night-frame]`).
- **16 Frames (4x4)**:
  - `0`: `magic_mirror_frame` — Ornate golden handheld moonlit magic mirror with glowing sky-blue crystal lens and crescent moon charm
  - `1`: `dokkaebi_horns_badge` — Glowing mischievous neon-blue Dokkaebi horns + cheeky golden fang smile emblem
  - `2`: `poof_smoke_cloud` — Cute swirling lavender-white magic transformation smoke puff cloud with tiny stars
  - `3`: `lupa_disguise_tell` — Cute pink axolotl Lupa with sneaky glowing blue Dokkaebi horns & cheeky mischievous wink
  - `4`: `mossi_disguise_tell` — Cute mint fluffy puppy Mossi with sneaky glowing blue Dokkaebi horns & cheeky mischievous grin
  - `5`: `vroomy_disguise_tell` — Cute red toy sports car Vroomy with sneaky glowing blue Dokkaebi horns & cheeky mischievous grin
  - `6`: `red_trick_flame` — Cheeky glowing crimson-orange fake trick Dokkaebi flame with mischievous eyes
  - `7`: `moonlit_village_gate` — Traditional Korean Hanok wooden village gate illuminated by warm golden lanterns at night
  - `8`: `bamboo_fork_sign` — Cute moonlit wooden lantern directional signpost with glowing mystic blue spirit orb
  - `9`: `stone_bridge_path` — Cute moonlit cobblestone stepping path tile with soft glowing teal runes
  - `10`: `dokkaebi_big_drum` — Traditional Korean red-and-gold cartoon Buk (big round drum) with cute glowing star pattern
  - `11`: `golden_dokkaebi_club` — Iconic studded golden magical Dokkaebi Bangmangi (spiked club) with golden sparkles
  - `12`: `golden_spirit_bell` — Cute glowing golden Korean temple bell with royal purple ribbon
  - `13`: `spooky_janggu_drum` — Cute vibrant Korean hourglass Janggu drum with teal-and-gold accents
  - `14`: `treasure_gold_pouch` — Overflowing lucky red-gold silk treasure pouch bursting with sparkling gold coins
  - `15`: `glowing_campfire` — Warm cozy crackling moonlit campfire with floating golden ember sparks

## 2. Three New Spooky World Modes (All inside Spooky block, each registering `scene.spookyCleanup`)
**CRITICAL Anti-Slop Guards inside Spooky Block (`buildSpookyFlashlightMode` ... `// MODE 1:`):**
- NEVER reference `new_modes_sheet`, `toys_sheet`, `finish_arch_clean`, `add.ellipse`, `fillTriangle`, or `add.triangle`!
- Hide `scene.lupaContainer` & `scene.mossiContainer` on entry and restore them inside `scene.spookyCleanup`!
- Clean up all timers, tweens, pointer handlers, and `speechSynthesis.cancel()` inside `scene.spookyCleanup`!
- Add all 3 mode IDs to `MODE_BG_KEYS`, `isSpookyWorldMode()`, `isNewLogicMode`, `renderActiveMode`, `index.html` (`#spooky-menu-grid` 3x3 layout), and `STICKER_META` (33 stickers total).

### Mode 23: `dokkaebi_impostor_mirror` — 요술거울 가짜 도깨비
- **Background**: `bg_dokkaebi_house`
- **3-Depth Gate**:
  - `Lv.1`: 2 characters (1 real + 1 disguised Dokkaebi). Dragging or tapping the Magic Mirror (`dokkaebi_more_sheet` frame 0) over a character scans them: real friend giggles happily, while the disguised Dokkaebi morphs into its horned disguise sprite (`frame 3/4/5`) with cheeky giggle & purple aura!
  - `Lv.2`: 3 characters (2 real + 1 disguised Dokkaebi).
  - `Lv.3`: 4 characters (2 real + 2 disguised Dokkaebi) + smoke-cloud shuffle (`frame 2`) between disguises!
  - `Lv.4`: **Dokkaebi King Boss** disguises 3 times in a row across 4 spots — reveal & tap each time to trigger golden club & treasure pouch celebration!
- **Tap-friendly fallback for 3yo**: Both dragging the Magic Mirror over characters AND tapping the mirror / tapping a character when mirror is active works smoothly; tapping a revealed impostor bursts `poof_smoke_cloud` (`frame 2`) into `dokkaebi_shy_clean` / `dokkaebi_king_clean` and awards progress. Tapping a real friend bounces gently with *"난 진짜 친구야~"* (No-Fail, does NOT advance progress!).
- **Real verification**: Only tapping a disguised impostor counts toward round clear (random tapping real friends cannot clear).

### Mode 24: `dokkaebi_flame_escape` — 도깨비불 밤길 탈출
- **Background**: `bg_spooky_forest`
- **3-Depth Gate**:
  - `Lv.1`: 2-way moonlit fork (`stone_bridge_path` frame 9 + `bamboo_fork_sign` frame 8). Good blue `dokkaebi_flame_clean` zooms down the safe path leaving glowing trail particles; Vroomy (`cars_sheet` frame 0, synced with user's `selectedCarVariant`) waits at the bottom while `dokkaebi_king_clean` stomps closer from behind! Tapping the safe path zooms Vroomy forward!
  - `Lv.2`: 3-way fork, blue flame hint fades after 1.6s requiring short visual memory.
  - `Lv.3`: 3-way fork + cheeky `red_trick_flame` (`frame 6`) hovering over a decoy path to tempt the player!
  - `Lv.4`: 4 consecutive forks + faster chase heartbeat -> reaching `moonlit_village_gate` (`frame 7`) makes Dokkaebi King trip comically and bursts `treasure_gold_pouch` (`frame 14`) coins!
- **No-Fail Thrill**: Picking a wrong/red-flame path pops `boo_ghost_creep_clean` with a playful *"까꿍!"* bounce back so the child picks again while Dokkaebi King steps slightly closer for giggling tension (never game-over!).
- **Real verification**: Must pick the blue spirit flame's actual safe path to advance each step (3→4 steps per level).

### Mode 25: `dokkaebi_club_rhythm` — 도깨비 방망이 뚝딱!
- **Background**: `bg_dokkaebi_yard`
- **Audio**: Add 4 distinct pleasant Korean percussion/magic SFX in `src/audio.js`: `playBukDrum()`, `playDokkaebiClubBeat()`, `playSpiritBell()`, `playJangguBeat()`, plus `playMagicMirrorScan()`!
- **3-Depth Gate**:
  - Cozy `glowing_campfire` (`frame 15`) in center, Dokkaebi challenger (`dokkaebi_creep_clean` -> `boo_ghost_creep_clean` -> `dokkaebi_king_clean`) above, and giant tactile instrument buttons along the bottom (`dokkaebi_big_drum` frame 10, `golden_dokkaebi_club` frame 11, `golden_spirit_bell` frame 12, `spooky_janggu_drum` frame 13 — each >= 96px hitbox!).
  - `Lv.1`: 2 instruments (Buk + Club), 2-beat pattern.
  - `Lv.2`: 3 instruments (Buk + Club + Bell), 3-beat pattern.
  - `Lv.3`: 3 instruments, 4-beat pattern + brief atmospheric dim where only the played instrument glows brightly!
  - `Lv.4`: 4 instruments (all 4!), **Dokkaebi King 4~5-beat finale** -> success launches magic beams and showers `treasure_gold_pouch` (`frame 14`) gold coins!
- **No-Fail & Real Verification**: During demo phase, input is locked (`phase === 'demo'`) so random mashing is ignored. During player turn (`phase === 'input'`), tapping the exact sequence advances step-by-step; a wrong drum wobbles playfully (*"어? 다시 들어볼까?"*) and replays the sequence so the child genuinely matches the rhythm to clear!

## 3. UI & Grid Layout (`index.html`, `style.css`)
- Update Page 2 `#spooky-menu-grid` to a clean **3×3 grid** (9 cards total, responsive on desktop/tablet/mobile 16:9 without overflow or clipping, zero scroll needed inside 16:9 stage!).
- Update sticker counter display from `0/30` to `0/33` in `index.html` and `src/ui.js`.
- Keep Page 1 (`#world-page-playground`) strictly 16 Playground modes with ZERO spooky cards.
