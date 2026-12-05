---
name: bilingual-baby-audio
description: "외부 MP3 파일 없이 Web Audio API로 자동차 시동/클랙슨/사이렌/실로폰/버블 사운드를 합성하고, Web Speech API로 링고키즈 스타일의 한/영 바이링구얼 칭찬 음성을 출력하는 오디오 스킬"
---

# Web Audio Baby Synthesizer & Lingokids-Style Bilingual TTS Skill

3살 아기는 시각 효과만큼이나 **"빵빵!", "부릉부릉!", "딩동댕~", "Red Car! 빨간 자동차!"** 같은 즉각적이고 경쾌한 소리에 열광합니다. 외부 오디오 파일 로딩 실패나 CORS 문제를 막기 위해 100% 순수 Web Audio API + Web Speech API로 구현합니다.

---

## 1. 필수 내장 사운드 이펙트 14종 (`src/audio.js`)
1. `playVroom()`: 저음 톱니파(Sawtooth) 주파수 슬라이드(`85Hz ➔ 240Hz ➔ 140Hz`)로 귀엽고 힘찬 자동차 부릉부릉 엔진 소리
2. `playHonk()`: 밝은 듀얼 트럼펫 화음(`F4 + A4`, 2회 짧은 `"빵! 빵!"`) 클랙슨 소리
3. `playSiren(type)`: 소방차(`"삐뽀삐뽀"` 650Hz ↔ 480Hz 교차) 및 경찰차(`"우~웅"` 주파수 스윕) 사이렌 소리
4. `playPop()`: 물감 풍선·과일 버블이 터질 때 찰진 `"퐁!"` 물방울 팝 사운드
5. `playGiggle()`: 루파 터치 시 통통 튀는 상승 아르페지오 웃음 효과음
6. `playBubbleScrub()`: 세차 스펀지로 문지를 때 보글보글 거품 소리
7. `playPaintSplash()`: 색깔 혼합 및 도색 완료 시 반짝이는 마법 차임 사운드
8. `playFuelGlug(count)`: 1~5 과일 주유 시 숫자(`1~5`)가 올라갈수록 피치가 한 음씩 높아지는(`C4 ➔ D4 ➔ E4 ➔ F4 ➔ G4`) 꿀꺽 사운드
9. `playMagneticSnap()`: 도형 다리 블록이 자석처럼 착! 붙을 때 경쾌한 우드블록/마림바 클릭음
10. `playTowerCrash()`: 부릉이와 모시가 블록 타워를 와장창 무너뜨릴 때 신나는 타악기+실로폰 글리산도 폭발음
11. `playXylophoneNote(noteIndex)`: `0(도 C4) ~ 7(높은도 C5)` 맑고 고운 마림바/실로폰 배음 합성
12. `playFanfare()`: 미션 클리어 및 스티커 획득 시 화면 가득 별 폭죽과 함께 울리는 트럼펫 팡파르
13. `playBoosterZoom()`: 주유 완료 후 부릉이가 터보 부스터로 출발할 때 슈우웅~ 제트 사운드
14. `startHappyBgm()` / `stopBgm()`: 아기가 편안하고 신나게 놀 수 있는 오르골/마림바 풍 경쾌한 루프 BGM (음소거 토글 지원)

---

## 2. 링고키즈(Lingokids) 스타일 한/영 바이링구얼 보이스 (`speakBilingual`)
* `window.speechSynthesis`를 활용하여 아기가 자연스럽게 영어 단어와 우리말을 동시에 귀로 익히도록 **짧고 리듬감 있는 한/영 응원 보이스**를 출력합니다:
  * 자동차 터치/변신: `"Red Car! 부릉부릉 빨간 자동차!"`, `"Fire Truck! 출동! 소방차!"`, `"Police Car! 삐뽀삐뽀 경찰차!"`, `"Dump Truck! 으랏차차 덤프트럭!"`
  * 색깔 혼합(Art): `"Red and Yellow make Orange! 빨강이랑 노랑이 만나 주황색!"`
  * 숫자 주유(Math): `"One! 하나!", "Two! 둘!", "Three! 셋!", "Four! 넷!", "Five! 다섯! 출발~ Let's Go!"`
  * 도형 다리(Math): `"Circle! 동그라미 바퀴!", "Triangle! 세모 표지판!", "Square! 네모 다리!", "Star! 반짝반짝 별!"`
* 연속 터치 시 음성이 밀리지 않도록 `speechSynthesis.cancel()` 후 최신 음성만 깔끔하게 재생하고, 브라우저 TTS 미지원 환경에서도 에러 없이 안전하게 폴백(Fallback)합니다.
