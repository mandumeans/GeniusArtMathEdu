# House of the Dead Style Crypt Rail-Shooter Brief (`@builder`)

사용자가 `해골 쿵쿵 지하실` (`buildSpookySkeletonCryptMode`)이 `거미줄 숲밤`과 겹치지 않게 **1인칭 오락실 레일 건슈팅 — "하우스 오브 더 데드(The House of the Dead)" 스타일**로 완전히 새롭게 만들어 달라고 요청했습니다!

*(절대 규칙: `setDisplaySize` 후 반드시 `baseScaleX/baseScaleY` 상대 트윈, `spooky_night_sheet` 6번 부끄 해골 절대 사용 금지, `add.ellipse`/`fillTriangle`/`add.triangle` 금지, 모든 타이머/포인터 리스너 `spookyCleanup()` 100% 정리, No-Fail 유지, 외국인 남자 음성 금지!)*

---

## 1. 오락실 건슈팅 전용 SFX 2종 추가 (`src/audio.js`)
기존 34개 export는 모두 유지하면서 아래 2종을 추가 & export하세요:
- `playArcadeShot()`: 묵직하고 시원한 오락실 매직 건슈팅 사격음 (짧은 화이트노이즈 펀치 + `780Hz → 140Hz` 스퀘어/트라이앵글 킥, 연사 시 쾌감 극대화!)
- `playArcadeReload()`: 경쾌한 `"찰칵! 철컥!"` 2단 장전 사운드 (고음 메탈릭 클릭 2회 + 상승 차임)

---

## 2. `해골 쿵쿵 지하실` (`buildSpookySkeletonCryptMode`) — 하우스 오브 더 데드(HOTD) 1인칭 레일 슈터 완전 재구축 (`src/ui.js`)

### A. 1인칭 카메라 레일 전진 연출 (Room 1 ➔ Room 2 ➔ Boss Room!)
- `scene.bgImage` (`bg_spooky_crypt`)의 스케일·위치를 직접 연출해 **진짜 1인칭 시점으로 지하실 안으로 걸어 들어가는 느낌** 구현!
  - 방 전환(`advanceToRoom(roomNum)`) 시: `playHeavyStomp()` 발소리와 함께 배경 이미지가 부드럽게 **앞으로 줌인+좌우 걸음 흔들림(`displayWidth 960 → 1140`, `y` 상하 바운스)**하며 다음 방으로 돌입! 화면 중앙에 오락실 스타일 **`ROOM 1` / `ROOM 2` / `⚠️ BOSS ROOM`** + **`GO! ▶▶`** 배너가 번쩍 지나감!
  - 방마다 어둠/조명 틴트를 차별화 (`Room 1`: 깊은 보라빛 횃불 입구, `Room 2`: 청록·보라 안개 깊은 통로 + 천둥 번개, `Room 3`: 붉은 횃불 보스 제단)!
  - *(주의: `spookyCleanup()`에서 `scene.bgImage`를 반드시 원래 `setPosition(480, 270).setDisplaySize(960, 540).clearTint()`로 복원할 것!)*

### B. 1인칭 조준선(Crosshair) + 6발 별빛 탄창 & 찰칵 장전 (RELOAD!)
- **실시간 조준선 (`crosshairWrap`)**: 포인터 이동/터치 위치에 날렵한 **황금-시안 원형 조준선**(`Graphics` 십자선 + 원 테두리 — UI HUD/레티클 용도)이 따라다니며, 사격 시 순간 확대 반동 + 히트 마커(`✕` 붉은/황금 플래시) 연출!
- **하단 6발 마법 별빛 탄창 HUD (`6 shots`) + 초대형 `장전! RELOAD` 버튼**:
  - 화면 하단 우측/중앙에 6개의 빛나는 탄환 슬롯(`dokkaebi_flame_clean` 6개) + 큼직한 **`🔄 장전!`** 버튼 배치.
  - 화면 아무 곳이나 터치하면 그 지점에 **`playArcadeShot()` + 조준선 반동 + 총구 섬광(`spooky_night_sheet` frame 14 작은 번개 스파크)**이 터지며 탄환 1발 소모!
  - 6발을 다 쓰면 **유아가 막히지 않도록**: 커다란 **`🔄 장전!`** 버튼이 번쩍이며 `"장전! 찰칵!"` 안내가 뜨고, **장전 버튼을 누르거나 OR 0.65초 후 자동 쾌속 장전**(`playArcadeReload()`)되어 절대 답답하게 멈추지 않음! (수동으로 장전 버튼을 눌러도 언제든 즉시 6발 풀충전!)

### C. 하우스 오브 더 데드 스타일 방별 조우(Encounter) & 약점 타겟 링(`🎯`)!
1. **ROOM 1 (돌기둥 기습전 — 4마리 처치)**:
   - 카메라가 전진해 멈추면, **좌측/우측 돌기둥 뒤에서 해골(`frame 3`)과 유령이 홱! 튀어나와** 화면 앞으로 비틀거리며 돌진!
   - 각 적 몸 위에 **맥박치는 빨강-노랑 원형 조준 타겟 링(`targetRing`)**이 표시되어 아기가 *"저 빨간 원을 쏘면 된다!"*를 글자 없이 0.5초 만에 이해!
   - 사격 명중 시 **붉은 히트 플래시 + 강한 뒤로 밀림(Hit-Stun) + `playBoneRattle()`**! 처치 시 공중으로 빙글빙글 날아가며 별·금화 폭발!
2. **ROOM 2 (안개 통로 & 천둥 습격전 — 5마리 처치)**:
   - 카메라가 더 깊숙이 전진(`GO! ▶▶`)! 천둥번개가 치는 통로에서 **2~3발 튼튼한 붕대 미라(`frame 4`, 머리 위 체력 점 2~3개 표시!)**가 어슬렁 다가오고, **박쥐(`frame 1`)**가 화면을 가로질러 급습!
   - 적이 화면 코앞까지 다가와 공격 타이밍이 되면 **붉은 위험 경고 링이 꽉 차며** 화면 앞을 긁는 듯한 **붉은 클로 플래시 + `playJumpScareSting()` + 강한 셰이크 (`"으아악! 까꿍!"`)** 후 적이 뒤로 살짝 물러나 재도전(No-Fail)!
3. **ROOM 3 (보스전 — THE SKELETON KING `보스 출현!` + HOTD 약점 서클 캔슬!!)**:
   - 카메라가 보스 방으로 돌입하며 **오락실 보스 등장 프리즈 연출** + 상단 **대형 `BOSS HP` 게이지 바** 출현!
   - **초대형 270px 황금왕관 해골대왕(`frame 5`)**이 천둥과 함께 출현해 3~4초 주기로 화면을 향해 **돌진 공격을 준비(`몸이 커지며 붉은 기운!`)**!
   - **핵심 HOTD 메커니즘 — 이동하는 약점 서클(`🎯`) 캔슬!**:
     - 해골대왕이 돌진 준비를 할 때마다 왕관 / 왼팔 / 오른팔 / 가슴 중 한 곳에 **거대하고 번쩍이는 붉은-황금 과녁 서클(Weak-Point Ring)**이 뜸!
     - 아기가 약점 서클(또는 보스 본체, 단 약점 명중 시 **2배 크리티컬 `CRITICAL!!` 폭발!**)을 연사해 맞추면 **보스 돌진이 통쾌하게 캔슬되며 `"크악!"` 뒤로 튕겨나감** + 보스 HP 대폭 감소!
     - 보스 HP를 0으로 만들면 **오락실 클리어 슬로모션 폭발 + 황금 사탕 보물상자(`frame 15`) + `"STAGE CLEAR!!"` 팡파르** → 다음 `STAGE 2`(더 빠른 적, 더 많은 기습!)로 계속 진행!

### D. 중요 체크리스트
- `spooky_night_sheet` **frame 6(부끄 해골) 절대 사용 금지!**
- `scene.bgImage`의 위치/크기/틴트를 `spookyCleanup()`에서 반드시 원복(`setPosition(480, 270).setDisplaySize(960, 540).clearTint()`)!
- 모든 `setDisplaySize` 스프라이트는 `baseScaleX/baseScaleY` 기준으로만 트윈!
- `scene.input.on('pointerdown' / 'pointermove')` 및 모든 타이머는 `spookyCleanup()`에서 100% 해제!
- `tests/mqs-audit.js`의 `required34AudioApis`에 `playArcadeShot`, `playArcadeReload` 추가해 **36개 Audio API**로 업데이트!
- 완료 후 `node --check src/audio.js; node --check src/ui.js; node src/test-engine.js; node tests/mqs-audit.js` 100% 통과 확인 후 보고하세요.
