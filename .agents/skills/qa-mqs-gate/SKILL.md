---
name: qa-mqs-gate
description: "GeniusArtMathEdu 5대 최저 품질 기준(MQS) 바이너리·코드 전수 감사(tests/mqs-audit.js) 및 3세 유아 터치 아키타입 1,000회 시뮬레이션(tests/qa-simulation.js) 검증 스킬"
---

# Adversarial QA & 5-MQS Gatekeeper Skill (`GeniusArtMathEdu`)

`@qa-adversary`는 모든 구현이 끝난 후 아래 두 스크립트를 작성하고 실제 `node` 명령어로 실행하여 **단 하나의 실패도 없이 100% `PASS`**할 때만 최종 승인합니다.

---

## 1. 5대 MQS 전수 감사 (`tests/mqs-audit.js`)
1. **[MQS-1] Zero-CORS 로컬 실행 무결성**:
   * `index.html`에 `<script type="module">`이 없고, `src/assets-bundle.js`, `src/types.js`, `src/engine.js`, `src/audio.js`, `src/ui.js`가 순서대로 로드되는지 확인합니다.
2. **[MQS-2] 원조 캐릭터(`Lupa`, `Mossi`) + 신규 자동차(`Vroomy`) 4종 정식 PNG 바이너리 검증**:
   * `assets/lupa_clean.png`, `assets/mossi_clean.png`, `assets/playworld_bg.png`, `assets/cars_spritesheet_clean.png` 파일이 모두 디스크에 존재하고 PNG 시그니처(`89 50 4E 47 0D 0A 1A 0A`)를 가졌는지 확인합니다.
   * `src/assets-bundle.js`의 `window.SnowmanAssetBundle.PNG_TEXTURES` 안에 위 4종 PNG의 `data:image/png;base64,...` 데이터가 모두 누락 없이 패킹되어 있는지 검증합니다.
3. **[MQS-3] 5대 자동차×미술×수학 놀이 월드 기능 완비**:
   * `town_hub`, `art_carwash`, `math_fuel`, `math_bridge`, `art_xylophone` 5개 모드 전환과 자동차 5종 변신, 색채 혼합(`orange`, `green`, `purple`, `rainbow`), 1~5 카운팅, 도형 다리 스냅 및 타워 크래시가 모두 정상 동작하는지 검증합니다.
4. **[MQS-4] 3세 유아 안전 UX & 한/영 바이링구얼 오디오**:
   * `MAGNETIC_SNAP_RADIUS >= 85` 자석 보정, 3,000ms 홀드 미만 시 Parental Gate 차단(`holdDurationMs: 1500` ➔ `parentalReportOpen === false`, `holdDurationMs: 3200` ➔ `parentalReportOpen === true`), `src/audio.js` 내 필수 효과음 및 `speakBilingual` 함수 존재 여부를 검사합니다.
5. **[MQS-5] 테스트 및 시뮬레이션 통과 여부**:
   * `src/test-engine.js`와 `tests/qa-simulation.js`의 실행 결과를 종합 판정합니다.

---

## 2. 3세 유아 터치 아키타입 1,000회 시뮬레이션 (`tests/qa-simulation.js`)
* 결정론적 시드 RNG를 주입하여 1,000명의 3살 아기 플레이 에피소드(각 300회 터치 액션 = 총 300,000 스텝)를 시뮬레이션합니다:
  * **Archetype A (`CarLoverToddler`, 350회)**: 부릉이 드라이빙, 5종 자동차 변신, 세차·도색, 주유소, 다리 건너기 & 타워 크래시 반복
  * **Archetype B (`ChaoticMasherToddler`, 350회)**: 무작위 좌표 광클, 도형 오차 드롭, 실로폰 난타, 부모님 리포트 버튼 짧은 오터치(100~2,500ms) 반복
  * **Archetype C (`AllRoundPlaylearner`, 300회)**: 루파·모시·부릉이 상호작용 및 5대 모드 균형 탐색, 선물 상자 스티커 16종 수집
* **통과 기준**:
  * 300,000 스텝 동안 런타임 에러, `NaN`, 음수 별, 상태 오염 **0건**
  * `ChaoticMasherToddler`의 2,500ms 이하 오터치에서 부모님 리포트가 열린 횟수 **0건 (100% 방어)**
  * 전 에피소드 평균 획득 별(`stars`) 및 영재 발달 점수(`artColorScore`, `mathCountScore`, `shapeLogicScore`, `bilingualWords`)의 정상 누적 확인
