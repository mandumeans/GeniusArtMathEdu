---
name: phaser-game-engine
description: "Phaser 3 기반 Zero-CORS PNG 텍스처 로딩, 3세 유아용 멀티터치·드래그 앤 드롭·자석 스냅, 말랑말랑한 Squash & Stretch 트윈, 컨페티 파티클 렌더링 표준 스킬"
---

# Phaser 3 Toddler Interactive Scene & Touch UX Skill

## 1. Zero-CORS `SnowmanAssetBundle` 텍스처 등록 (`BootScene`)
`file://` 로컬 실행 시 CORS 에러를 원천 차단하기 위해, `window.SnowmanAssetBundle`에 패킹된 4종 PNG(`lupa_clean`, `mossi_clean`, `playworld_bg`, `cars_spritesheet_clean`)를 `new Image()`로 디코딩한 뒤 Phaser 3 TextureManager에 등록합니다:

```javascript
// BootScene 텍스처 로드 표준 패턴
const bundle = window.SnowmanAssetBundle;
const keys = ['lupa_clean', 'mossi_clean', 'playworld_bg'];
let loaded = 0;

keys.forEach((key) => {
  const img = new Image();
  img.onload = () => {
    scene.textures.addImage(key, img);
    loaded++;
    if (loaded === keys.length) {
      const sheetImg = new Image();
      sheetImg.onload = () => {
        scene.textures.addSpriteSheet('cars_sheet', sheetImg, {
          frameWidth: bundle.ATLAS_CONFIG.frameWidth,
          frameHeight: bundle.ATLAS_CONFIG.frameHeight
        });
        scene.scene.start('PlayWorldScene');
      };
      sheetImg.src = bundle.PNG_TEXTURES.cars_spritesheet_clean.dataUri;
    }
  };
  img.src = bundle.PNG_TEXTURES[key].dataUri;
});
```

---

## 2. 3살 유아 맞춤형 터치 & 드래그 보정 (Toddler Ergonomics)
1. **초대형 히트박스 (Giant HitArea)**:
   * 3살 아기의 손가락 터치는 정확도가 낮으므로, 모든 인터랙티브 스프라이트(부릉이, 루파, 모시, 과일 연료, 도형 블록, 물감 풍선)의 터치 영역을 시각적 크기보다 `1.3배` 넓게 설정하고 최소 `96×96px` 이상을 보장합니다.
2. **터치만 해도 도와주는 하이브리드 드래그 & 탭 (Tap-or-Drag Assist)**:
   * 도형 다리 맞추기(`math_bridge`)나 과일 주유(`math_fuel`)에서 아기가 드래그를 끝까지 완료하면 `95px` 반경에서 자석 스냅으로 착! 붙고, 만약 드래그가 아직 서툰 아기가 **과일이나 도형 블록을 그냥 '톡!' 터치(Tap)만 해도** 포물선 트윈 애니메이션으로 부릉이 주유구나 정답 다리 홈으로 쏙! 날아가 꽂히도록 구현하여 100% 성공 경험을 제공합니다.
3. **Squash & Stretch 젤리 물리감**:
   * 모든 캐릭터와 아이템은 터치 순간 `scaleX: 1.28, scaleY: 0.78`로 납작해졌다가 `Bounce.easeOut`으로 통통 튀어 오르는 젤리 트윈을 적용합니다.
