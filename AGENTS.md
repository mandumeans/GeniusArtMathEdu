# AGENTS.md — GeniusArtMathEdu (G.A.M.E.) 멀티에이전트 오케스트레이션 규칙

이 프로젝트는 **스노우맨 하네스(Snowman Harness)**에 의해 설계·최적화된 **3세 유아 맞춤형 자동차×미술×수학 인터랙티브 놀이 게임 (`GeniusArtMathEdu`, 약칭 `G.A.M.E.`)** 멀티에이전트 환경입니다.
**Gemini Pro 쿼터 효율화**를 위해 기존 6인 체제를 **정예 3인 체제(Carbon-Low 두뇌 1 + Hydrogen 실무 2)**로 통합·경량화했습니다.

---

## 👥 정예 3인 에이전트 로스터 & Gemini Pro 쿼터 절약 모델 티어링

| 에이전트 | 역할 (통합 구성) | 모델 ID (`agy models` 검증) | 핵심 책임 |
| :--- | :--- | :--- | :--- |
| [`@coordinator`](.agents/agents/coordinator.md) | 총괄 PM + 수석 기획자 *(구 `coordinator` + `game-designer`)* | **`gemini-4-carbon-low`** | 5대 놀이 월드·캐릭터 트리오 스펙(`game-spec.json`, `src/types.js`) 관리, **소규모 수정 Fast-Track 직접 처리**, 파이프라인 지휘 및 최종 승인 |
| [`@builder`](.agents/agents/builder.md) | 풀스택 게임 빌더 *(구 `game-engine-dev` + `ui-ux-dev` + 온디맨드 `pixel-artist`)* | **`gemini-4-hydrogen-medium`** | 순수 FSM 엔진(`src/engine.js`, `src/test-engine.js`) + Phaser 3 씬·유아 UX·바이링구얼 오디오(`src/audio.js`, `src/ui.js`, `style.css`, `index.html`) + *(필요 시에만)* AI PNG 에셋 번들링 |
| [`@qa-adversary`](.agents/agents/qa-adversary.md) | 적대적 QA & 유아 안전 검증관 *(독립 유지)* | **`gemini-4-hydrogen-low`** | `node src/test-engine.js`, `tests/mqs-audit.js`, `tests/qa-simulation.js` 실측 실행 및 5대 MQS 미달 시 즉시 `REJECT` |

---

## ⚡ 작업 규모별 실행 경로 (토큰 절약 핵심 규칙)

1. **Fast-Track (소규모 버그 픽스 · 수치/문구/UI 미세 조정 · 단일 파일 변경)**:
   * 별도 워커 에이전트를 띄우지 않고 **`@coordinator`가 직접 수정** 후 `node src/test-engine.js && node tests/mqs-audit.js`를 실행해 즉시 완료합니다.
2. **Standard 3-Step Pipeline (신규 기능 추가 · 다중 파일 리팩토링 · 신규 에셋 생성)**:
   * **Step 1 (`@coordinator`)**: 필요한 경우 `game-spec.json` / `src/types.js` 계약 업데이트.
   * **Step 2 (`@builder`)**: 엔진·Phaser 3 씬·UI·오디오를 단일 컨텍스트에서 일괄 구현 *(기존 PNG 에셋이 있으면 그래픽 변경 요청 없이는 절대 재생성 금지)*.
   * **Step 3 (`@qa-adversary`)**: 5대 MQS 감사 및 1,000회 유아 터치 시뮬레이션 실측 검증. 전 항목 `PASS` 시 `@coordinator`가 최종 완료 보고.

---

## 🖥️ Herdr 경량 멀티패널 런타임 규칙

이 프로젝트의 표준 실행 런타임은 **Herdr (`herdr`)** 입니다.

* **프로젝트 진입 (`run-harness.cmd`)**:
  * **외부에서 실행**: Windows Terminal 안에서 `GeniusArtMathEdu` 전용 Herdr 워크스페이스를 열거나 재접속합니다.
  * **Herdr 패널 내부(`HERDR_ENV=1`)에서 실행**: 현재 패널에서 `@coordinator` (`gemini-4-carbon-low`) 세션을 바로 시작합니다.
* **경량 멀티패널 오케스트레이션 ([`.agents/skills/herdr-orchestration/SKILL.md`](.agents/skills/herdr-orchestration/SKILL.md))**:
  * `HERDR_ENV=1`에서도 **최대 1개 워커 패널만 순차 운용·재사용**하여 불필요한 세션 부트스트랩 토큰 소모를 방지합니다.
  * `HERDR_ENV`가 없는 일반 환경에서는 Herdr CLI를 호출하지 않고 기본 서브에이전트 방식으로 폴백합니다.
