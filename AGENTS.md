# AGENTS.md — GeniusArtMathEdu (G.A.M.E.) 멀티에이전트 오케스트레이션 규칙

이 프로젝트는 **스노우맨 하네스(Snowman Harness)**에 의해 설계·주입된 **3세 유아 맞춤형 자동차×미술×수학 인터랙티브 놀이 게임 (`GeniusArtMathEdu`, 약칭 `G.A.M.E.`)** 멀티에이전트 환경입니다.
원조 프로젝트(`C:\Users\burni\Documents\Dev\GIT\GoodAppMyEdu`)의 주인공 **`루파(Lupa)`**와 **`모시(Mossi)`**를 계승하고, 아기가 가장 좋아하는 **신규 자동차 캐릭터 `부릉이(Vroomy)`와 자동차 친구들**을 결합하여 **링고키즈(Lingokids)**를 뛰어넘는 독창적인 Playlearning 경험을 구축합니다.

---

## 👥 전문 에이전트 로스터 & Brain-Heavy 하이브리드 모델 티어링

| 에이전트 | 역할 | 모델 티어 (안 A) | 핵심 책임 |
| :--- | :--- | :--- | :--- |
| [`@coordinator`](.agents/agents/coordinator.md) | 총괄 PM / 링고키즈·G.A.M.E. 벤치마크 수호 | **`gemini-4-carbon-high`** | 원조 캐릭터 이식 확인, 신규 자동차 캐릭터 및 5대 놀이 월드 파이프라인 지휘, 반려/승인 통제 |
| [`@game-designer`](.agents/agents/game-designer.md) | 유아 에듀테크 & 게임 수석 기획자 | **`gemini-4-carbon-high`** | 3세 맞춤 Art×Math×Car 5대 놀이 시스템, 자석 스냅 보정, 영재 위장 리포트 스키마(`game-spec.json`, `src/types.js`) 선행 설계 |
| [`@pixel-artist`](.agents/agents/pixel-artist.md) | AI 캐릭터·자동차 아트 디렉터 | **`gemini-4-hydrogen-medium`** | 원조 `lupa_clean.png`, `mossi_clean.png` 이식 + `image-generator`(Nano Banana)로 신규 자동차 캐릭터(`Vroomy` 등 4×4 시트) 및 타운 배경 생성, Flood-Fill 투명화 및 `src/assets-bundle.js` 패킹 |
| [`@game-engine-dev`](.agents/agents/game-engine-dev.md) | 코어 상태 머신 엔진 개발자 | **`gemini-4-hydrogen-low`** | 5대 놀이 모드·색채 혼합·1~5 주유 카운팅·도형 다리 매칭·발달 통계·스티커 수집을 처리하는 순수 FSM `src/engine.js` 및 `src/test-engine.js` 구현 |
| [`@ui-ux-dev`](.agents/agents/ui-ux-dev.md) | Phaser 3 씬 / 유아 터치 UX / 사운드·TTS 개발자 | **`gemini-4-hydrogen-high`** | Phaser 3 5대 인터랙티브 씬, 마그네틱 드래그 스냅, 물감 세차/도색 이펙트, Web Audio 경적/실로폰 신시사이저 + 한/영 바이링구얼 TTS(`src/audio.js`), 위장 헤더 & 3초 홀드 부모 리포트(`src/ui.js`, `index.html`) 구현 |
| [`@qa-adversary`](.agents/agents/qa-adversary.md) | 적대적 품질 & 유아 안전성 검증자 | **`gemini-4-carbon-high`** | 5대 MQS 감사(`tests/mqs-audit.js`) 및 3세 유아 터치 아키타입 1,000회 시뮬레이션(`tests/qa-simulation.js`) 실측 검증 |

---

## 🔁 표준 5단계 실행 파이프라인

1. **Phase 1 — 기획 & 데이터 계약 선행 수립 (`@game-designer`)**:
   * `GEMINI.md`의 5대 놀이 모드(부릉부릉 타운 허브, 무지개 버블 세차 & 색깔 도색, 1~5 과일 주유소, 모양 블록 다리 & 타워 크래시, 경적 실로폰 한/영 퍼레이드)와 캐릭터 트리오(`Lupa`, `Mossi`, `Vroomy`) 스펙을 담은 `game-spec.json`과 `src/types.js`를 먼저 확정합니다.
2. **Phase 2 — 원조 캐릭터 이식 & 신규 AI 자동차 에셋 번들링 (`@pixel-artist`)**:
   * [`.agents/skills/ai-sprite-pipeline/SKILL.md`](.agents/skills/ai-sprite-pipeline/SKILL.md)에 따라 `C:\Users\burni\Documents\Dev\GIT\GoodAppMyEdu\assets\lupa_clean.png`, `mossi_clean.png`를 `assets/`로 복사하고, `image-generator`로 신규 자동차 캐릭터 스프라이트 시트(`assets/cars_spritesheet_clean.png`)와 놀이 타운 배경(`assets/playworld_bg.png`)을 생성·투명화한 뒤 `src/assets-bundle.js`로 통합 패킹합니다.
3. **Phase 3 — 코어 엔진 & Phaser 3 비주얼/바이링구얼 사운드 병렬 구현 (`@game-engine-dev` + `@ui-ux-dev`)**:
   * `src/engine.js`, `src/test-engine.js`, `src/audio.js`, `src/ui.js`, `style.css`, `index.html`을 구현합니다.
4. **Phase 4 — 적대적 5대 MQS & 1,000회 유아 터치 시뮬레이션 검증 (`@qa-adversary`)**:
   * `tests/qa-simulation.js`와 `tests/mqs-audit.js`를 실행하여 5대 MQS(특히 원조 PNG + 신규 자동차 PNG 실존 여부, No-Fail 불변성, 자석 스냅 보정, 3초 홀드 Parental Gate)를 전수 검사합니다. 미달 시 즉시 `REJECT`하고 재작업을 지시합니다.
5. **Phase 5 — 최종 승인 및 납품 (`@coordinator`)**:
   * 전 항목 `PASS` 확인 후 최종 결과를 보고합니다.

---

## 🖥️ Herdr 멀티패널 런타임 및 실행 규칙

이 프로젝트의 표준 실행 런타임은 **Herdr (`herdr`)** 입니다.

* **프로젝트 진입 (`run-harness.cmd`)**:
  * **외부(탐색기/터미널)에서 실행**: Windows Terminal 안에서 `GeniusArtMathEdu` 전용 Herdr 워크스페이스를 열거나 재접속합니다.
  * **Herdr 패널 내부(`HERDR_ENV=1`)에서 실행**: 중첩 실행을 방지하고 현재 패널에서 `agy` 코디네이터 세션을 바로 시작합니다.
* **멀티패널 오케스트레이션 ([`.agents/skills/herdr-orchestration/SKILL.md`](.agents/skills/herdr-orchestration/SKILL.md))**:
  * `HERDR_ENV=1` 환경에서는 `@coordinator`가 `herdr pane split` + `herdr agent start <name> --kind agy` + `herdr agent prompt --wait`를 사용하여 각 Phase 에이전트(`game-designer`, `pixel-artist`, `game-engine-dev`, `ui-ux-dev`, `qa-adversary`)와 테스트 패널을 실제 Herdr 분할 화면으로 가동·관제합니다.
  * `HERDR_ENV`가 없는 일반 환경에서는 Herdr CLI 제어 명령을 호출하지 않고 기본 서브에이전트 방식으로 폴백합니다.
