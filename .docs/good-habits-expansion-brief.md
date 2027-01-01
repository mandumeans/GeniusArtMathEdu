# Good Habits Expansion Brief (바른생활 규칙 24종 확장 & 랜덤 출제)

## 1. 목표
* `good_habits` (`buildGoodHabitsMode`) 모드의 바른생활 규칙을 기존 12개에서 **24개**로 2배 확장한다.
* 신규 12개 규칙에 필요한 오브젝트 일러스트를 **`image-generator` (Nano Banana)** 로 신규 4×4 스프라이트 시트(`assets/good_habits_extra_sheet_clean.png`, 1024×1024, 256×256 × 16프레임)로 제작하고, 외곽선 보존형 Flood-Fill 투명화 + `read_file` 직접 시각 검수 후 `src/assets-bundle.js`에 고유 네임스페이스 키(`good_habits_extra_sheet_clean`)로 패킹한다.
* **무작위 랜덤 출제 (Fisher-Yates Deck-Bag 셔플)** 를 도입해 매번 들어갈 때마다, 그리고 `다시 놀기 ▶` 를 누를 때마다 서로 다른 순서·조합의 바른생활 규칙(한 판 10문항, 24종 풀에서 중복 없이 순환 소진 후 재셔플)이 나오도록 세팅한다.

## 2. 신규 4×4 AI 스프라이트 시트 스펙 (`assets/good_habits_extra_sheet_clean.png`)
* **네임스페이스 키**: `src/assets-bundle.js` → `good_habits_extra_sheet_clean` / Phaser 텍스처 키 → `'good_habits_extra_sheet'` (기존 `new_modes_sheet`, `good_habits_sheet` 등 덮어쓰기 절대 금지)
* **해상도**: 1024×1024 (4×4 그리드, 각 셀 256×256), 투명 배경 (외곽선 보존형 테두리 Flood-Fill + 노이즈 제거)
* **화풍**: 기존 `assets/good_habits_sheet_clean.png`와 동일한 밝고 귀여운 2D 유아 교육 일러스트, 굵고 깔끔한 어두운 외곽선, 파스텔/선명한 채색, **텍스트·숫자·영문 라벨 0%**, **한 칸에 정확히 하나의 사물만**!
* **16프레임 배치 (0~15)**:
  * `0`: 유아용 카시트 & 채워진 안전벨트 (cute toddler car seat with buckled safety belt)
  * `1`: 밝은 파란색 유아용 자전거 안전 헬멧 (bright blue toddler bicycle safety helmet)
  * `2`: 펼쳐진 노란색 귀여운 우산 (cute bright yellow open umbrella)
  * `3`: 부드러운 하얀 휴지가 쏙 나온 귀여운 휴지 상자 (cute pastel tissue box with soft white tissue popping out)
  * `4`: 알록달록 장난감 정리 상자 (cute colorful wooden toy storage basket box)
  * `5`: 바닥에 흩어진 알록달록 나무 장난감 블록들 (scattered colorful wooden toy blocks)
  * `6`: 별 모양 베개와 포근한 이불이 있는 아기 침대 (cute cozy toddler bed with star pillow and blanket)
  * `7`: 웃고 있는 노란 초승달과 반짝이는 별이 있는 밤하늘 구름 배지 (cute smiling yellow crescent moon and twinkling stars on small dark blue cloud)
  * `8`: 접시 위 신선한 초록 브로콜리와 주황 당근 (fresh cute green broccoli and orange carrot on clean white plate)
  * `9`: 빨간 십자/하트 마크가 그려진 하얀 구급상자 (cute white first-aid kit box with red cross)
  * `10`: 빗방울이 떨어지는 귀여운 파란 비구름 (cute blue rain cloud with bright blue falling raindrops)
  * `11`: 맑고 시원한 파란 물이 담긴 투명 물컵 (cute clear cup filled with fresh blue water)
  * `12`: 현관 매트 위에 나란히 가지런히 놓인 아기 운동화 한 켤레 (neat pair of cute red-and-blue toddler sneakers placed side by side on clean mat)
  * `13`: 반짝이는 눈과 웃는 얼굴의 하얀·빨간 꼬마 구급차 (cute smiling white and red cartoon ambulance car with sparkling eyes)
  * `14`: 반짝이는 깨끗한 하얀 어린이 변기 (clean cute white toddler potty toilet with tiny sparkles)
  * `15`: 귀여운 빨강·노랑 어린이 밸런스 자전거 (cute red and yellow toddler bicycle)

## 3. 바른생활 규칙 24종 풀 (`QUIZZES` in `buildGoodHabitsMode`)
* **기존 12종 유지**:
  1. `traffic_green` (초록불 건너기)
  2. `traffic_red` (빨간불 멈추기 — `crosswalk_road_clean` + 달리는 자동차 유지)
  3. `trash_bin` (쓰레기는 쓰레기통에)
  4. `recycle_plastic` (페트병 → 파란 통)
  5. `recycle_paper` (종이 → 노란 통, `paper_sheet_clean` 유지)
  6. `recycle_leaf` (나뭇잎 → 갈색 통)
  7. `wash_hands` (진흙 손 → 비누 거품)
  8. `brush_teeth` (간식 후 → 칫솔)
  9. `crosswalk_safe` (길 건널 땐 → 횡단보도)
  10. `fire_emergency` (불났을 때 `house_fire_clean` → 소방차)
  11. `police_help` (길 잃었을 때 → 경찰차)
  12. `park_clean` (꽃밭 지키기 → 쓰레기통)
* **신규 12종 추가 (총 24종)**:
  13. `seatbelt_click`: 차 탈 때(`cars_sheet:0`) → **안전벨트(`extra:0`)** vs `good_habits_sheet:14`(진흙탕), `extra:6`(침대)
  14. `bike_helmet`: 자전거 탈 때(`extra:15`) → **안전 헬멧(`extra:1`)** vs `extra:2`(우산), `good_habits_sheet:5`(쓰레기통)
  15. `rainy_umbrella`: 비가 올 때(`extra:10`) → **우산(`extra:2`)** vs `extra:15`(자전거), `extra:6`(침대)
  16. `sneeze_tissue`: 에취 재채기할 때(`new_modes_sheet:5` 판다) → **휴지(`extra:3`)** vs `good_habits_sheet:14`(진흙), `extra:15`(자전거)
  17. `tidy_toys`: 장난감 놀고 난 뒤(`extra:5`) → **장난감 상자(`extra:4`)** vs `good_habits_sheet:14`(진흙탕), `good_habits_sheet:7`(도로)
  18. `bedtime_sleep`: 깜깜한 밤(`extra:7`) → **포근한 침대(`extra:6`)** vs `extra:15`(자전거), `good_habits_sheet:7`(도로)
  19. `healthy_veggies`: 쑥쑥 튼튼해지려면(`new_modes_sheet:3` 공룡) → **야채(`extra:8`)** vs `good_habits_sheet:14`(진흙), `good_habits_sheet:4`(쓰레기)
  20. `ambulance_help`: 아프거나 다쳤을 때(`extra:9`) → **구급차(`extra:13`)** vs `cars_sheet:3`(덤프트럭), `new_modes_sheet:9`(아이스크림)
  21. `drink_water`: 뛰어놀아 목이 마를 때(`new_modes_sheet:0` 사자) → **시원한 물(`extra:11`)** vs `good_habits_sheet:13`(비누), `good_habits_sheet:14`(진흙탕)
  22. `neat_shoes`: 집에 돌아왔을 때(`new_modes_sheet:7` 버섯집) → **신발 나란히(`extra:12`)** vs `good_habits_sheet:14`(진흙탕), `good_habits_sheet:5`(쓰레기통)
  23. `potty_habit`: 쉬야·응가가 마려울 때(`new_modes_sheet:2` 토끼) → **어린이 변기(`extra:14`)** vs `extra:6`(침대), `good_habits_sheet:6`(꽃밭)
  24. `wash_after_potty`: 화장실 다녀온 뒤(`extra:14`) → **비누 거품(`good_habits_sheet:13`)** vs `good_habits_sheet:14`(진흙), `extra:5`(장난감)

## 4. 랜덤 출제(Fisher-Yates Deck-Bag) 설계
* `shuffleArray(arr)`: Fisher-Yates 무작위 셔플 유틸리티 사용 (`Math.random() - 0.5` 편향 정렬 대신 진정한 균등 셔플!).
* `ROUND_LENGTH = 10`: 한 라운드(상장 수여 단위)에 10문항 출제.
* `scene.habitDeck`: 24개 문항 ID/인덱스를 섞어 보관하는 Deck-Bag.
  * 라운드 시작 시 `drawHabitSession(10)`으로 덱에서 10개를 꺼냄.
  * 덱에 남은 문항이 부족하면 남은 걸 먼저 뽑고, 방금 뽑힌 문항과 겹치지 않게 전체 24개 풀을 새로 셔플해 보충(같은 라운드 내 중복 0건, 재시작 시 직전 문항 바로 재등장 방지).
  * `buildGoodHabitsMode` 진입 시 매번 새로운 랜덤 세션(`sessionQuizzes`)을 생성하고, `다시 놀기 ▶` 클릭 시에도 새로운 랜덤 세션 생성!
  * 각 문항의 3개 선택지(`choices`)도 Fisher-Yates `shuffleArray`로 매번 무작위 배치.
* 상장 화면(`showPoliteAward`): `10가지 바른 생활 규칙을 모두 맞췄어요!` (서브 또는 뱃지에 24종 랜덤 퀴즈 안내), `다시 놀기 ▶` 버튼으로 즉시 새 랜덤 10문항 시작!

## 5. 품질 및 안전 규칙
* 도형 때우기 금지 (신규 16프레임 전부 `image-generator` AI 일러스트).
* `assets/good_habits_extra_sheet_clean.png` 생성 및 투명화 후 반드시 `read_file`로 직접 시각 검수(단일 사물·글자 없음·잘림 없음·투명화 깔끔함 확인; 결함 프레임이 있으면 재생성 또는 해당 프레임만 고쳐서 완벽히 만들 것).
* `index.html` 메뉴 카드 설명이 `12가지` 등 구버전 숫자를 하드코딩하고 있으면 자연스럽게 업데이트(`24가지 바른 생활 랜덤 퀴즈` 등).
* `node src/test-engine.js` 통과 확인 후 보고.
