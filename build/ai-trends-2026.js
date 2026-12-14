// 2026 AI 트렌드 (10장, 읽는 자료)
// 명세: output/ai-trends-2026/02-outline.md, 03-design-plan.md
// 실행: node build/ai-trends-2026.js   (프로젝트 루트에서)
const path = require("path");
const fs = require("fs");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require("../.claude/skills/pptx/scripts/apply_theme.js");

const THEME = {
  name: "AI Trends 2026 Pine",
  headFontFace: "Malgun Gothic",
  bodyFontFace: "Malgun Gothic",
  colors: {
    dk1: "1E2A2A", lt1: "FFFFFF", dk2: "16403C", lt2: "EEF3F1",
    accent1: "1F6F66", accent2: "C2185B", accent3: "8FA9A4",
    accent4: "B9D3CC", accent5: "5B6B6A", accent6: "E3A21A",
    hlink: "1F6F66", folHlink: "5B6B6A",
  },
};
const H = THEME.colors; // hex (hex 전용 옵션용)
const SLUG = "ai-trends-2026";
const OUT_DIR = path.join(__dirname, "..", "output", SLUG);
const OUT = path.join(OUT_DIR, `${SLUG}.pptx`);

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10 x 5.625
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "2026 AI 트렌드";
  pres.subject = "올해 무엇이 달라졌고, 일하는 방식에 어떤 영향을 주는가";
  const C = pres.SchemeColor;

  // ---------- 레이아웃 ----------
  pres.defineSlideMaster({
    title: "COVER",
    background: { color: H.dk2 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 0.85, w: 6.0, h: 2.15,
          fontSize: 40, bold: true, color: C.background1, align: "left", valign: "top",
          lineSpacingMultiple: 1.1, margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CLOSING",
    background: { color: H.dk2 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.35, w: 9.0, h: 1.0,
          fontSize: 28, bold: true, color: C.background1, align: "left", valign: "top",
          lineSpacingMultiple: 1.1, margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: H.lt1 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.35, w: 9.0, h: 0.85,
          fontSize: 24, bold: true, color: C.text1, align: "left", valign: "top",
          lineSpacingMultiple: 1.1, margin: 0 }, text: "" } },
    ],
    slideNumber: { x: 9.0, y: 5.0, w: 0.5, h: 0.3, fontSize: 10, color: H.accent5, align: "right" },
  });

  // ---------- 공통 도우미 ----------
  const TB = { isTextBox: true, margin: 0 };
  const body = (o = {}) => ({ fontSize: 14, color: C.text1, lineSpacingMultiple: 1.25, valign: "top", ...TB, ...o });

  // 모티프: 원문 미확인 태그 (점선 테두리)
  const tag = (s, x, y, name) =>
    s.addText("원문 미확인", {
      shape: pres.shapes.RECTANGLE, x, y, w: 0.95, h: 0.24, fontSize: 10, color: C.accent5,
      align: "center", valign: "middle", margin: 0,
      line: { color: H.accent5, width: 0.75, dashType: "dash" }, objectName: name,
    });
  const source = (s, text) =>
    s.addText(text, { x: 0.5, y: 5.0, w: 8.3, h: 0.3, fontSize: 10, color: C.accent5, valign: "middle",
      ...TB, objectName: "source" });

  // 차트 공통 스타일 (모든 차트 동일)
  const chartBase = (o = {}) => ({
    showValue: true, dataLabelPosition: "outEnd", dataLabelFontSize: 12, dataLabelColor: H.dk1,
    dataLabelFontFace: "+mn-lt", dataLabelFormatCode: 'General"%"',
    catAxisLabelFontSize: 11, catAxisLabelColor: H.accent5, catAxisLabelFontFace: "+mn-lt",
    catAxisLineShow: false, valAxisHidden: true, valAxisLabelFontFace: "+mn-lt",
    valGridLine: { color: H.lt2, size: 0.5 }, catGridLine: { style: "none" },
    showLegend: false, showTitle: false, barGapWidthPct: 60, valAxisMajorUnit: 25,
    ...o,
  });

  // =====================================================================
  // 1. 표지
  pres.addSection({ title: "도입" });
  let s = pres.addSlide({ masterName: "COVER", sectionTitle: "도입" });
  s.addText("2026 AI 트렌드:\n써 보는 단계에서\n성과를 내는 단계로", { placeholder: "title" });
  s.addText("올해 무엇이 달라졌고,\n우리 일하는 방식에 어떤 영향을 주는가", {
    x: 0.6, y: 3.2, w: 5.6, h: 0.75, fontSize: 16, color: C.accent4, lineSpacingMultiple: 1.2,
    valign: "top", ...TB, objectName: "subtitle" });
  s.addText("사내 공유용, 2026-12-14 작성", {
    x: 0.6, y: 4.5, w: 5.0, h: 0.3, fontSize: 12, color: C.accent4, ...TB, objectName: "meta" });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.7, y: 3.8, w: 1.3, h: 1.4, fill: { color: C.accent4 },
    line: { type: "none" }, objectName: "step-low" });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.0, y: 2.5, w: 1.4, h: 2.7, fill: { color: C.accent6 },
    line: { type: "none" }, objectName: "step-high" });
  s.addNotes("이 자료는 2025~2026년 공개 조사·보고서를 바탕으로 한다. 일부 수치는 원문을 확인하지 못하고 검색 요약으로만 확인했으며, 슬라이드에 '원문 미확인' 점선 태그로 표시했다.");

  // =====================================================================
  // 2. 핵심 결론 (수치 장부)
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "도입" });
  s.addText("핵심 결론: AI 사용은 보편화됐지만 회사 단위 성과는 아직 소수의 이야기다", { placeholder: "title" });
  const ledger = [
    ["53%", "생성형 AI를 쓰는 사람이 상용화 3년 만에 인구의 53%에 이르렀다", "3장", false],
    ["77.3%", "AI 에이전트(여러 단계를 스스로 처리하는 AI 비서)의 업무형 과제 성공률이 1년 새 20%에서 올랐다", "4장", false],
    ["약 13배", "같은 성능을 얻는 비용이 해마다 약 13배씩 싸지고 있다(Epoch AI 추정)", "6장", false],
    ["37%", "영업이익에 영향이 있다는 기업은 37%, 큰 성과를 낸 기업은 약 6%다", "5·7장", true],
    ["조정 중", "규제는 사라지지 않고 일정이 조정되고 있으며, 일자리는 대량 대체보다 신입 채용 축소 신호가 보인다", "8·9장", false],
  ];
  ledger.forEach(([num, text, ref, unverified], i) => {
    const y = 1.45 + i * 0.7;
    s.addText(num, { x: 0.5, y, w: 1.75, h: 0.42, fontSize: 26, bold: true,
      color: unverified ? C.accent5 : C.accent1, valign: "top", ...TB, objectName: `ledger${i + 1}-num` });
    if (unverified) tag(s, 0.5, y + 0.42, `ledger${i + 1}-tag`);
    s.addText(text, body({ x: 2.35, y: y + 0.03, w: 6.1, h: 0.6, objectName: `ledger${i + 1}-text` }));
    s.addText(ref, { x: 8.6, y: y + 0.05, w: 0.9, h: 0.3, fontSize: 11, color: C.accent5, align: "right",
      ...TB, objectName: `ledger${i + 1}-ref` });
  });
  source(s, "출처: Stanford HAI AI Index 2026, McKinsey State of AI 2026(검색 요약), Epoch AI, Stanford Digital Economy Lab 외");
  s.addNotes("이 장만 읽어도 전체 흐름을 알 수 있도록 구성했다. 37%와 약 6%는 McKinsey 2026 설문의 검색 요약 기준 수치다. 자세한 근거는 3~10장에 있다.");

  // =====================================================================
  // 3. 수치 강조
  pres.addSection({ title: "근거" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "근거" });
  s.addText("생성형 AI 사용자가 3년 만에 인구의 53%에 도달했고, 투자도 한 해 130% 늘었다", { placeholder: "title" });
  s.addText("53%", { x: 0.5, y: 1.4, w: 4.3, h: 1.0, fontSize: 60, bold: true, color: C.accent1,
    valign: "top", ...TB, objectName: "hero-stat" });
  s.addText("생성형 AI의 인구 대비 채택률\n상용화 3년 만의 수치, 세계 기준", body({ x: 0.5, y: 2.5, w: 4.3, h: 0.7,
    color: C.accent5, objectName: "hero-label" }));
  s.addText("일반인 인식은 낙관(59%)과 불안(52%)이 함께 커졌다. 기대와 걱정이 동시에 자라는 중이다.",
    body({ x: 0.5, y: 3.5, w: 4.0, h: 0.75, objectName: "perception" }));
  s.addText("5,817억 달러", { x: 5.1, y: 1.4, w: 4.4, h: 0.55, fontSize: 32, bold: true, color: C.accent1,
    valign: "top", ...TB, objectName: "invest-stat" });
  s.addText("2025년 전 세계 기업 AI 투자", body({ x: 5.1, y: 1.95, w: 4.4, h: 0.3, color: C.accent5, objectName: "invest-label" }));
  s.addText("+130%", { x: 5.1, y: 2.35, w: 4.4, h: 0.55, fontSize: 32, bold: true, color: C.accent2,
    valign: "top", ...TB, objectName: "growth-stat" });
  s.addText("전년 대비 증가 (민간 투자는 3,447억 달러, +127.5%)", body({ x: 5.1, y: 2.9, w: 4.4, h: 0.3,
    color: C.accent5, objectName: "growth-label" }));
  s.addShape(pres.shapes.RECTANGLE, { x: 5.1, y: 3.45, w: 4.4, h: 1.4, fill: { color: C.background2 },
    line: { type: "none" }, objectName: "kr-panel" });
  s.addChart(pres.charts.BAR, [{ name: "한국 경험률", labels: ["2024", "2025"], values: [33.3, 44.5] }],
    chartBase({ x: 5.2, y: 3.5, w: 1.9, h: 1.3, barDir: "col", chartColors: [H.accent3, H.accent1],
      valAxisMinVal: 0, valAxisMaxVal: 60, dataLabelFontSize: 11, catAxisLabelFontSize: 10,
      valGridLine: { style: "none" }, objectName: "kr-chart" }));
  s.addText([
    { text: "한국 생성형 AI 경험률", options: { bold: true, breakLine: true } },
    { text: "33.3% → 44.5%", options: {} },
  ], body({ x: 7.25, y: 3.6, w: 2.15, h: 0.65, objectName: "kr-text" }));
  s.addText("다른 조사라 위 53%와 비교하지 않는다", { x: 7.25, y: 4.3, w: 2.15, h: 0.45, fontSize: 10,
    color: C.accent5, valign: "top", ...TB, objectName: "kr-note" });
  source(s, "출처: Stanford HAI, AI Index 2026 (2026-04); 과기정통부 2025 인터넷이용실태조사 (머니투데이 보도, 2026-03-31)");
  s.addNotes("사용자 수와 투자 모두 빠르게 늘었다는 것이 출발점이다. 한국 수치는 다른 조사이므로 세계 평균과 높고 낮음을 비교하지 않도록 주의한다.");

  // =====================================================================
  // 4. 에이전트 성공률
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "근거" });
  s.addText("AI 에이전트는 실제 업무형 과제 성공률이 1년 새 20%에서 77.3%로 뛰었다", { placeholder: "title" });
  s.addChart(pres.charts.BAR, [{ name: "성공률", labels: ["2025", "2026"], values: [20, 77.3] }],
    chartBase({ x: 0.5, y: 1.4, w: 5.5, h: 3.0, barDir: "col", chartColors: [H.accent3, H.accent2],
      valAxisMinVal: 0, valAxisMaxVal: 100, objectName: "agent-chart" }));
  s.addText("Terminal-Bench 기준: 컴퓨터에서 여러 단계를 수행하는 시험 과제 모음. 실제 업무 전체의 성공률과는 다르다",
    { x: 0.5, y: 4.45, w: 5.5, h: 0.45, fontSize: 10, color: C.accent5, valign: "top", ...TB, objectName: "agent-note" });
  s.addText([
    { text: "에이전트란?", options: { bold: true, breakLine: true } },
    { text: "질문에 답만 하는 AI가 아니라, 여러 단계를 스스로 계획하고 실행하는 AI 비서", options: { breakLine: true } },
    { text: " ", options: { fontSize: 6, breakLine: true } },
    { text: "사이버보안 문제 해결 성공률은 93% (2024년 15%)", options: { bullet: true, breakLine: true } },
    { text: "다만 만능은 아니다. 로봇은 실제 가사 과제의 12%만 성공했다", options: { bullet: true } },
  ], body({ x: 6.3, y: 1.45, w: 3.2, h: 3.4, paraSpaceAfter: 6, objectName: "agent-text" }));
  source(s, "출처: Stanford HAI, AI Index 2026 (2026-04)");
  s.addNotes("Terminal-Bench는 컴퓨터 환경에서 여러 단계를 수행하는 과제 모음이다. 성공률 상승은 시험 환경 기준이며 실제 업무 전반의 성공률과 같지 않다.");

  // =====================================================================
  // 5. 대기업 vs 소규모
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "근거" });
  s.addText("에이전트 확산은 대기업이 앞서가고, 소규모 조직은 22%에 머문다", { placeholder: "title" });
  s.addText("에이전트를 확산 중인 조직 비율", { x: 0.5, y: 1.4, w: 3.3, h: 0.3, fontSize: 14, bold: true,
    color: C.text1, ...TB, objectName: "size-head" });
  tag(s, 3.9, 1.43, "size-tag");
  s.addChart(pres.charts.BAR, [{ name: "확산 중", labels: ["대기업 2025", "대기업 2026", "소규모 조직 2026"], values: [27, 40, 22] }],
    chartBase({ x: 0.5, y: 1.8, w: 4.35, h: 2.75, barDir: "col", chartColors: [H.accent4, H.accent3, H.accent2],
      valAxisMinVal: 0, valAxisMaxVal: 50, objectName: "size-chart" }));
  s.addText("대기업은 매출 10억 달러 이상. 소규모 조직은 전년 값이 없다",
    { x: 0.5, y: 4.55, w: 4.35, h: 0.4, fontSize: 10, color: C.accent5, valign: "top", ...TB, objectName: "size-note" });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.15, y: 1.4, w: 4.35, h: 3.45, fill: { color: C.background2 },
    line: { type: "none" }, objectName: "buy-panel" });
  s.addText("“확산 중”이란?", { x: 5.4, y: 1.6, w: 3.9, h: 0.35, fontSize: 16, bold: true, color: C.text1,
    ...TB, objectName: "buy-head" });
  s.addText("조직 안 어딘가에서 에이전트를 시험 단계를 넘어 규모를 넓혀 쓰고 있다는 뜻",
    body({ x: 5.4, y: 2.0, w: 3.85, h: 0.65, objectName: "buy-def" }));
  s.addText("32%", { x: 5.4, y: 2.85, w: 1.6, h: 0.6, fontSize: 32, bold: true, color: C.accent5,
    valign: "top", ...TB, objectName: "buy-stat" });
  tag(s, 6.9, 3.05, "buy-tag");
  s.addText("대기업 응답자의 32%는 에이전트형 코딩 도구로 직접 만들 수 있게 되어 소프트웨어 구매를 보류한 적이 있다",
    body({ x: 5.4, y: 3.5, w: 3.85, h: 1.1, objectName: "buy-text" }));
  source(s, "출처: McKinsey, The state of AI in 2026 (2026-08, n=1,719), 검색 요약 기준");
  s.addNotes("'확산 중'은 조직 안 어딘가에서 규모를 넓혀 쓰고 있다는 뜻이다. 2025년 설문의 '최소 실험 중' 62% 수치는 같은 보고서 안에 다른 값(39%)도 있어 쓰지 않았다. 이 장의 수치는 모두 검색 요약 기준이다.");

  // =====================================================================
  // 6. 비용 하락
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "근거" });
  s.addText("같은 성능을 얻는 비용은 매 분기 약 47%씩 내려가고 있다", { placeholder: "title" });
  s.addChart(pres.charts.BAR, [{ name: "비용 지수", labels: ["현재", "내년(추정)"], values: [100, 7.7] }],
    chartBase({ x: 0.5, y: 1.4, w: 5.5, h: 3.0, barDir: "col", chartColors: [H.accent1, H.accent2],
      dataLabelFormatCode: "General", valAxisMinVal: 0, valAxisMaxVal: 115, objectName: "cost-chart" }));
  s.addText("비용 지수: 연 약 13배 하락을 환산한 추정치이며 실제 가격표가 아니다. 벤치마크 기반 추정으로 저자들이 한계를 밝혔다",
    { x: 0.5, y: 4.45, w: 5.5, h: 0.45, fontSize: 10, color: C.accent5, valign: "top", ...TB, objectName: "cost-note" });
  s.addText("분기당 하락률", { x: 6.3, y: 1.45, w: 3.2, h: 0.3, fontSize: 14, bold: true, color: C.text1, ...TB, objectName: "rate-head" });
  s.addText("66%", { x: 6.3, y: 1.8, w: 1.5, h: 0.55, fontSize: 32, bold: true, color: C.accent1, valign: "top", ...TB, objectName: "rate-new" });
  s.addText("최신 성능이 나온 직후", { x: 6.3, y: 2.35, w: 1.5, h: 0.45, fontSize: 11, color: C.accent5, valign: "top", ...TB, objectName: "rate-new-label" });
  s.addText("32%", { x: 8.0, y: 1.8, w: 1.5, h: 0.55, fontSize: 32, bold: true, color: C.accent1, valign: "top", ...TB, objectName: "rate-old" });
  s.addText("2년 뒤", { x: 8.0, y: 2.35, w: 1.5, h: 0.45, fontSize: 11, color: C.accent5, valign: "top", ...TB, objectName: "rate-old-label" });
  s.addText([
    { text: "값이 내려도 총비용이 준다는 보장은 없다. 추론형 모델은 처리량을 더 쓴다", options: { bullet: true, breakLine: true } },
    { text: "올해 3월 기준, 미국과 중국 최상위 모델의 성능 격차는 2.7%로 좁혀졌다", options: { bullet: true } },
  ], body({ x: 6.3, y: 3.0, w: 3.2, h: 1.85, paraSpaceAfter: 6, objectName: "cost-text" }));
  source(s, "출처: Epoch AI, The plunging price of thought (2026); Stanford HAI, AI Index 2026");
  s.addNotes("비용 하락 수치는 측정값이 아니라 Epoch AI의 추정값이다. 비용 지수는 '연 약 13배 하락'을 환산한 것으로 실제 가격표가 아니다. McKinsey 설문에서는 응답자 약 20%가 운영비가 AI 활용을 제약했다고 답했다(검색 요약 기준).");

  // =====================================================================
  // 7. 개인 vs 회사 성과
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "근거" });
  s.addText("개인은 80%가 생산성이 올랐다고 느끼지만, 회사 이익으로 이어진 곳은 소수다", { placeholder: "title" });
  s.addChart(pres.charts.BAR, [{ name: "응답 비율",
    labels: ["개인 생산성 개선", "의사결정 개선", "영업이익(EBIT) 영향", "상위 성과 기업"], values: [80, 50, 37, 6] }],
    chartBase({ x: 0.5, y: 1.4, w: 5.5, h: 3.0, barDir: "bar", catAxisOrientation: "maxMin",
      chartColors: [H.accent3, H.accent3, H.accent3, H.accent2], valAxisMinVal: 0, valAxisMaxVal: 100,
      catAxisLabelFontSize: 12, objectName: "gap-chart" }));
  s.addText("네 막대는 서로 다른 문항이며, 같은 집단이 단계별로 줄어든 것이 아니다. 상위 성과 기업: 영업이익의 5% 이상을 AI 덕으로 보는 기업",
    { x: 0.5, y: 4.45, w: 5.5, h: 0.45, fontSize: 10, color: C.accent5, valign: "top", ...TB, objectName: "gap-note" });
  tag(s, 6.3, 1.45, "gap-tag");
  s.addText([
    { text: "80%는 개인 생산성이, 50%는 의사결정이 나아졌다고 답했다", options: { bullet: true, breakLine: true } },
    { text: "영업이익에 일부라도 영향이 있다는 응답은 37%", options: { bullet: true, breakLine: true } },
    { text: "큰 성과를 낸 기업은 약 6%로 정체돼 있다", options: { bullet: true, breakLine: true } },
    { text: "간극의 원인은 원문 확인 전이라 단정하지 않는다", options: { bullet: true } },
  ], body({ x: 6.3, y: 1.85, w: 3.2, h: 3.0, paraSpaceAfter: 6, objectName: "gap-text" }));
  source(s, "출처: McKinsey, The state of AI in 2026 (2026-08, n=1,719), 검색 요약 기준");
  s.addNotes("이 장의 4개 수치는 모두 McKinsey 2026 설문의 검색 요약 기준이다. 최종 배포 전 원문 확인을 권장한다. EBIT은 이자·세금 전 영업이익이다.");

  // =====================================================================
  // 8. 규제 표
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "근거" });
  s.addText("규제는 사라진 게 아니라 일정이 조정되고 있다", { placeholder: "title" });
  const th = (t) => ({ text: t, options: { bold: true, color: H.lt1, fill: { color: H.accent1 } } });
  const bold = (t) => ({ text: t, options: { bold: true } });
  s.addTable([
    [th("규제"), th("시행·적용일"), th("비고")],
    ["한국 인공지능 기본법", bold("2026-01-22"), "과태료는 최소 1년 계도기간 (검색 요약 기준)"],
    ["EU 고위험 AI (Annex III)", bold("2027-12-02"), "기존 2026-08-02에서 연기"],
    ["EU 제품 연계 고위험 AI", bold("2028-08-02"), "제품 안전 규정과 연계된 AI"],
    ["EU AI 생성물 표시 (일부)", bold("2026-12-02"), "이미 출시된 시스템은 유예"],
  ], { x: 0.5, y: 1.4, w: 9.0, colW: [2.7, 1.6, 4.7], rowH: 0.5, fontSize: 14, color: H.dk1,
    fontFace: "Malgun Gothic", valign: "middle", margin: [0, 0.12, 0, 0.12],
    border: { type: "solid", pt: 0.75, color: H.lt2 }, objectName: "reg-table" });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 4.1, w: 9.0, h: 0.7, fill: { color: C.background2 },
    line: { type: "none" }, objectName: "rule-panel" });
  s.addText("사내 기본 원칙부터: 개인정보·기밀은 입력하지 않고, AI로 만든 결과물은 AI 생성임을 표시한다",
    { x: 0.75, y: 4.1, w: 8.5, h: 0.7, fontSize: 14, bold: true, color: C.text1, valign: "middle", ...TB, objectName: "rule-text" });
  source(s, "출처: 국내 언론 종합(과기정통부 발표 보도, 2026-01); Orrick, EU AI Act Update (2026-07-29)");
  s.addNotes("한국 AI 기본법 시행일은 대부분의 자료가 1월 22일로 일치한다. EU 일정은 2026-07 Orrick 해설 기준이며, 최종 채택일과 관보 게재일은 확인하지 못했다.");

  // =====================================================================
  // 9. 일자리
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "근거" });
  s.addText("일자리는 대량 대체보다 신입 진입로가 좁아지는 신호에 가깝다", { placeholder: "title" });
  s.addText("경제 전체: 2030년까지 일자리 전망", { x: 0.5, y: 1.4, w: 3.3, h: 0.3, fontSize: 14, bold: true,
    color: C.text1, ...TB, objectName: "wef-head" });
  tag(s, 3.9, 1.43, "wef-tag");
  s.addChart(pres.charts.BAR, [{ name: "일자리(백만 개)",
    labels: ["새로 생김: 1억 7천만", "사라짐: 9,200만", "순증: 7,800만"], values: [170, 92, 78] }],
    chartBase({ x: 0.5, y: 1.8, w: 4.35, h: 2.3, barDir: "bar", catAxisOrientation: "maxMin", showValue: false,
      chartColors: [H.accent3, H.accent4, H.accent1], valAxisMinVal: 0, valAxisMaxVal: 180,
      catAxisLabelFontSize: 11, objectName: "wef-chart" }));
  s.addText("경제 전체의 광범위한 대체는 아직 확인되지 않았다 (WEF, 검색 요약 기준)",
    body({ x: 0.5, y: 4.15, w: 4.35, h: 0.7, objectName: "wef-text" }));
  s.addShape(pres.shapes.RECTANGLE, { x: 5.15, y: 1.4, w: 4.35, h: 3.45, fill: { color: C.background2 },
    line: { type: "none" }, objectName: "junior-panel" });
  s.addText("AI 노출이 큰 직무의 22~25세", { x: 5.4, y: 1.6, w: 3.9, h: 0.35, fontSize: 16, bold: true,
    color: C.text1, ...TB, objectName: "junior-head" });
  s.addText("약 −20%", { x: 5.4, y: 2.05, w: 1.9, h: 0.55, fontSize: 28, bold: true, color: C.accent1,
    valign: "top", ...TB, objectName: "junior-dev" });
  s.addText("22~25세 소프트웨어 개발자 고용, 2024년 이후", { x: 5.4, y: 2.6, w: 1.85, h: 0.65, fontSize: 11,
    color: C.accent5, valign: "top", ...TB, objectName: "junior-dev-label" });
  s.addText("약 −19%", { x: 7.45, y: 2.05, w: 1.9, h: 0.55, fontSize: 28, bold: true, color: C.accent5,
    valign: "top", ...TB, objectName: "junior-exp" });
  s.addText("덜 노출된 직무 대비 고용 수준", { x: 7.45, y: 2.6, w: 1.85, h: 0.45, fontSize: 11,
    color: C.accent5, valign: "top", ...TB, objectName: "junior-exp-label" });
  tag(s, 7.45, 3.05, "junior-tag");
  s.addText("조정은 해고보다 신규 채용 감소로 나타났다. 초기 서술적 지표이며 인과 관계를 뜻하지 않는다",
    body({ x: 5.4, y: 3.5, w: 3.85, h: 1.2, objectName: "junior-text" }));
  source(s, "출처: WEF Future of Jobs 2025; Stanford HAI, AI Index 2026; Stanford Digital Economy Lab, Canaries in the Coal Mine (2026-08)");
  s.addNotes("과장을 피하기 위해 '대체된다'가 아니라 '신입 채용이 줄어드는 신호'로 표현한다. 두 수치(−20%, −19%)는 측정 대상과 방식이 달라 서로를 확인해 주는 수치로 읽지 않는다. 이전 판본에서는 13%, 16%였고 보정 방식에 따라 달라졌다.");

  // =====================================================================
  // 10. 마무리
  pres.addSection({ title: "마무리" });
  s = pres.addSlide({ masterName: "CLOSING", sectionTitle: "마무리" });
  s.addText("지금 할 일: 작게 써 보고, 일하는 방식까지 바꾸고, 기본 원칙은 먼저 지킨다", { placeholder: "title" });
  const actions = [
    ["써 보기", "반복적이고 여러 단계로 된 내 업무 1~2개를 골라 AI에 맡기고, 결과는 사람이 검토한다"],
    ["바꾸기", "개인의 편리함이 회사 성과로 이어지려면 도구만이 아니라 업무 절차도 다시 짜야 할 수 있다"],
    ["지키기", "개인정보·기밀 입력 금지, AI 생성물 표시 같은 기본 원칙을 먼저 정한다"],
    ["키우기", "주니어는 AI 활용과 검토 역량을 함께 쌓고, 선배는 노하우 전수 방식을 고민한다"],
    ["확인하기", "비용·성능·규제는 계속 바뀌므로 분기마다 한 번 최신 자료를 점검한다"],
  ];
  actions.forEach(([verb, text], i) => {
    const y = 1.55 + i * 0.64;
    s.addText(verb, { x: 0.5, y, w: 1.5, h: 0.4, fontSize: 18, bold: true, color: C.accent6, valign: "top",
      ...TB, objectName: `action${i + 1}-verb` });
    s.addText(text, body({ x: 2.1, y: y + 0.03, w: 5.9, h: 0.58, color: C.background1, objectName: `action${i + 1}-text` }));
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.3, y: 4.2, w: 0.5, h: 0.6, fill: { color: C.accent4 },
    line: { type: "none" }, objectName: "step-low" });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.85, y: 3.6, w: 0.6, h: 1.2, fill: { color: C.accent6 },
    line: { type: "none" }, objectName: "step-high" });
  s.addText("이 장은 앞선 근거에서 이끈 시사점이며, ‘바꾸기’는 확인된 원인이 아니라 해석이다",
    { x: 0.5, y: 5.0, w: 7.5, h: 0.3, fontSize: 10, color: C.accent4, valign: "middle", ...TB, objectName: "closing-note" });
  s.addNotes("이 장은 근거 수치가 아니라 앞선 근거에서 이끈 시사점이다. 두 번째 항목은 원인이 확인된 것이 아니라 해석이므로 단정하지 않는 표현을 유지한다.");

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("built", OUT);
})();
