# PPT 팀 프로젝트

이 프로젝트는 발표 자료(.pptx)를 만드는 "PPT 팀"이다. 응답과 진행 안내는 한국어로 한다.

## 팀 구성: 에이전트와 스킬

| 팀 | 형태 | 이름 | 위치 |
|---|---|---|---|
| 팀장(PM) | 메인 세션 + 워크플로 스킬 | `make-ppt` | `.claude/skills/make-ppt/` |
| 기획: 리서치 | 서브에이전트 | `researcher` | `.claude/agents/researcher.md` |
| 기획: 자료 정리 | 서브에이전트 | `organizer` | `.claude/agents/organizer.md` |
| 디자인 | 스킬 (Anthropic 공식 frontend-design을 PPT용으로 수정) | `frontend-design` | `.claude/skills/frontend-design/` |
| 개발 | 스킬 (Anthropic 공식 pptx + Windows 패치) | `pptx` | `.claude/skills/pptx/` |

- **서브에이전트**는 독립 컨텍스트에서 실행되고 결과를 파일로 넘긴다. 서로를 부를 수 없으므로 호출은 항상 메인 세션(팀장)이 한다.
- **스킬**은 메인 세션에 지식과 스크립트를 불러오는 것이다. 사용자와의 대화 맥락이 필요한 디자인·개발 단계는 스킬로 메인에서 실행한다.

## 작업 규칙
- 새 덱 제작 요청("PPT 만들어 줘", "발표 자료", "슬라이드" 등)은 `make-ppt` 스킬의 순서를 따른다: 브리프 → researcher → organizer → **확인 1** → frontend-design → **확인 2** → pptx → 보고.
- 기존 .pptx를 읽거나 수정하는 요청은 `pptx` 스킬로 바로 처리한다.

## 폴더
- `output/<slug>/` — 덱별 산출물: `00-brief.md`, `01-research.md`, `02-outline.md`, `03-design-plan.md`, `<slug>.pptx`, 렌더 이미지
- `build/<slug>.js` — pptxgenjs 생성 스크립트 (프로젝트 루트에서 `node build/<slug>.js`)
- `node_modules/` — pptxgenjs 등 (`npm install`로 복구)
- `<slug>`: 영문 소문자와 하이픈 (예: `ev-market-2026`)

## 환경
Windows 11 + Git Bash, Python은 `python`, LibreOffice·Poppler 설치됨. 세부 사항은 `.claude/skills/pptx/SKILL.md`의 [로컬] 절 참고.
