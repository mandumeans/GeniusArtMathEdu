# GEMINI.md — GeniusArtMathEdu (G.A.M.E.) 프로젝트 개발 및 품질 지침

## 📌 프로젝트 정체성 및 벤치마크
* **프로젝트명**: **GeniusArtMathEdu (`G.A.M.E.`)** — *"겉은 영재 미술·수학 인지 발달 교육 앱, 속은 3살 아기가 자동차와 함께 까르르 웃는 인터랙티브 놀이 게임"*
* **타깃 유저**: 만 2~3세(3살) 유아 (자동차를 특히 좋아하는 시기) + 안심하고 보여주는 부모님
* **상용 벤치마크 기준**: **Lingokids (링고키즈 Playlearning™)** + **Sago Mini Road Trip** + 원조 **`GoodAppMyEdu` 유니버스 계승·진화**
* **핵심 캐릭터 트리오 (원조 계승 + 신규 자동차 캐릭터 합류)**:
  1. **🦎 핑크 젤리 우파루파 `루파 (Lupa)`**: 원조 `C:\Users\burni\Documents\Dev\GIT\GoodAppMyEdu\assets\lupa_clean.png` 계승 — 미술(Art)·물감 버블·색채 마법 담당
  2. **🐕‍🦺 민트 털복숭이 강아지 `모시 (Mossi)`**: 원조 `C:\Users\burni\Documents\Dev\GIT\GoodAppMyEdu\assets\mossi_clean.png` 계승 — 음악(Music)·블록 크래시·신나는 응원 담당
  3. **🚗 꼬마 변신 자동차 `부릉이 (Vroomy)` & 중장비 친구들 (신규 AI 생성)**: `@pixel-artist`가 `image-generator`(Nano Banana)로 새롭게 제작하는 반짝이는 눈을 가진 귀여운 빨간 스포츠카/소방차/덤프트럭/경찰차 캐릭터 — 수학(Math)·드라이빙·모양 도로 조립 담당
* **핵심 기술 스택**: HTML5, Phaser 3 (2D Engine), Nano Banana AI PNG Sprite Atlas + `GoodAppMyEdu` 레거시 PNG 통합 번들(`src/assets-bundle.js`), Web Audio API 유아용 폴리포닉 신시사이저 + Web Speech API 한/영 바이링구얼 TTS(`"Red Car! 빨간 자동차 부릉부릉!"`), Pure FSM Engine(`src/engine.js`)
* **에이전트 실행 런타임**: **Herdr (`herdr`)** + Windows Terminal (`run-harness.cmd`로 워크스페이스 진입 및 `HERDR_ENV=1` 내부 `agy` 기동, 상세 오케스트레이션은 [`.agents/skills/herdr-orchestration/SKILL.md`](.agents/skills/herdr-orchestration/SKILL.md) 참조)

---

## 🛡️ 불변의 5대 최저 품질 기준 (Minimum Quality Standards, MQS)

1. **[MQS-1] 로컬 즉시 실행 무결성 (Zero-CORS & Zero-Error)**
   * `index.html`을 로컬 탐색기에서 더블클릭(`file://`)으로 실행했을 때 단 하나의 CORS 차단(`<script type="module" src=...>` 금지)이나 콘솔 런타임 에러도 발생해서는 안 됩니다.
2. **[MQS-2] 원조 캐릭터(`Lupa`, `Mossi`) + 신규 AI 자동차 캐릭터(`Vroomy`) 정식 PNG 번들링 필수 (`fillRect` 하드코딩 금지)**
   * 코드 안에서 `ctx.fillRect()` 사각형 몇 개나 이모티콘만으로 캐릭터·자동차를 대충 때우는 행위를 절대 금지합니다.
   * 반드시 원조 `GoodAppMyEdu`의 `lupa_clean.png`, `mossi_clean.png`를 복사·통합하고, `@pixel-artist`가 `image-generator`로 생성·투명화(외곽선 보존형 Flood-Fill)한 **신규 자동차 캐릭터 시트(`assets/cars_spritesheet_clean.png`) 및 놀이맵 배경(`assets/playworld_bg.png`)**을 `src/assets-bundle.js`(`window.SnowmanAssetBundle`)로 묶어 Phaser 3 텍스처로 렌더링해야 합니다.
3. **[MQS-3] 링고키즈 감성 × 독창적 'Art & Math 카 타운(Car Town)' 5대 놀이 모드 필수 구현**
   * 단순 링고키즈 복제를 넘어, 아기가 가장 좋아하는 **'자동차(Car)'를 매개로 미술(Art)과 수학(Math)을 연결**하는 독창적 5대 모드가 유기적으로 작동해야 합니다:
     1. **🚗 [Hub & Drive: 루파·모시·부릉이의 부릉부릉 타운 (Vroomy's Playlearning Town)]**: 터치하는 곳으로 부릉이가 달려가며 경적(`빵빵!`), 헤드라이트 반짝임, 점프 트릭을 선보이고 루파·모시가 탑승/교대하는 인터랙티브 메인 놀이터.
     2. **🎨 [Art 1: 부릉이 무지개 버블 세차 & 색깔 도색 공방 (Rainbow Car Wash & Paint Mix)]**: 진흙 묻은 자동차에게 거품 스펀지 문지르기 ➔ 물감 풍선(빨강·노랑·파랑)을 터뜨리고 두 색을 섞어(`빨강+노랑=주황 스포츠카!`) 부릉이를 알록달록 도색하고 스티커 데칼 붙이기.
     3. **🔢 [Math 1: 1·2·3·4·5 주유소 & 과일 화물 싣기 (1-2-3 Fuel & Fruit Cargo Truck)]**: 부릉이 트럭에 숫자(1~5)만큼 에너지 과일/연료 방울을 드래그해 싣고 *"One! 하나! Two! 둘! 출발~ 부릉!"* 카운팅과 수량 감각 익히기.
     4. **🔺 [Math 2: 모양 블록 다리 놓기 & 모시의 와장창 타워 크래시 (Shape Bridge & Monster Smash)]**: 끊어진 도로의 빈칸(●동그라미 바퀴, ▲세모 표지판, ■네모 다리, ★별 부스터) 근처로 블록을 드래그하면 **자석 스냅(Magnetic Snap)**으로 착! 조립되어 부릉이가 다리를 건너고, 쌓아올린 블록 타워를 돌진해 시원하게 무너뜨리기.
     5. **🎵 [Art 2: 빵빵 경적 실로폰 & 영어·한글 노래방 퍼레이드 (Honk-Xylophone & Bilingual Parade)]**: 8음계(도~도) 무지개 도로 건반 위를 자동차가 달리며 실로폰 소리·동물 소리·자동차 경적 리듬을 연주하고, 링고키즈 스타일의 한/영 단어(`"Fire Truck! 소방차!"`, `"Circle! 동그라미!"`)가 챈트처럼 터지는 음악 모드.
4. **[MQS-4] 3세 유아 맞춤 UX (No-Fail · Giant Hitbox · Parental Camouflage & Gate)**
   * **실패/오답 제로(Zero-Failure)**: 3살 아기가 어디를 터치하거나 잘못 드래그해도 감점이나 경고음 없이 귀여운 바운스 리액션과 자석 보정(반경 90px 이상 자동 흡착)으로 100% 성취감을 줍니다.
   * **학부모 위장 헤더 & 부모님 전용 잠금(Parental Gate)**: 상단에는 `GeniusArtMathEdu : G.A.M.E. Cognitive STEAM Curriculum (Age 3 · Level A+)` 배너가 표시되며, `[🎓 학부모 영재 발달 리포트]` 버튼은 **3초 길게 누르기(3-Second Hold Gate)**를 통과해야만 열려 아기의 오터치 이탈을 막고 부모님에게는 영역별(Art/Math/Motor/Bilingual) 발달 레이더/막대 리포트를 보여줍니다.
5. **[MQS-5] 적대적 QA 실측 검증 통과 (`@qa-adversary`)**
   * 단위 테스트(`src/test-engine.js`), 3살 유아 터치 패턴(무작위 광클·멀티터치·드래그 취소 등)을 모사한 1,000회 시뮬레이션(`tests/qa-simulation.js`), 5대 MQS 감사(`tests/mqs-audit.js`)가 모두 100% 통과되기 전에는 작업 완료를 선언할 수 없습니다.
