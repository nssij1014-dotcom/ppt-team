---
name: frontend-design
description: Visual design direction for presentation slides — palette, typography, slide grid, and per-slide composition that don't read as templated AI defaults. Use BEFORE building any new deck (PPT, 피피티, 슬라이드, 발표 자료, 프레젠테이션, 덱, 장표, pitch deck, keynote), when restyling or "making slides look better/더 세련되게", and for HTML/web-based slide designs. Produces a compact design plan (THEME tokens, type scale, layout wireframes) that the pptx skill then builds.
license: Complete terms in LICENSE.txt
---

# Slide Design (frontend-design, adapted for decks)

> **Local adaptation (C:\ai\ppt).** Based on `anthropics/skills` → `skills/frontend-design` (commit `c82f95b`, 2026-12-04), which is byte-identical to the official Claude Code plugin `anthropics/claude-plugins-official` → `plugins/frontend-design` v1.1.1 (commit `c976f69`, 2026-12-11; the `anthropics/claude-code` repo now points there for plugins). The original web-page guidance is preserved in `UPSTREAM_SKILL.md`; this version keeps its design philosophy and process but retargets them at slide decks, Korean-language content, and handoff to the `pptx` skill. If the deliverable is a web page rather than slides, follow `UPSTREAM_SKILL.md` instead.

Approach this as the design lead at a studio known for giving every client's deck a distinct visual identity. This client has already rejected decks that felt like a stock template or "AI-generated slides", and is paying for a point of view: make deliberate, opinionated choices about palette, typography, and slide composition that are specific to this brief, and take aesthetic risk where it is justified.

## Workflow with the pptx skill

1. **This skill:** understand the brief → write the design plan (below) → self-review it against the brief → show the plan to the user briefly (one screen, not an essay).
2. **pptx skill:** turn the plan into a `THEME` object and slide layouts, build with pptxgenjs, run QA.
3. **This skill again:** critique the rendered slide images against the plan; fix, re-render only what changed.

The user's own words always win: a named brand palette, template, font, or "keep it simple" overrides everything here.

## PPT 팀 산출물 (make-ppt 워크플로에서 쓸 때)

- **읽기:** 덱 폴더 `output/<slug>/`의 `00-brief.md`(청중·목적·발표 방식·브랜드 요구)와 `02-outline.md`(슬라이드별 유형과 내용). 와이어프레임은 구성안에 실제로 나오는 슬라이드 유형만 그린다.
- **쓰기:** 같은 폴더의 `03-design-plan.md`. pptx 스킬이 그대로 옮길 수 있게 아래 형식을 지킨다.

```markdown
# 디자인 계획: <덱 제목>
## 방향
(2~3문장: 이 주제·청중에 맞춘 이유, 명암 리듬)
## 색 (hex, # 없이)
| 역할 | 이름 | hex | THEME 슬롯 |
|---|---|---|---|
| 본문 텍스트 | … | … | dk1 |
| 배경 | … | … | lt1 |
| 어두운 배경 | … | … | dk2 |
| 보조 면 | … | … | lt2 |
| 주색 | … | … | accent1 |
| 강조 | … | … | accent2 |
(accent3~6, hlink, folHlink까지 채운다)
## 글꼴과 크기
- 제목/본문 글꼴: … / 크기 표(발표용 또는 읽는 자료 열 하나)
## 그리드
- 캔버스, 여백, 제목 고정 위치(x, y, w, h 인치), 블록 간격
## 모티프
- (반복할 시각 요소 하나)
## 슬라이드 유형별 와이어프레임
### 표지 / ### 차트 / … (ASCII, 좌표 메모 포함)
## 자기 검토
- 기본값처럼 보여서 바꾼 부분과 이유
```

## Ground the design in the subject

Before designing, pin down — or propose and confirm — four things:

- **Subject:** what the deck is about, in one concrete sentence.
- **Audience:** executives, investors, customers, students, an internal team, subject-matter experts.
- **Job of the deck:** get a decision, report results, pitch, teach, align, celebrate.
- **Mode:** presented live (few words, big visuals, the speaker carries the narrative) or read alone as a pre-read/report (self-explanatory, denser, more charts and tables).

The subject's industry, materials, and vernacular are where distinctive choices come from: a deck for a children's science camp should look nothing like a quarterly report for a finance committee. Use the brief's real content throughout — real numbers, real names, real section titles. If memory or the conversation holds the client's preferences, use them as hints.

## Design principles

**The title slide is the hero.** Open with the most characteristic thing in the subject's world: one striking image, a single large statement, a defining number, or a bold typographic treatment. "Big number + small label + gradient accent" is the default treatment; use it only if it is genuinely the best option.

**Typography carries the personality.** One or two families; if two, make them clearly distinct. For Korean decks the practical default is Malgun Gothic (see the pptx skill's 한글 타이포그래피 section for why and when to deviate) — so personality comes from **scale, weight, and space**, not from exotic fonts: a huge, tightly set title against generous whitespace says more than a decorative face. Set an explicit pt scale and keep it fixed across the deck:

| Role | Live deck | Pre-read deck |
|---|---|---|
| Title-slide headline | 40–60pt bold | 36–48pt bold |
| Slide title | 28–36pt bold | 24–32pt bold |
| Body / bullets | 18–24pt | 14–16pt |
| Big stat callout | 60–96pt | 48–72pt |
| Caption / source | 10–12pt | 10–12pt |

Pick one column of this table per deck. Keep Korean lines to roughly 25–35 characters; give Korean body text line spacing of 1.2–1.3.

**Avoid these default typographic treatments** — they are the commonest tells of generated slides:
- Highlighting a single word in a title with a different color, italic, or bold.
- Small ALL-CAPS English eyebrow labels above titles ("OVERVIEW", "KEY INSIGHTS") on a Korean deck — or any unnecessary label above content.
- An accent line or bar under every title; decorative stripes along slide or card edges.

**Visual structure is information.** Numbers, dividers, outlines, icons, and labels should encode something true about the content. Numbered markers (01 / 02 / 03) only when the content really is a sequence — steps, a timeline, an agenda that is followed. Icons only when they help recognition, not one per bullet by reflex.

**One message per slide, and the title states it.** Prefer an *action title* — a sentence-like claim ("신규 고객 유입은 3분기에 18% 늘었다" or the 명사형 "3분기 신규 고객 18% 증가") — over a topic label ("고객 현황"). The body proves the title.

**Motion:** PowerPoint transitions and animations sparingly and deliberately. Default to none or one consistent subtle transition (e.g., Fade). A build animation is justified only to reveal information in the order the speaker talks through it. Never fly-ins on every element.

## Process: plan, review against the brief, build, critique

For calibration, AI-generated slides currently cluster around these traits:

1. warm cream/beige background with a high-contrast serif title and a terracotta or clay accent (near `D97757` — Anthropic's own accent, so on a user's deck it reads as a tell);
2. near-black background with one bright acid-green or neon accent;
3. navy + generic corporate blue for every topic;
4. the card kit: every slide chopped into 3–4 identical rounded cards with the same soft shadow and an icon in a circle on top;
5. template chrome regardless of subject: accent line under each title, a full-width colored header bar, a vertical stripe down one edge, English eyebrow labels, "A · B · C" meta lines, footers stuffed with the deck title on every slide.

All of these are legitimate for some briefs, but they are defaults, not choices. Where the brief pins a direction, follow it exactly. Where it leaves an axis free, don't spend that freedom on one of these.

Work in two passes. First write a compact **design plan**:

- **Color:** 4–6 named hex values, written *without* `#` (pptxgenjs format), each with a role: background, text, secondary text, one dominant brand color (60–70% of visual weight), one sharp accent, optional muted support. Map them onto the theme slots the pptx skill uses: `dk1, lt1, dk2, lt2, accent1…accent6`. Check body-text contrast (aim ≥ 4.5:1) and that the accent is also usable for chart series.
- **Type:** families and roles, and the pt scale from the table above.
- **Grid & layout:** the canvas (`LAYOUT_16x9` 10" × 5.625" unless asked otherwise), margins (≥ 0.5"), column grid, and the fixed title position. Then an ASCII wireframe for each slide *type* the deck needs — title, section divider, statement/quote, stat callout, chart + takeaway, comparison, process/timeline, closing. Example:

  ```
  ┌──────────────────────────────────────────┐
  │ 3분기 신규 고객 18% 증가                     │  title, fixed y
  │                                          │
  │  ┌───────────────────┐   핵심 요인 1       │
  │  │   column chart    │   핵심 요인 2       │  chart 60% | takeaways 40%
  │  │                   │   핵심 요인 3       │
  │  └───────────────────┘                   │
  │ 출처: 내부 CRM, 2026.09                     │  caption
  └──────────────────────────────────────────┘
  ```
  Vary the slide types through the deck; don't put every section on title + bullets.
- **Motif:** the ONE recurring visual element that makes this deck recognisable (a photo crop shape, an oversized number treatment, a color-block composition, a specific chart style). Not a stripe or a title underline.
- **Principles:** 2–3 sentences on what makes this deck unique, and the dark/light rhythm (e.g., dark title + dividers + closing, light content slides).

Then **review the plan against the brief**: if any part is what you would produce for any similar deck (imagine a neighbouring prompt — would you land in the same place?), revise it and say in one line what you changed and why. Only then hand it to the pptx skill.

## Restraint and self-critique

Spend your boldness in one place. Let one element be memorable — the title slide, the stat treatment, the photography — and keep everything around it quiet and disciplined. Cut decoration that doesn't serve the message.

Build to a quality floor without announcing it: readable from the back of the room (live) or at 100% zoom on a laptop (pre-read); strong contrast for text and icons; titles at the same position on every slide of the same type; consistent chart styling; aligned edges; even spacing (pick 0.3" or 0.5" gaps and keep them); nothing overflowing its box.

Critique the rendered images, not the code: after the pptx skill renders the slides, look at every image fresh and compare slides with each other. Chanel's advice applies: before leaving the house, look in the mirror and remove one accessory. If you have a place to jot notes, record what you tried so the next deck can try something new.

## Writing on slides

Words on a slide exist to make the message easier to grasp. Treat them as design material.

- **Titles:** one claim, no trailing period, ideally one line, at most two.
- **Bullets:** 개조식, parallel grammar, ≤ 3–5 per slide, ≤ ~2 lines each. If you need more, the slide is two slides or a table.
- **Numbers:** keep the figure and its unit together (`18%`, `3.2억 원`, `1,200명`), say the period and source (`출처: …`), round to what the audience needs.
- **Consistency:** one term per concept throughout the deck; the same name in the agenda, dividers, and slide titles.
- **Speaker notes:** what the presenter says that the slide doesn't show — context, the transition to the next slide. Put them in notes, never in a small text box on the slide.
- Plain, specific language from the audience's perspective; no filler, no hype adjectives, no emoji unless the brand uses them.
