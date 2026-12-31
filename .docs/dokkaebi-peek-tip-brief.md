# "도깨비 까꿍집" 끝트머리 살짝 삐죽 숨바꼭질 전면 리메이크 브리프 (`@builder`)

사용자 피드백에 따라 `도깨비 까꿍집` (`buildDokkaebiMagicMode`)을 기존의 뻔한 랜덤 클릭 방식에서 완전히 탈피하여, **한옥 방에 여러 오브젝트(5→8개)를 배치하고 그 뒤에 도깨비·유령이 숨어서 아주 끝트머리(뿔 끝·귀 끝·꼬리·옆얼굴 모서리)만 살짝 삐죽 보여주는 진짜 시각 관찰 숨바꼭질**로 전면 재구축합니다!

*(절대 규칙: `setDisplaySize` 후 반드시 `_baseScaleX/_baseScaleY` 상대 트윈, `spooky_night_sheet` frame 6 부끄 해골 절대 금지, `add.ellipse`/`fillTriangle`/`add.triangle` 금지, 영어/외국인 남자 음성 절대 금지 — 오직 한국어 음성만 사용, 모든 타이머/트윈/리스너 `spookyCleanup()` 100% 정리, No-Fail 유지!)*

---

## 1. 오브젝트 풀 & 원근 배치 (`bg_dokkaebi_house.png`)
- 진입 시 `scene.lupaContainer.setVisible(false); scene.mossiContainer.setVisible(false);`로 하단 캐릭터를 숨겨 한옥 대청마루 전체(960×540)를 넉넉하게 사용하고, `spookyCleanup()`에서 `setVisible(true)`로 반드시 복원합니다.
- 기존 `bg_dokkaebi_house.png`의 중앙 달빛 창문(`x: 480, y: 222`)과 어울리도록 **8개의 겹치지 않는 슬롯(뒷줄 4 + 앞줄 4)**을 정의하고 레벨에 따라 배치 개수를 늘립니다:
  - **Lv.1**: **5개** 오브젝트 (라운드 목표 **3마리** 찾기)
  - **Lv.2**: **6개** 오브젝트 (라운드 목표 **4마리** 찾기)
  - **Lv.3**: **7개** 오브젝트 (라운드 목표 **4마리** + 대왕 도깨비 피날레)
  - **Lv.4+**: **8개** 오브젝트 (라운드 목표 **5마리** + 대왕 도깨비 피날레)
- **사용할 정식 HD 오브젝트 풀** (`spooky_props_sheet` & `spooky_night_sheet` — 도형 때우기 0%):
  1. 장롱 (`spooky_props_sheet`, frame `4`)
  2. 병풍 (`spooky_props_sheet`, frame `2`)
  3. 장독대 (`spooky_props_sheet`, frame `0`)
  4. 보물 궤짝 (`spooky_props_sheet`, frame `1`)
  5. 나무 그루터기 (`spooky_props_sheet`, frame `3`)
  6. 기와 문 (`spooky_props_sheet`, frame `5`)
  7. 보글보글 마녀 가마솥 (`spooky_night_sheet`, frame `12`)
  8. 고대 석함 (`spooky_night_sheet`, frame `11`)
  *(모든 슬롯은 서로 최소 140px 이상 간격을 유지하며, 상단 HUD `y <= 78`과 겹치지 않게 뒷줄 `y: 235~268`, 앞줄 `y: 382~428`에 원근감 있게 배치: 뒷줄 `size: 152~166`, 앞줄 `size: 168~188`, `depth`도 앞줄이 뒷줄보다 높게 설정)*

---

## 2. 핵심 메커니즘 — "아주 끝트머리만 살짝 삐죽!" 진짜 레이어 은신 (`Tip-Peek`)
- **레이어 구조**: 각 오브젝트마다 `slotContainer` 내부에 **[0] 숨은 몬스터(`hiderSpr`, 뒤)** ➔ **[1] 오브젝트 본체(`propSpr`, 앞)** 순서로 자식을 추가해, 오브젝트 불투명 본체가 몬스터의 **82~90%를 자연스럽게 가리도록** 구현합니다!
  - *(주의: 오브젝트 자체의 투명 여백이 있으므로, 몬스터 크기(`hiderSize`)를 오브젝트 크기(`propSize`)의 약 `0.62~0.72`배로 맞추고, 중심에서 위(`top`), 좌(`left`), 우(`right`) 방향으로 정밀 오프셋을 계산해 **반드시 끝트머리(뿔 끝 / 귀 끝 / 호박 꼭지 / 팔 끝 / 꼬리 끝)만 오브젝트 외곽선 바깥으로 살짝 삐죽** 튀어나오게 설계하세요!)*
  - **레벨별 끝트머리 노출량(`peekRatio`, 점진적 난이도)**:
    - `Lv.1`: 넉넉한 끝트머리 노출 (오브젝트 반지름의 `0.40~0.44` 오프셋 + 삐죽 흔들림 `±6px`)
    - `Lv.2`: 적당한 끝트머리 노출 (`0.36~0.40` 오프셋 + `±5px`)
    - `Lv.3`: 아슬아슬한 끝트머리 노출 (`0.32~0.36` 오프셋 + `±4px`)
    - `Lv.4+`: 아주 미세한 끝트머리 노출 (`0.29~0.33` 오프셋 + `±4px`)
  - **은신 방향(`peekDir`: `'top'` / `'left'` / `'right'`)**:
    - `'top'`: 오브젝트 상단 뒤로 살짝 올라와 뿔/왕관/머리 꼭대기 끝트머리만 삐죽!
    - `'left'`: 오브젝트 왼쪽 모서리 뒤로 `-18°` 기울어져 귀/손/얼굴 끝자락만 삐죽!
    - `'right'`: 오브젝트 오른쪽 모서리 뒤로 `+18°` 기울어져 반대쪽 끝트머리만 삐죽!
  - **살아있는 숨쉬기 & 몰래 빼꼼 애니메이션**:
    - 숨은 몬스터가 `1.4~2.2초` 주기로 아주 살짝 `5~9px` 바깥으로 빼꼼 나왔다가 다시 쏙 들어가는 루프 트윈을 실행해, 아기가 화면 전체를 눈으로 훑을 때 *"어?! 저기 뭔가 살짝 움직였는데?!"* 하는 진짜 숨바꼭질 쾌감을 줍니다!
  - **6초 무입력 부드러운 힌트 (No-Fail)**:
    - 아기가 6.5초 동안 못 찾으면 숨은 몬스터가 잠깐 `14px` 더 빼꼼 나와 까딱거리며 한국어로 `"히히~ 여기 숨어있지롱!"` 힌트를 줍니다.

- **숨는 몬스터 풀 (정식 RGBA 스프라이트, frame 6 절대 금지!)**:
  - 청도깨비 (`dokkaebi_creep_clean` → 들켰을 때 `dokkaebi_shy_clean`!)
  - 부끄유령 (`boo_ghost_creep_clean` → 들켰을 때 `boo_ghost_shy_clean`!)
  - 보라눈 그림자 (`shadow_ender_clean`)
  - 호박유령 (`spooky_night_sheet`, frame `2`)
  - 거미 (`spooky_night_sheet`, frame `0`)
  - 박쥐 (`spooky_night_sheet`, frame `1`)
  - **피날레 보스 (`Lv.2+` 마지막 1마리)**: 대왕 적도깨비 (`dokkaebi_king_clean`, 가장 큰 장롱/병풍/기와문 뒤에 거대한 뿔·왕관 끝트머리만 삐죽!)

---

## 3. 터치 판정 & 코믹 리액션 (진짜 숨바꼭질 판정, 100% No-Fail)

1. **라운드 시작 / 다음 숨기 연출 (`hideNextMonster`)**:
   - 화면 상단 알림 + 한국어 음성 `"꼭꼭 숨어라~ 어디 숨었을까?"` (`speakBilingual('', ..., { priority: true })`)
   - 짧은 암전 깜빡임(`0.28s`, `blackoutRect` 최상단 `bringToTop`) 또는 몬스터가 휙 달려가 숨는 연출 후, 이전과 **다른** 랜덤 오브젝트 뒤에 쏙 숨어 끝트머리만 살짝 삐죽!
2. **✅ 진짜 숨은 오브젝트를 터치했을 때 (정답!)**:
   - `busy` 잠금 후 `playCreakDoor()` + 오브젝트가 옆으로 젖혀지며(`angle: ±22°`, 살짝 밀림)!
   - 숨은 몬스터가 오브젝트 **앞 레이어(최상단)**로 확!! 튀어나오며, 도깨비/유령은 부끄러운 스프라이트(`dokkaebi_shy_clean` / `boo_ghost_shy_clean`)로 전환!
   - `playGiggle()` + `playJumpScareSting()`(또는 경쾌한 까꿍) + 한국어 대사 (`"으악! 들켰다! 까꿍!"`, `"어떻게 찾았지?! 히히!"`)
   - 금화 주머니(`spooky_props_sheet` frame `15`) + 별가루 폭발!
   - 대왕 적도깨비 피날레일 때는 들킨 뒤 황금 도깨비 방망이(`spooky_props_sheet` frame `6`)가 나타나 2~3번 `뚝딱!` 치면 `"금 나와라 뚝딱!"` 대폭발 후 `Lv.+1`!
3. **❌ 빈 오브젝트를 터치했을 때 (진짜 꽝 — 절대 카운트 증가 금지!)**:
   - `playPop()` + 오브젝트가 `덜컹!` 흔들리며 뚜껑/옆에서 **엉뚱한 한옥 소품**(도토리묵 frame `12` / 매운 고추 frame `13` / 송편 frame `14` 중 1개)이 뿅 나왔다가 0.75초 뒤 쏙 들어감!
   - 한국어 힌트 음성(쿨다운 900ms 적용): `"어? 여긴 없네! 다른 데를 잘 살펴봐!"`
   - 동시에 **진짜 숨은 몬스터**가 자기 오브젝트 뒤에서 잠깐 `10px` 더 빼꼼 까딱거리며 시선을 살짝 유도! (그래도 어디인지 직접 눌러야 통과!)

---

## 4. 메뉴·감사 업데이트 & 품질 체크리스트
- `index.html`: `dokkaebi_magic` 카드 부제를 `"가구 뒤 삐죽! 숨은 도깨비 찾기"`로 업데이트!
- `tests/mqs-audit.js`: 신규 `buildDokkaebiMagicMode` 감사 업데이트:
  - 다중 오브젝트 배치(최소 5~8개 슬롯), 끝트머리 삐죽 은신 로직(`peekDir` / `hiderSpr`), 빈 오브젝트 꽝 처리(도토리묵/고추/송편), `lupaContainer`/`mossiContainer` 숨김 및 복원, `_baseScaleX/_baseScaleY` 상대 트윈, `frame 6` 금지, 타이머/트윈 자동 정리 검증!
- 완료 후 `node --check src/ui.js; node src/test-engine.js; node tests/mqs-audit.js; node tests/qa-simulation.js` 100% 통과 확인 후 보고하세요.
