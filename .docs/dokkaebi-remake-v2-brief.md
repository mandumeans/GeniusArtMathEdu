# 3 Spooky Mode Gameplay Remakes & Balance Brief

ZERO new PNGs needed (reuse existing 40 HD PNGs: `dokkaebi_more_sheet`, `spooky_night_sheet`, `cars_sheet`, `dokkaebi_*_clean`, `boo_ghost_creep_clean`, `dokkaebi_flame_clean`).
ZERO `cameras.main.flash(` anywhere! ZERO Spooky forbidden tokens (`new_modes_sheet`, `toys_sheet`, `finish_arch_clean`, `add.ellipse`, `fillTriangle`, `add.triangle`)!

## 1. Mode 25 Remake: `dokkaebi_club_rhythm` — 타악기 리듬 게임 (Falling-Note Taiko Style)
- **Root-Cause Bug Fix**: NEVER call `scene.playSquashStretch(containerWrap, 1, 1)` on a Phaser Container (because `Container.setDisplaySize(1.15, 0.86)` collapses the entire button to 1px!). Only tween `scaleX`/`scaleY` on `wrap` (`1.0 -> 1.12 -> 1.0`) or `icon` using saved `baseScale`!
- **Gameplay (Taiko / Falling-Note Percussion Rhythm)**:
  - Top HUD (`390, 40`, `520x46` — zero overlap with `#ingame-home-btn` / `#ingame-return-town-btn`), Dokkaebi drummer cheering at top-center (`480, 118`, `102x102`) beside glowing campfire (`frame 15`, `360, 118` or subtle glow) + rhythm lane guides dropping down to giant percussion pads at `y = 456`.
  - Lane counts & progression:
    - `Lv.1`: 2 lanes (큰북 `frame 10`, 방망이 `frame 11`), slow fall (`2800ms`), spawn interval `1350ms`, goal `6` hits.
    - `Lv.2`: 3 lanes (+ 황금방울 `frame 12`), fall `2350ms`, spawn `1120ms`, goal `8` hits.
    - `Lv.3`: 3 lanes, fall `1950ms`, spawn `920ms` (with rhythmic double-beat pairs!), goal `10` hits.
    - `Lv.4`: 4 lanes (+ 장구 `frame 13`, Dokkaebi King boss!), fall `1750ms`, spawn `820ms`, goal `12` hits -> `treasure_gold_pouch` (`frame 14`) celebration!
  - **Falling Notes**: Each note spawns at top of its lane (`y = 170`) using `dokkaebi_more_sheet` matching instrument icon (or glowing spirit orb + matching mini icon inside a bright colored ring!) and glides smoothly via `scene.activeSpookyTick` (or tracked tween) down to the target hit ring at `y = 446`.
  - **Generous Toddler Hit Window**: When player taps a percussion pad (`144x118` hitbox in `foregroundFxContainer`), ALWAYS play the instrument sound & bouncy pad animation immediately! Check if any active falling note in that lane is within `|note.y - 446| <= 96px` (or closest note `<= 112px` for `Lv.1`):
    - If hit (`<= 42px`: `PERFECT!!`, else `GOOD!!`): destroy note, burst stars, bounce Dokkaebi happily, increment `hits` & `combo`!
    - If no note in window: plays instrument sound & gentle bounce ONLY (No-Fail, does NOT increment `hits` — real timing verification!).
    - If a note passes past `y > 515` untouched: fades gently without penalty (`No-Fail`), next note keeps coming!
  - **Cleanup**: `scene.spookyCleanup = function () { ... }` clears timers, `activeSpookyTick = null`, kills tweens in containers, cancels speech, restores `lupaContainer` & `mossiContainer`.

## 2. Mode 21 Balance Upgrade: `spooky_cobweb_forest` — 처음엔 크고 느리게 → 점점 작고 빠르게!
- Redesign `getSpeedProfile(lv)` and critter scaling so toddlers succeed easily on Lv.1 and experience exciting progressive challenge:
  - `Lv.1`: `size: 168`, `startScale: 0.92`, `endScale: 1.24`, `hitRadius: 108`, `dropMs: 6200`, `spawnMs: 2400`, `goal: 5`, `doubleSpawn: false`
  - `Lv.2`: `size: 142`, `startScale: 0.82`, `endScale: 1.12`, `hitRadius: 92`, `dropMs: 4700`, `spawnMs: 1850`, `goal: 7`, `doubleSpawn: false`
  - `Lv.3`: `size: 118`, `startScale: 0.72`, `endScale: 1.02`, `hitRadius: 80`, `dropMs: 3400`, `spawnMs: 1450`, `goal: 8`, `doubleSpawn: true`
  - `Lv.4+`: `size: 96`, `startScale: 0.62`, `endScale: 0.94`, `hitRadius: 70`, `dropMs: 2450`, `spawnMs: 1150`, `goal: 10`, `doubleSpawn: true`
- Use smooth `Linear` ease (instead of sudden `Sine.easeIn` dive) so toddlers can track & tap critters comfortably!
- Keep eye-safe calm forest (ZERO `cameras.main.flash`, ZERO `stormDark` blinking!).

## 3. Mode 24 Remake: `dokkaebi_flame_escape` — 미로 길찾기 (Moonlit Bamboo Maze Escape)
- Replace the 3-bridge memory fork with a genuine interactive **Moonlit Stone-Bridge Maze**!
- **Maze Grid Progression (All generated/verified solvable with dead-end forks!)**:
  - `Lv.1`: `3 cols × 3 rows` (big cozy tiles, 1 fork, 1 cute ghost dead-end, 4~5 steps to gate)
  - `Lv.2`: `4 cols × 3 rows` (2 forks, 1 red trick flame dead-end, 5~6 steps to gate)
  - `Lv.3`: `5 cols × 3 rows` (2~3 forks, 2 red trick flame/ghost dead-ends, bonus `treasure_gold_pouch` on side branch!)
  - `Lv.4`: `5 cols × 4 rows` (full moonlit maze with 3 forks, patrolling Dokkaebi King animation, bonus treasure + Hanok village gate finale!)
- **Visuals (Zero Slop — 100% HD Sprites + Clean Path Tiles)**:
  - Open maze cells: `dokkaebi_more_sheet` frame `9` (`stone_bridge_path`) nicely tiled inside safe play area (`x: 110..850`, `y: 102..498`, zero overlap with top HUD `390, 40` or `#ingame-home-btn`).
  - Wall / dark forest cells: subtle dark moonlit hedge/fog tiles (or `dokkaebi_more_sheet` frame `8` signposts / dark forest gaps — clearly contrasting with bright glowing open stone-bridge cells so a 3yo immediately sees the corridors!).
  - Start cell: Player's active `selectedCarVariant` (`cars_sheet`)!
  - Exit cell: `dokkaebi_more_sheet` frame `7` (`moonlit_village_gate`) glowing warmly at top-right/right edge!
  - Dead-end surprise cells: cheeky `dokkaebi_more_sheet` frame `6` (`red_trick_flame`) or `boo_ghost_creep_clean` peeking when entered (playful "까꿍! 여긴 막혔지롱~" bounce back to previous open cell, No-Fail!).
  - Friendly guide: `dokkaebi_flame_clean` floats near the next step along the true shortest path (or pulses gently if child idles 4s, plus tapping a small glowing blue flame hint badge guides 1 step forward!).
- **Toddler-Friendly Controls (Tap Adjacent OR Finger Drag Along Path!)**:
  - Adjacent open tiles (up/down/left/right from current cell) glow with a bright cyan/gold highlight border so a 3-year-old instantly knows where they can step!
  - Tapping ANY adjacent open tile moves Vroomy smoothly to that cell (`playTiptoeStep` / `playSpiritBell`).
  - Dragging finger continuously across adjacent open tiles (`pointermove` while `isDown`) smoothly drives Vroomy step-by-step along the corridor!
  - Tapping a non-adjacent tile or wall NEVER teleports/cheats: instead plays a gentle boing + pulses the adjacent reachable tiles to show the next step (real path verification!).
  - Reaching the Hanok village gate (`frame 7`) triggers confetti, Dokkaebi King comic tumble, `treasure_gold_pouch` (`frame 14`), sticker unlock (`sticker_red_trick_flame`), and levels up `Lv.1 -> 4`!
- **Update Menu Card Subtitles in `index.html`**:
  - `dokkaebi_flame_escape`: `달빛 미로 길찾기 대모험`
  - `dokkaebi_club_rhythm`: `박자 맞춰 북·방망이 탕탕!`
