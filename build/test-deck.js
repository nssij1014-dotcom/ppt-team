// 테스트 덱: 스킬 기반 슬라이드 제작 흐름 (5장)
// 실행: node build/test-deck.js   (프로젝트 루트에서)
const path = require("path");
const fs = require("fs");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require("../.claude/skills/pptx/scripts/apply_theme.js");

const THEME = {
  name: "Workflow Violet",
  headFontFace: "Malgun Gothic",
  bodyFontFace: "Malgun Gothic",
  colors: {
    dk1: "231A33", lt1: "FFFFFF", dk2: "2B1E3F", lt2: "F1EEF6",
    accent1: "5B3FA0", accent2: "F2A900", accent3: "8C82A3",
    accent4: "C9BFE3", accent5: "3E7C6B", accent6: "B5527A",
    hlink: "5B3FA0", folHlink: "8C82A3",
  },
};
const HEX = THEME.colors;
const OUT_DIR = path.join(__dirname, "..", "output", "test-deck");
const OUT = path.join(OUT_DIR, "test-deck.pptx");

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10" x 5.625"
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "스킬로 만드는 발표 자료";
  const C = pres.SchemeColor;

  // ---- 레이아웃 ----
  pres.defineSlideMaster({
    title: "DARK",
    background: { color: HEX.dk2 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.55, w: 6.2, h: 1.7,
          fontSize: 36, bold: true, color: C.background1, align: "left", valign: "top", margin: 0, lineSpacingMultiple: 1.15 },
        text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.55, w: 6.2, h: 1.2,
          fontSize: 16, color: C.accent4, align: "left", valign: "top", margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: HEX.lt1 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.35, w: 9, h: 0.75,
          fontSize: 28, bold: true, color: C.text1, align: "left", valign: "middle", margin: 0 }, text: "" } },
    ],
    slideNumber: { x: 9.0, y: 5.15, w: 0.5, h: 0.3, fontSize: 10, color: HEX.accent3, align: "right" },
  });

  // ---- 1. 표지 ----
  pres.addSection({ title: "도입" });
  let s = pres.addSlide({ masterName: "DARK", sectionTitle: "도입" });
  s.addText("디자인부터 검수까지,\n세 단계로 만드는 발표 자료", { placeholder: "title" });
  s.addText("Claude Code 스킬 설치 테스트, 2026년 12월", { placeholder: "body" });
  s.addText("3", { x: 6.9, y: 0.2, w: 2.9, h: 5.2, fontSize: 300, bold: true, color: C.accent2,
    align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "hero-numeral" });
  s.addNotes("이 덱은 pptx·frontend-design 스킬이 제대로 설치됐는지 확인하는 테스트입니다.");

  // ---- 2. 비교 ----
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "도입" });
  s.addText("디자인 계획을 먼저 세우면 수정이 줄어든다", { placeholder: "title" });
  const colY = 1.55, colH = 3.15;
  s.addText("바로 만들 때", { x: 0.5, y: colY, w: 4.2, h: 0.5, fontSize: 18, bold: true, color: C.accent3,
    margin: 0, isTextBox: true, objectName: "before-head" });
  s.addText([
    { text: "슬라이드마다 색과 글꼴이 달라짐", options: { bullet: true, breakLine: true } },
    { text: "제목 위치가 장마다 흔들림", options: { bullet: true, breakLine: true } },
    { text: "완성 후에야 넘침·겹침을 발견", options: { bullet: true } },
  ], { x: 0.5, y: colY + 0.6, w: 4.2, h: 2.3, fontSize: 18, color: C.accent3, paraSpaceAfter: 16,
       valign: "top", margin: 0, isTextBox: true, objectName: "before-list" });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.1, y: colY - 0.15, w: 4.4, h: colH, fill: { color: C.background2 },
    line: { type: "none" }, objectName: "after-panel" });
  s.addText("스킬로 만들 때", { x: 5.4, y: colY, w: 3.9, h: 0.5, fontSize: 18, bold: true, color: C.accent1,
    margin: 0, isTextBox: true, objectName: "after-head" });
  s.addText([
    { text: "테마 한 곳에서 색·글꼴을 관리", options: { bullet: true, breakLine: true } },
    { text: "레이아웃이 제목 위치를 고정", options: { bullet: true, breakLine: true } },
    { text: "렌더 이미지로 매번 검수", options: { bullet: true } },
  ], { x: 5.4, y: colY + 0.6, w: 3.9, h: 2.3, fontSize: 18, color: C.text1, paraSpaceAfter: 16,
       valign: "top", margin: 0, isTextBox: true, objectName: "after-list" });

  // ---- 3. 세 단계 ----
  pres.addSection({ title: "작업 흐름" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "작업 흐름" });
  s.addText("한 덱은 세 단계를 거쳐 완성된다", { placeholder: "title" });
  const steps = [
    ["디자인 계획", "frontend-design 스킬로 색, 글꼴, 슬라이드 배치를 먼저 정한다"],
    ["제작", "pptx 스킬이 계획을 테마와 레이아웃으로 옮겨 파일을 생성한다"],
    ["검수", "파일 검증, 텍스트 확인, 이미지 렌더로 넘침과 겹침을 잡는다"],
  ];
  steps.forEach(([head, body], i) => {
    const x = 0.5 + i * 3.1;
    s.addText(String(i + 1), { x, y: 1.25, w: 2.8, h: 1.45, fontSize: 88, bold: true, color: C.accent1,
      valign: "bottom", margin: 0, isTextBox: true, objectName: `step${i + 1}-num` });
    s.addText(head, { x, y: 2.85, w: 2.8, h: 0.5, fontSize: 20, bold: true, color: C.text1,
      margin: 0, isTextBox: true, objectName: `step${i + 1}-head` });
    s.addText(body, { x, y: 3.4, w: 2.75, h: 1.3, fontSize: 16, color: C.text1, valign: "top",
      lineSpacingMultiple: 1.25, margin: 0, isTextBox: true, objectName: `step${i + 1}-body` });
  });

  // ---- 4. 표 ----
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "작업 흐름" });
  s.addText("제작과 검수에 쓰는 도구 네 가지", { placeholder: "title" });
  const hdr = (t) => ({ text: t, options: { bold: true, color: HEX.lt1, fill: { color: HEX.accent1 } } });
  const rows = [
    [hdr("도구"), hdr("역할"), hdr("버전")],
    ["pptxgenjs", "슬라이드 파일 생성", "4.0.1"],
    ["python-pptx", "텍스트 추출과 파일 검증", "1.0.2"],
    ["LibreOffice", "PPTX를 PDF로 렌더링", "26.8.3"],
    ["Poppler", "PDF를 슬라이드 이미지로 변환", "26.09"],
  ];
  s.addTable(rows, { x: 0.5, y: 1.4, w: 9, colW: [2.6, 4.9, 1.5], rowH: 0.55, fontSize: 15,
    color: HEX.dk1, fontFace: "Malgun Gothic", valign: "middle", margin: [0, 0.15, 0, 0.15],
    border: { type: "solid", pt: 0.75, color: HEX.accent4 }, fill: { color: HEX.lt1 },
    objectName: "tools-table" });
  s.addText("모두 이 프로젝트와 PC에 설치됨 (2026-12-14 기준)", { x: 0.5, y: 4.55, w: 8, h: 0.35,
    fontSize: 11, color: C.accent3, margin: 0, isTextBox: true, objectName: "table-caption" });

  // ---- 5. 마무리 ----
  pres.addSection({ title: "마무리" });
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "마무리" });
  s.addText("이제 실제 주제로\n첫 덱을 만들 차례", { placeholder: "title" });
  s.addText("주제, 청중, 발표 방식만 알려 주면 디자인 계획부터 시작한다", { placeholder: "body" });
  s.addText("→", { x: 6.9, y: 0.8, w: 2.6, h: 4.0, fontSize: 150, bold: true, color: C.accent2,
    align: "center", valign: "middle", margin: 0, isTextBox: true, objectName: "closing-mark" });

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("built", OUT);
})();
