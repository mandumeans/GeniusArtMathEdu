---
name: game-team
description: "GeniusArtMathEdu (G.A.M.E.) Gemini Pro 쿼터 절약형 정예 3인 팀(@coordinator, @builder, @qa-adversary)을 가동해 5대 자동차×미술×수학 놀이 월드를 효율적으로 개발·유지보수·검증하는 오케스트레이션 스킬"
---

# GeniusArtMathEdu (`G.A.M.E.`) Lean 3-Agent Team Skill

사용자가 이 프로젝트에서 기능 개발·수정·유지보수를 요청하면 `@coordinator`는 **작업 규모에 따라 Fast-Track 또는 3단계 파이프라인**을 선택해 토큰 소모를 최소화하십시오.

## 1. 작업 규모별 라우팅 (토큰 절약 우선)
* **소규모 작업 (단일 파일 수정, 버그 픽스, 수치/문구/UI 미세 조정)**:
  * 워커를 띄우지 않고 **`@coordinator` (`gemini-4-carbon-low`)가 직접 수정** 후 `node src/test-engine.js && node tests/mqs-audit.js`로 즉시 검증합니다.
* **대규모 작업 (신규 놀이 모드/시스템 추가, 엔진+UI 동시 개편, 신규 AI 에셋 생성)**:
  * 아래 3단계 파이프라인을 가동합니다 (`HERDR_ENV=1`이면 [`.agents/skills/herdr-orchestration/SKILL.md`](../herdr-orchestration/SKILL.md)의 단일 워커 패널 재사용 규칙 준수).

## 2. 표준 3단계 파이프라인 (대규모 작업 전용)
1. **Step 1 — 스펙·계약 확정 (`@coordinator`, `gemini-4-carbon-low`)**:
   * 변경이 필요한 경우에만 `game-spec.json` 및 `src/types.js`를 최소 범위로 업데이트합니다.
2. **Step 2 — 통합 구현 (`@builder`, `gemini-4-hydrogen-medium`)**:
   * 코어 엔진(`src/engine.js`, `src/test-engine.js`)과 Phaser 3 씬·UI·바이링구얼 사운드(`src/audio.js`, `src/ui.js`, `style.css`, `index.html`)를 단일 세션에서 일괄 구현합니다.
   * **에셋 재사용 원칙**: `assets/*.png` 및 `src/assets-bundle.js`가 이미 정상이면 그래픽 변경 요청이 명시된 경우에만 `image-generator` + Flood-Fill 번들링을 실행합니다.
3. **Step 3 — 적대적 실측 검증 (`@qa-adversary`, `gemini-4-hydrogen-low`)**:
   * `node src/test-engine.js && node tests/mqs-audit.js && node tests/qa-simulation.js`를 실측 실행하고 전 항목 `PASS` 시 종료합니다. 미달 시 구체적 실패 항목만 `@builder`에 반환합니다.
