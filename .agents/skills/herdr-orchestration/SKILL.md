---
name: herdr-orchestration
description: "GeniusArtMathEdu (G.A.M.E.) Gemini Pro 쿼터 절약형 3인 팀을 Herdr 터미널 멀티플렉서에서 최소 패널(최대 워커 1패널 재사용)로 실행·관제하는 경량 오케스트레이션 스킬."
---

# Herdr Lean Multi-Agent Orchestration Skill (`GeniusArtMathEdu`)

이 스킬은 `HERDR_ENV=1` 환경에서 `@coordinator`가 **Gemini Pro 토큰 소모를 최소화하면서** `@builder`와 `@qa-adversary`를 Herdr 분할 패널로 운용하는 표준 절차를 정의합니다.

---

## 1. 사전 환경 검증 & 최소 스폰 게이트
```powershell
$env:HERDR_ENV -eq "1"
```
* **`HERDR_ENV`가 없으면**: Herdr CLI를 호출하지 말고 일반 서브에이전트 방식으로 폴백합니다.
* **소규모 작업 Fast-Track**: 1~2개 파일 단순 수정은 워커 패널을 아예 띄우지 말고 현재 `@coordinator` 패널에서 직접 수정 후 테스트를 실행하십시오.

---

## 2. 정예 3인 Herdr 패널 & Gemini Pro 모델 매핑

| 단계 | 역할 에이전트 | Herdr Agent 이름 | 실행 Kind | 권장 모델 인자 (Gemini Pro 절약형) |
| :--- | :--- | :--- | :--- | :--- |
| 총괄·기획 | `@coordinator` | *(현재 메인 패널)* | `agy` | `--model gemini-4-carbon-low --dangerously-skip-permissions` |
| 구현·에셋 | `@builder` | `builder` | `agy` | `--model gemini-4-hydrogen-medium --dangerously-skip-permissions` |
| 적대적 QA | `@qa-adversary` | `qa` | `agy` | `--model gemini-4-hydrogen-low --dangerously-skip-permissions` |

---

## 3. 경량 Herdr 실행 절차 (단일 워커 재사용 원칙)

### Step A: 기존 에이전트 확인 및 재사용 (새 세션 중복 생성 금지)
먼저 `herdr agent list`로 `builder` 또는 `qa`가 이미 떠 있는지 확인합니다. 이미 존재하면 새로 `pane split` / `agent start` 하지 말고 바로 `herdr agent prompt`로 작업을 전달하십시오.

### Step B: 없을 때만 패널 1개 분할 + 에이전트 기동
```powershell
herdr pane split --current --direction right --cwd "$PWD" --no-focus
# 반환 JSON의 .result.pane.pane_id 사용
herdr agent start builder --kind agy --pane <pane-id> -- --model gemini-4-hydrogen-medium --dangerously-skip-permissions
```
*(QA가 필요할 때도 동일한 패턴으로 `qa`를 `gemini-4-hydrogen-low`로 기동하거나, 테스트 스크립트만 돌릴 때는 에이전트 없이 일반 셸 패널 `herdr pane run`을 활용하면 토큰 0으로 검증 가능!)*

### Step C: 압축 프롬프트 전달 & 완료 대기
```powershell
herdr agent prompt builder ".agents/agents/builder.md 규칙 준수. 변경 파일만 부분 읽기 후 <작업 요약> 구현 및 node src/test-engine.js 통과 확인. 결과는 10줄 이내 요약." --wait --timeout 240000
```

### Step D: 결과 판독
```powershell
herdr agent get builder
herdr agent read builder --source recent-unwrapped --lines 80
```

### Step E: 제로-토큰(Zero-Token) 셸 검증 옵션
단순 회귀 검증만 필요할 때는 `@qa-adversary` 에이전트 대신 일반 셸에서 직접 실행해 토큰을 아끼십시오:
```powershell
node src/test-engine.js && node tests/mqs-audit.js && node tests/qa-simulation.js
```

---

## 4. 안전 수칙
1. 사용자가 요청하지 않은 기존 워크스페이스·탭·패널을 닫지 마십시오.
2. 활성 세션 내부에서 `herdr server stop`을 실행하지 마십시오.
3. 백그라운드 패널 생성 시 항상 `--no-focus`를 사용하십시오.
4. `agent prompt`가 `timeout` 또는 `blocked`를 반환하면 재전송 전 `herdr agent read`로 상태를 확인하십시오.
