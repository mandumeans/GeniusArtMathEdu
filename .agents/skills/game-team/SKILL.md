---
name: game-team
description: "GeniusArtMathEdu (G.A.M.E.) 6인 멀티에이전트 팀을 가동하여 원조 캐릭터(루파·모시) 이식 + 신규 AI 자동차 캐릭터(부릉이) 생성 + 링고키즈 감성 5대 미술·수학·자동차 놀이 월드를 자율 개발 및 검증하는 오케스트레이션 스킬"
---

# GeniusArtMathEdu (`G.A.M.E.`) Autonomous Team Execution Skill

사용자가 이 프로젝트에서 게임 개발 또는 업데이트를 요청하면 `@coordinator` 지침에 따라 아래 순서로 에이전트 파이프라인을 가동하십시오.

> [!NOTE]
> **Herdr 런타임 분기**: 현재 환경에 `HERDR_ENV=1`이 설정되어 있으면 [`.agents/skills/herdr-orchestration/SKILL.md`](../herdr-orchestration/SKILL.md)에 따라 각 Phase 에이전트를 Herdr 분할 패널(`herdr pane split` → `herdr agent start --kind agy` → `herdr agent prompt --wait`)로 가동하고, Phase 4 테스트(`node src/test-engine.js && node tests/mqs-audit.js && node tests/qa-simulation.js`)도 전용 셸 패널(`herdr pane run`)로 실시간 모니터링하십시오. `HERDR_ENV`가 없으면 일반 서브에이전트 모드로 실행합니다.

1. **Phase 1 (`@game-designer`)**: `game-spec.json` 및 `src/types.js` 작성 (루파·모시·부릉이 3총사, 5종 변신 자동차, 5대 Art×Math×Car 놀이 모드, 한/영 바이링구얼 단어 사전, 학부모 위장 리포트 스키마 확정)
2. **Phase 2 (`@pixel-artist`)**:
   * `C:\Users\burni\Documents\Dev\GIT\GoodAppMyEdu\assets\lupa_clean.png`, `mossi_clean.png`를 `assets/`로 복사
   * `image-generator`로 `assets/playworld_bg.png` 및 `assets/cars_spritesheet_clean.png`(4×4 자동차·과일·도형 시트) 생성 및 외곽선 보존형 Flood-Fill 투명화
   * 4종 PNG 전체를 `src/assets-bundle.js`(`window.SnowmanAssetBundle`)로 Zero-CORS 패킹
3. **Phase 3 (`@game-engine-dev` & `@ui-ux-dev`)**:
   * `src/engine.js` & `src/test-engine.js` 구현 및 단위 테스트 통과
   * `src/audio.js` (Web Audio 자동차·실로폰 신시사이저 + 한/영 바이링구얼 TTS), `src/ui.js` (Phaser 3 5대 놀이 씬 + 자석 스냅 + 3초 홀드 학부모 리포트), `style.css`, `index.html` 구현
4. **Phase 4 (`@qa-adversary`)**:
   * `tests/qa-simulation.js` (1,000회 유아 터치 시뮬레이션) 및 `tests/mqs-audit.js` (5대 MQS 감사) 실행
   * 전 항목 `PASS` 확인 후 최종 보고
