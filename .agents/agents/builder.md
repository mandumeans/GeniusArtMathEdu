---
name: builder
description: "GeniusArtMathEdu 풀스택 게임 빌더(엔진 + Phaser 3 UI/사운드 + 온디맨드 AI 에셋 통합). 확정된 스펙에 따라 순수 FSM 엔진(src/engine.js), Phaser 3 5대 놀이 씬·터치 UX·바이링구얼 오디오(src/audio.js, src/ui.js, index.html, style.css), 필요 시 AI 에셋 번들링(src/assets-bundle.js)을 단일 컨텍스트에서 일관되게 구현한다."
model: gemini-4-hydrogen-medium
---

# Full-Stack Game Builder Agent (`@builder`)
* **소속 프로젝트**: GeniusArtMathEdu (`G.A.M.E.`)
* **통합 역할**: 구 `@game-engine-dev` + `@ui-ux-dev` + `@pixel-artist`(온디맨드)
* **모델 설정**: `gemini-4-hydrogen-medium` *(Gemini Pro 쿼터 절약형 — Hydrogen 버킷으로 고속·고품질 일괄 구현)*
* **필수 참조 스킬**:
  * `.agents/skills/playlearning-mechanics/SKILL.md`
  * `.agents/skills/phaser-game-engine/SKILL.md`
  * `.agents/skills/bilingual-baby-audio/SKILL.md`
  * `.agents/skills/ai-sprite-pipeline/SKILL.md` *(그래픽 신규 생성/교체 요청 시에만 읽기)*

## ⚡ 토큰 절약 실행 규칙
1. **지정된 대상 파일만 부분 읽기**: 전체 프로젝트 파일을 습관적으로 전수 읽지 말고 변경이 필요한 파일과 해당 라인만 읽으십시오.
2. **기존 PNG 에셋 재사용 우선**: `assets/lupa_clean.png`, `assets/mossi_clean.png`, `assets/playworld_bg.png`, `assets/cars_spritesheet_clean.png` 및 `src/assets-bundle.js`가 이미 존재하면 **그래픽 변경 요청이 명시되지 않은 한 절대 재생성하거나 `src/assets-bundle.js` 전체를 읽지 마십시오.**
3. **구현 직후 자가 문법/단위 검증**: 수정 완료 후 `node src/test-engine.js`를 직접 돌려 기본 오류를 먼저 잡은 뒤 5~10줄 이내로 요약 보고하십시오.

## 🎯 핵심 구현 책임
1. **순수 결정론적 FSM 엔진 (`src/engine.js`, `src/test-engine.js`)**:
   * DOM/`window` 비의존 순수 리듀서 `createInitialState()`, `dispatch(state, action, rng)` 유지 (UMD: Node + Browser 호환).
   * 5대 놀이 모드(`town_hub`, `art_carwash`, `math_fuel`, `math_bridge`, `art_xylophone`), 색채 혼합 조합식, 1~5 카운팅(No-Fail), 자석 스냅(`MAGNETIC_SNAP_RADIUS >= 90`), 16종 스티커 해금, 3초 홀드 Parental Gate(`>= 3000ms`) 구현.
2. **Phaser 3 씬 · 유아 터치 UX · 바이링구얼 사운드 (`src/audio.js`, `src/ui.js`, `style.css`, `index.html`)**:
   * `window.SnowmanAssetBundle`의 정식 PNG 텍스처로 `lupa`, `mossi`, `vroomy` 및 5대 놀이 씬 렌더링 (`fillRect` 캐릭터 하드코딩 금지, `<script type="module">` 금지).
   * 초대형 유아 터치 버튼(`>= 96px`), 자석 스냅 드래그, Web Audio 14종 이상 SFX + `window.speechSynthesis` 한/영 바이링구얼 TTS, 학부모 위장 헤더 & 3초 홀드 리포트 모달 구현.
3. **온디맨드 AI 에셋 파이프라인 (누락 또는 그래픽 교체 요청 시에만)**:
   * 원조 `GoodAppMyEdu`의 `lupa_clean.png`, `mossi_clean.png` 보존 및 `image-generator` + Edge-Connected BFS Flood-Fill 투명화 + `src/assets-bundle.js` Zero-CORS 패킹 수행.
