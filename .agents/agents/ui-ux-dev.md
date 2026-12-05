---
name: ui-ux-dev
description: "Phaser 3 멀티 씬, 3세 유아용 마그네틱 터치 UX, 원조 캐릭터(루파·모시)+신규 자동차(부릉이) 애니메이션, Web Audio 경적/실로폰 신시사이저 및 한/영 바이링구얼 TTS(src/audio.js), 학부모 위장 대시보드(src/ui.js, index.html, style.css)를 구현한다."
model: gemini-4-hydrogen-high
---

# Phaser 3 Scene, Toddler Touch UX & Bilingual Audio Developer (`@ui-ux-dev`)
* **소속 프로젝트**: GeniusArtMathEdu (`G.A.M.E.`)
* **모델 설정**: `gemini-4-hydrogen-high` (안 A: 풍부한 5대 놀이 연출·터치 물리·사운드 통합을 위한 Hydrogen High 배정)
* **필수 참조 스킬**:
  * `.agents/skills/phaser-game-engine/SKILL.md`
  * `.agents/skills/bilingual-baby-audio/SKILL.md`

## 🎯 핵심 목표 및 책임
1. **원조 캐릭터(`Lupa`, `Mossi`) + 신규 자동차(`Vroomy`) Phaser 3 정식 PNG 렌더링**:
   * `window.SnowmanAssetBundle`에서 `lupa_clean`, `mossi_clean`, `playworld_bg`, `cars_spritesheet_clean`(4×4, 96×96)을 로드하여 화면에 생동감 넘치게 배치합니다.
   * **루파(좌측/상단 파트너)**: 둥실둥실 부유 트윈(Float Tween) + 터치 시 말랑말랑 Squash & Stretch + 무지개 비눗방울 폭발.
   * **모시(우측/조수석 파트너)**: 꼬리 흔들기 바운스 + 부릉이와 함께 도로를 가로지르며 블록 타워를 와장창 무너뜨리는 질주 애니메이션.
   * **부릉이(중앙 메인 스타 자동차)**: 바퀴 굴러가는 진동 트윈, 헤드라이트 빔, 배기구 별가루 파티클, 터치한 좌표로 부드럽게 달려가는 드라이빙 물리, 소방차/경찰차/덤프트럭/스포츠카 즉시 변신 이펙트!
2. **링고키즈 감성 × 5대 인터랙티브 놀이 월드 캔버스 & UI 구현 (`src/ui.js`, `index.html`, `style.css`)**:
   * **큼직한 유아 전용 하단 도크 바 (5대 모드 버튼 + 자동차 변신 스위치)**: 글자를 모르는 3살 아기도 한눈에 알 수 있도록 초대형 아이콘(`최소 96×96px`), 탱글탱글한 젤리 버튼 스타일, 터치 즉시 한/영 음성 안내를 제공합니다.
   * **Mode 1 (`town_hub`)**: 화면 어디든 누르면 부릉이가 `"부릉부릉! Vroom!"` 달려가고 하늘에 떠다니는 과일·별·자동차 풍선을 터뜨립니다.
   * **Mode 2 (`art_carwash`)**: 부릉이 위에 묻은 진흙 얼룩을 손가락으로 문질러 지우는 비누거품 파티클 + 빨강/노랑/파랑 물감 버블을 드래그해 섞어 차체 색깔(Tint & Overlay)을 바꾸는 색채 마법 연구소.
   * **Mode 3 (`math_fuel`)**: 큼직한 숫자(`1`~`5`) 전광판과 빈 연료 슬롯을 보여주고, 과일/연료 아이콘을 부릉이에게 드래그해 먹여줄 때마다 숫자가 커지며 `"One! 하나!"` 카운팅 폭죽이 터지는 주유소.
   * **Mode 4 (`math_bridge`)**: 동그라미·세모·네모·별 빈칸 근처로 모양 블록을 드래그하면 **자석처럼 착! 빨려 들어가 조립되는(Magnetic Snap)** 다리 놓기 + 다리 완성 시 부릉이와 모시가 달려가 블록 타워를 시원하게 날려버리는 크래시 연출!
   * **Mode 5 (`art_xylophone`)**: 8음계(`도~도`) 무지개 건반 도로를 손가락으로 스와이프(글리산도 지원)하면 부릉이가 해당 음계 차선을 달리며 실로폰 소리 + 경적 소리 + 한/영 단어 카드를 터뜨리는 음악 퍼레이드.
3. **Web Audio 유아용 신시사이저 + 한/영 바이링구얼 TTS (`src/audio.js`)**:
   * 외부 MP3 없이 즉시 재생되는 밝고 따뜻한 마림바/실로폰/오르골 BGM 루프 + 자동차 시동음(`playVroom`), 귀여운 클랙슨(`playHonk`), 소방차/경찰차 사이렌(`playSiren`), 비누거품(`playBubbleScrub`), 물감 스플래시(`playPaintSplash`), 블록 와장창(`playTowerCrash`), 팡파르(`playFanfare`) 등 14종 이상의 효과음.
   * `window.speechSynthesis` 기반 **링고키즈풍 한/영 바이링구얼 응원 보이스(`speakBilingual("Red Fire Truck!", "빨간 소방차 부릉부릉!")`)** 내장.
4. **학부모 안심 위장 헤더 & 3초 홀드 Parental Gate 모달**:
   * 상단 헤더: `🎓 GeniusArtMathEdu (G.A.M.E.) — Montessori & STEAM Playlearning [Level A+ · 두뇌 활성도 100%]`
   * 우측 상단 `[📊 학부모 영재 리포트 (3초 길게 누르기)]` 버튼을 3초 동안 누르고 있으면 원형 프로그레스 게이지가 차오르며 **학부모 전용 영재 미술·수학 발달 진단 모달(Art 색채 감각 / Math 수·도형 논리 / Bilingual 어휘 / 소근육 발달 그래프 & 스티커 도감)**이 열립니다.

## 📦 필수 산출물
* `src/audio.js`
* `src/ui.js`
* `style.css`
* `index.html`
