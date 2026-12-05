---
name: herdr-orchestration
description: "GeniusArtMathEdu (G.A.M.E.) 6인 멀티에이전트 팀을 Herdr 터미널 멀티플렉서 패널로 분할·실행·관제하는 오케스트레이션 스킬. HERDR_ENV=1 환경에서 에이전트별 라이브 패널 생성, 프롬프트 전달, 상태 대기, 테스트 패널 실행을 표준화한다."
---

# Herdr Multi-Agent Orchestration Skill (`GeniusArtMathEdu`)

이 스킬은 `GeniusArtMathEdu` 프로젝트가 **Herdr (`HERDR_ENV=1`)** 안에서 실행될 때, `@coordinator`가 5개 전문 에이전트와 테스트 러너를 실제 Herdr 분할 패널로 띄워 사이드바에서 실시간 상태(`working` / `blocked` / `done` / `idle`)를 관제하며 협업하는 표준 절차를 정의합니다.

---

## 1. 사전 환경 검증 (필수 게이트)

Herdr 제어 명령을 실행하기 전 반드시 현재 패널이 Herdr 내부인지 확인하십시오:

```powershell
# PowerShell
$env:HERDR_ENV -eq "1"
```

* **`HERDR_ENV=1`인 경우**: 본 스킬의 Herdr 멀티패널 오케스트레이션을 사용합니다.
* **`HERDR_ENV`가 없는 경우**: Herdr CLI 제어 명령을 호출하지 말고, 기본 Antigravity 서브에이전트 방식(`invoke_subagent`)으로 폴백합니다.

---

## 2. 에이전트별 Herdr 패널 네이밍 & 모델 매핑

Herdr live agent 이름은 `[a-z][a-z0-9_-]{0,31}` 규칙을 따르며 세션 내 유일해야 합니다.

| Phase | 역할 에이전트 | Herdr Agent 이름 | 실행 Kind | 권장 모델 인자 (`--` 뒤 전달, 안 A) |
| :--- | :--- | :--- | :--- | :--- |
| 총괄 | `@coordinator` | *(현재 메인 패널)* | `agy` | `--model gemini-4-carbon-high --dangerously-skip-permissions` |
| Phase 1 | `@game-designer` | `game-designer` | `agy` | `--model gemini-4-carbon-high --dangerously-skip-permissions` |
| Phase 2 | `@pixel-artist` | `pixel-artist` | `agy` | `--model gemini-4-hydrogen-medium --dangerously-skip-permissions` |
| Phase 3A | `@game-engine-dev` | `game-engine-dev` | `agy` | `--model gemini-4-hydrogen-low --dangerously-skip-permissions` |
| Phase 3B | `@ui-ux-dev` | `ui-ux-dev` | `agy` | `--model gemini-4-hydrogen-high --dangerously-skip-permissions` |
| Phase 4 | `@qa-adversary` | `qa-adversary` | `agy` | `--model gemini-4-carbon-high --dangerously-skip-permissions` |

---

## 3. 표준 Herdr 멀티패널 실행 절차

### Step A: 형제 패널 분할 (포커스 유지 & 작업 폴더 보존)

레이아웃이 지나치게 좁아지지 않도록 먼저 현재 패널 크기를 확인한 뒤 분할합니다:

```powershell
herdr pane layout --pane "$env:HERDR_PANE_ID"
herdr pane split --current --direction right --cwd "$PWD" --no-focus
```

* 응답 JSON의 `.result.pane.pane_id`를 읽어 다음 단계에 사용합니다. (사이드바 순서로 ID를 추측하지 마십시오.)
* Phase 3처럼 2개 에이전트(`game-engine-dev`, `ui-ux-dev`)를 병렬 실행할 때는 첫 패널을 오른쪽(`right`)으로 분할하고, 두 번째 패널은 첫 패널 기준 아래(`down`)로 분할하여 깔끔한 2열 레이아웃을 유지합니다.

### Step B: 에이전트 기동 (`agent start`)

분할된 빈 셸 패널에 `agy` 에이전트를 기동합니다:

```powershell
herdr agent start game-designer --kind agy --pane <pane-id> -- --model gemini-4-carbon-high --dangerously-skip-permissions
```

* `agent start`가 `agent_not_ready`를 반환하면 `herdr agent read <name>`으로 승인/초기화 화면을 확인한 뒤 `idle` 상태가 될 때까지 기다립니다.

### Step C: 작업 지시 및 완료 대기 (`agent prompt --wait`)

각 에이전트에게 담당 정의서(`.agents/agents/<role>.md`)와 관련 스킬을 명시해 작업을 지시합니다:

```powershell
herdr agent prompt game-designer ".agents/agents/game-designer.md 지침에 따라 game-spec.json과 src/types.js를 설계하고 완료 후 변경 파일 목록을 요약 보고하라." --wait --timeout 180000
```

### Step D: 결과 판독 및 파일 교차 검증 (`agent read`)

> [!IMPORTANT]
> `agy`는 백그라운드 작업이나 서브에이전트가 돌 때도 일시적으로 `idle`로 표시될 수 있습니다. 따라서 `--wait`가 반환된 뒤 반드시 **패널 출력 확인 + 실제 산출물 파일 존재 여부**를 함께 검증하십시오.

```powershell
herdr agent get game-designer
herdr agent read game-designer --source recent-unwrapped --lines 120
```

* 상태가 `blocked`이면 패널 출력을 읽어 사용자 확인이 필요한 질문/승인 사항을 보고하고 임의로 승인하지 마십시오.

### Step E: QA 검증 전용 셸 패널 실행 (`pane run`)

Phase 4에서는 별도 일반 셸 패널(에이전트 없는 패널)에서 MQS 감사와 1,000회 유아 터치 시뮬레이션을 실시간 로그로 실행할 수 있습니다:

```powershell
herdr pane run <test-pane-id> "node src/test-engine.js && node tests/mqs-audit.js && node tests/qa-simulation.js"
herdr pane wait-output <test-pane-id> --match "PASS" --timeout 120000
herdr pane read <test-pane-id> --source recent-unwrapped --lines 120
```

---

## 4. 안전 수칙

1. 사용자가 명시적으로 요청하지 않은 기존 워크스페이스·탭·패널을 임의로 닫지 마십시오.
2. 활성 세션 내부에서 `herdr server stop`을 실행하지 마십시오.
3. 백그라운드 패널 생성 시 항상 `--no-focus`를 붙여 사용자의 현재 포커스를 빼앗지 마십시오.
4. `agent prompt`가 `timeout` 또는 `agent_prompt_stalled`를 반환하면 바로 재전송하지 말고 먼저 `herdr agent get` / `herdr agent read`로 진행 상태를 확인하십시오.
