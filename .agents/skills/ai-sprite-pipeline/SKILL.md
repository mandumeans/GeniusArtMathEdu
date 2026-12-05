---
name: ai-sprite-pipeline
description: "원조 GoodAppMyEdu 캐릭터(lupa_clean.png, mossi_clean.png) 이식과 Nano Banana(image-generator) 신규 자동차 캐릭터(부릉이 & 특수차 4x4 시트) 생성, 외곽선 보존형 Flood-Fill 투명화, Zero-CORS PNG 통합 번들링을 수행하는 그래픽 파이프라인 스킬"
---

# Legacy Character Migration + Nano Banana AI Vehicle Sprite Pipeline Skill

> **[절대 원칙: 코드 내 도형 하드코딩 금지 & 원조+신규 PNG 완벽 통합]**  
> 자바스크립트 코드 안에서 `ctx.fillRect()` 사각형이나 단순 이모지만으로 캐릭터·자동차를 때우는 행위를 절대 금지합니다. 원조 `GoodAppMyEdu`의 두 주인공(`루파`, `모시`)과 신규 AI 자동차 캐릭터(`부릉이`와 자동차 친구들)를 모두 정식 투명 `.png`로 준비하여 `src/assets-bundle.js`에 통합 번들링합니다.

---

## Step 1: 원조 `GoodAppMyEdu` 캐릭터 PNG 이식 (`Lupa` & `Mossi`)

타겟 프로젝트의 `assets/` 폴더를 생성하고, 원조 프로젝트(`C:\Users\burni\Documents\Dev\GIT\GoodAppMyEdu\assets`)에서 검증된 투명 PNG 2종을 복사합니다:
```powershell
New-Item -ItemType Directory -Force -Path "assets" | Out-Null
Copy-Item "C:\Users\burni\Documents\Dev\GIT\GoodAppMyEdu\assets\lupa_clean.png" "assets\lupa_clean.png" -Force
Copy-Item "C:\Users\burni\Documents\Dev\GIT\GoodAppMyEdu\assets\mossi_clean.png" "assets\mossi_clean.png" -Force
```

---

## Step 2: `image-generator` (Nano Banana)로 신규 자동차 캐릭터 & 타운 배경 생성

1. **부릉부릉 카 타운 놀이 배경 (`assets/playworld_bg.png`, 960×540)**:
   * 프롬프트 지침: `"Bright, colorful 2D toddler educational game background in Lingokids and Sago Mini style (16:9). Sunny pastel blue sky with a smiling yellow sun, vibrant 5-color rainbow arch, soft green hills, and a smooth loop toy road track in the center with a cute colorful car wash arch on the left and a cheerful fruit gas station stand on the right. Clean, uncluttered central play area for toddler touch interaction."`
2. **4×4 그리드 신규 자동차 캐릭터 & 놀이 파츠 스프라이트 시트 (`cars_spritesheet_raw.png`)**:
   * 프롬프트 지침: `"Clean 4x4 grid 2D cute toddler cartoon vehicle and toy sprite sheet on pure solid white background (#FFFFFF), bold dark outlines, Lingokids / Pixar Cars chibi style, well-spaced inside each cell with no text labels: Row 1: 1) Cute red sports car character 'Vroomy' with big sparkling eyes on windshield and happy smile, 2) Cute red fire truck character with eyes and little ladder, 3) Cute blue police car character with eyes and star badge, 4) Cute yellow dump truck character with eyes. Row 2: 5) Rainbow painted race car character with eyes, 6) Pink soapy sponge with iridescent bubbles, 7) Colorful paint palette with roller brush, 8) Golden star trophy with wings. Row 3: 9) Cute smiling gas fuel pump, 10) Glossy red apple with cute face, 11) Bright yellow banana, 12) Sweet pink strawberry. Row 4: 13) Round rainbow tire wheel block (Circle), 14) Triangular road sign block (Triangle), 15) Square brick bridge block (Square), 16) Glowing star turbo booster gift box (Star)."`

---

## Step 3: 외곽선 보존형 Flood-Fill 투명화 & 캡션 제거 알고리즘

단순 색상 치환을 하면 자동차 눈동자(윈드실드 눈), 헤드라이트, 경찰차 흰색 문짝까지 투명해집니다. 반드시 아래의 **셀 테두리 BFS Flood-Fill + 2D Connected-Component(350px 미만 글자 섬 제거)** 알고리즘으로 `assets/cars_spritesheet_clean.png` (384×384, 96×96 16프레임)를 생성하십시오:

```powershell
# PowerShell .NET System.Drawing 기반 투명화 & 슬라이싱 표준 레퍼런스
Add-Type -AssemblyName System.Drawing
# 1) 각 셀(workW=120, workH=120)의 4변 테두리 픽셀에서 시작하는 BFS Queue로 R>=220, G>=220, B>=220인 외부 배경만 Alpha=0 처리
# 2) 8방향 Connected-Component 탐색으로 픽셀 수 < 350개인 작은 섬(노이즈나 캡션 조각)을 모두 Alpha=0으로 제거
# 3) 남은 본체 스프라이트의 바운딩 박스를 구해 96x96 투명 캔버스 정중앙에 배치하여 assets/cars_spritesheet_clean.png(384x384) 저장
```

---

## Step 4: Zero-CORS 4종 PNG 통합 아틀라스 번들링 (`src/assets-bundle.js`)

로컬에서 `index.html`을 더블클릭(`file://`)할 때 외부 이미지 CORS 에러가 발생하지 않도록, **`lupa_clean.png`, `mossi_clean.png`, `playworld_bg.png`, `cars_spritesheet_clean.png`** 4개 정식 PNG 바이너리를 Base64 Data-URI(`data:image/png;base64,...`)로 변환하여 `window.SnowmanAssetBundle`에 패킹합니다:

```javascript
// src/assets-bundle.js 구조 표준
(function(root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SnowmanAssetBundle = factory();
})(typeof self !== 'undefined' ? self : this, function() {
  return {
    ATLAS_CONFIG: { frameWidth: 96, frameHeight: 96, columns: 4, rows: 4 },
    FRAME_NAMES: [
      'car_vroomy_red', 'car_fire_truck', 'car_police', 'car_dump_truck',
      'car_rainbow', 'tool_sponge', 'tool_palette', 'item_trophy',
      'item_fuel_pump', 'fruit_apple', 'fruit_banana', 'fruit_strawberry',
      'shape_circle_wheel', 'shape_triangle_sign', 'shape_square_bridge', 'shape_star_booster'
    ],
    PNG_TEXTURES: {
      lupa_clean: { width: 256, height: 256, dataUri: "data:image/png;base64,..." },
      mossi_clean: { width: 256, height: 256, dataUri: "data:image/png;base64,..." },
      playworld_bg: { width: 960, height: 540, dataUri: "data:image/png;base64,..." },
      cars_spritesheet_clean: { width: 384, height: 384, dataUri: "data:image/png;base64,..." }
    }
  };
});
```
