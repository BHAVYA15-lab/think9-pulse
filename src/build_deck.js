const pptxgen = require("pptxgenjs");

const NAVY = "0F1B2E";
const NAVY2 = "1A2E4A";
const ICE = "EEF2F8";
const CORAL = "FF6B4A";
const TEAL = "2DD4BF";
const MUTED = "5C6B7A";
const WHITE = "FFFFFF";

const FONT_HEAD = "Cambria";
const FONT_BODY = "Calibri";

let pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.3 x 7.5
const PW = 13.33, PH = 7.5;

function footer(slide, num, label) {
  slide.addText(label, {
    x: 0.5, y: PH - 0.45, w: 8, h: 0.3, fontFace: FONT_BODY, fontSize: 9,
    color: MUTED, align: "left",
  });
  slide.addText(String(num), {
    x: PW - 1.0, y: PH - 0.45, w: 0.5, h: 0.3, fontFace: FONT_BODY, fontSize: 9,
    color: MUTED, align: "right",
  });
}

function sectionTag(slide, text, opts = {}) {
  slide.addText(text.toUpperCase(), {
    x: opts.x ?? 0.6, y: opts.y ?? 0.45, w: opts.w ?? 8, h: 0.35,
    fontFace: FONT_BODY, fontSize: 12, bold: true, color: opts.color ?? CORAL,
    charSpacing: 2,
  });
}

function title(slide, text, opts = {}) {
  slide.addText(text, {
    x: opts.x ?? 0.6, y: opts.y ?? 0.78, w: opts.w ?? 11.5, h: opts.h ?? 0.9,
    fontFace: FONT_HEAD, fontSize: opts.size ?? 30, bold: true,
    color: opts.color ?? NAVY, align: "left",
  });
}

// ---------- Slide 1: Title ----------
{
  let s = pres.addSlide();
  s.background = { color: NAVY };
  s.addText("THINK9 AI & INTELLIGENCE CHALLENGE  ·  TRACK 5 SUBMISSION", {
    x: 0.8, y: 2.1, w: 11, h: 0.4, fontFace: FONT_BODY, fontSize: 13, bold: true,
    color: CORAL, charSpacing: 3,
  });
  s.addText("Think9 Pulse", {
    x: 0.8, y: 2.6, w: 11.5, h: 1.4, fontFace: FONT_HEAD, fontSize: 60, bold: true,
    color: WHITE,
  });
  s.addText("An autonomous, cross-brand customer feedback & product-quality\nintelligence hub — built once, deployed across all 30+ Think9 brands.", {
    x: 0.8, y: 3.95, w: 10.5, h: 0.9, fontFace: FONT_BODY, fontSize: 16,
    color: ICE, lineSpacingMultiple: 1.3,
  });
  s.addText("Prepared by Bhavya  ·  August 2026", {
    x: 0.8, y: 6.55, w: 8, h: 0.4, fontFace: FONT_BODY, fontSize: 12, color: MUTED,
  });
}

// ---------- Slide 2: Problem & Opportunity ----------
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  sectionTag(s, "The Problem");
  title(s, "Feedback lives in 30+ silos. Signals don't.");

  const problems = [
    ["Fragmented across channels", "App/Play Store, Amazon, Flipkart, support chats, WhatsApp Business, social comments — no shared view across brands."],
    ["Mixed-language, high-volume", "Hindi-English code-mixed text at a volume no brand-level ops team can manually triage as it scales past a few hundred rows a day."],
    ["Reactive, not proactive", "Safety or quality issues (contamination, packaging failure, allergic reactions) surface only after they've trended — not while they're still 5 reports deep."],
  ];
  let x = 0.6, w = 3.85, gap = 0.28;
  problems.forEach((p, i) => {
    let cx = x + i * (w + gap);
    s.addShape("roundRect", { x: cx, y: 2.05, w: w, h: 2.5, rectRadius: 0.08, fill: { color: ICE }, line: { color: ICE } });
    s.addShape("roundRect", { x: cx + 0.28, y: 2.35, w: 0.5, h: 0.5, rectRadius: 0.25, fill: { color: NAVY } });
    s.addText(String(i + 1), { x: cx + 0.28, y: 2.35, w: 0.5, h: 0.5, align: "center", valign: "middle", fontFace: FONT_BODY, bold: true, color: WHITE, fontSize: 16 });
    s.addText(p[0], { x: cx + 0.28, y: 3.0, w: w - 0.56, h: 0.55, fontFace: FONT_BODY, bold: true, fontSize: 14.5, color: NAVY });
    s.addText(p[1], { x: cx + 0.28, y: 3.5, w: w - 0.56, h: 1.0, fontFace: FONT_BODY, fontSize: 11, color: MUTED, lineSpacingMultiple: 1.2 });
  });

  s.addShape("roundRect", { x: 0.6, y: 4.95, w: 12.1, h: 1.55, rectRadius: 0.08, fill: { color: NAVY } });
  s.addText([
    { text: "The opportunity:  ", options: { bold: true, color: CORAL } },
    { text: "30+ brands share this exact bottleneck. One centralized intelligence layer amortizes the build cost ~30x, and turns issue-detection time from weeks of manual scanning into hours of automated alerting.", options: { color: WHITE } },
  ], { x: 1.0, y: 5.2, w: 11.3, h: 1.1, fontFace: FONT_BODY, fontSize: 14, lineSpacingMultiple: 1.3, valign: "middle" });

  footer(s, 2, "Think9 Pulse — Track 5 Submission");
}

// ---------- Slide 3: Why agentic ----------
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  sectionTag(s, "Why Agentic");
  title(s, "A dashboard reports the past. An agent acts on the present.");

  const colW = 5.75;
  const leftX = 0.6, rightX = 0.6 + colW + 0.4;
  const colY = 2.15, colH = 4.3;

  s.addShape("roundRect", { x: leftX, y: colY, w: colW, h: colH, rectRadius: 0.08, fill: { color: ICE } });
  s.addText("Traditional Dashboard", { x: leftX + 0.35, y: colY + 0.3, w: colW - 0.7, h: 0.5, fontFace: FONT_BODY, bold: true, fontSize: 16, color: MUTED });
  const dashPoints = [
    "Aggregates ratings/volume after the fact",
    "A human has to know to go look for it",
    "No categorization of *why* sentiment moved",
    "No distinction between a loud complainer and a real emerging defect",
    "Same static view, regardless of brand or urgency",
  ];
  s.addText(dashPoints.map(t => ({ text: t, options: { bullet: { code: "2717" }, color: MUTED, breakLine: true, paraSpaceAfter: 10 } })),
    { x: leftX + 0.35, y: colY + 0.95, w: colW - 0.7, h: 3.1, fontFace: FONT_BODY, fontSize: 13 });

  s.addShape("roundRect", { x: rightX, y: colY, w: colW, h: colH, rectRadius: 0.08, fill: { color: NAVY } });
  s.addText("Think9 Pulse (Agentic)", { x: rightX + 0.35, y: colY + 0.3, w: colW - 0.7, h: 0.5, fontFace: FONT_BODY, bold: true, fontSize: 16, color: CORAL });
  const agentPoints = [
    "Continuously classifies severity as feedback lands — no one has to ask",
    "Detects volume anomalies vs. each brand's own baseline, unprompted",
    "Auto-routes: critical to Slack + email, spikes to auto-ticketed digests",
    "Escalates external/critical actions only after a human confirms",
    "One shared brain, 30+ brand-specific configs plugged in",
  ];
  s.addText(agentPoints.map(t => ({ text: t, options: { bullet: { code: "2713" }, color: WHITE, breakLine: true, paraSpaceAfter: 10 } })),
    { x: rightX + 0.35, y: colY + 0.95, w: colW - 0.7, h: 3.1, fontFace: FONT_BODY, fontSize: 13 });

  footer(s, 3, "Think9 Pulse — Track 5 Submission");
}

// ---------- Slide 4: Architecture ----------
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  sectionTag(s, "System Architecture");
  title(s, "From raw feedback to a routed alert, end to end");

  const stages = [
    ["Data\nSources", "7 channels\nper brand"],
    ["Normal-\nization", "Common\nschema"],
    ["Cascaded AI\nPipeline", "5-stage\nscoring"],
    ["Alert &\nRouting", "Severity-\nbased"],
    ["Human-in-\nthe-Loop", "Confirm\ncritical"],
    ["Action /\nMemory", "Fix + log\nto Brain"],
  ];
  const n = stages.length;
  const boxW = 1.7, boxH = 1.5, totalW = n * boxW + (n - 1) * 0.35;
  let startX = (PW - totalW) / 2;
  const y = 2.6;

  stages.forEach((st, i) => {
    let bx = startX + i * (boxW + 0.35);
    let isPipeline = i === 2;
    s.addShape("roundRect", {
      x: bx, y, w: boxW, h: boxH, rectRadius: 0.08,
      fill: { color: isPipeline ? CORAL : NAVY }, line: { color: isPipeline ? CORAL : NAVY },
    });
    s.addText(st[0], { x: bx, y: y + 0.18, w: boxW, h: 0.75, align: "center", valign: "middle", fontFace: FONT_BODY, bold: true, fontSize: 12.5, color: WHITE });
    s.addText(st[1], { x: bx, y: y + 0.95, w: boxW, h: 0.5, align: "center", fontFace: FONT_BODY, fontSize: 9.5, color: isPipeline ? "3A0F02" : "9DB1CC" });
    if (i < n - 1) {
      s.addText("→", { x: bx + boxW, y: y + 0.45, w: 0.35, h: 0.6, align: "center", valign: "middle", fontFace: FONT_BODY, fontSize: 20, bold: true, color: NAVY });
    }
  });

  // feedback loop arrow back to memory
  s.addShape("bentConnector3", {
    x: startX + 5 * (boxW + 0.35) + boxW / 2, y: y + boxH, w: 0.02,
    h: 1.0, flipV: true, line: { color: TEAL, width: 2, dashType: "dash" },
  });
  s.addText("Institutional memory (Track 3 tie-in): resolved issues + root causes feed the shared Think9 Brain for future decisions",
    { x: startX - 0.2, y: y + boxH + 0.55, w: totalW + 0.4, h: 0.5, align: "center", fontFace: FONT_BODY, italic: true, fontSize: 11.5, color: MUTED });

  s.addText("Human-in-the-loop checkpoints (highlighted throughout): an analyst confirms every critical safety alert before any external action — the system flags and drafts, it doesn't unilaterally escalate.",
    { x: 0.6, y: y + boxH + 1.35, w: 12.1, h: 0.7, fontFace: FONT_BODY, fontSize: 12, color: NAVY, italic: false, align: "center" });

  footer(s, 4, "Think9 Pulse — Track 5 Submission");
}

// ---------- Slide 5: Ingestion layer ----------
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  sectionTag(s, "Layer 1");
  title(s, "Data ingestion: meet feedback where it already lives");

  const sources = [
    ["App / Play Store", "Review APIs, scraped per brand nightly"],
    ["Amazon / Flipkart", "Marketplace review + Q&A feeds"],
    ["Support Chat", "Freshdesk / Zendesk export or webhook"],
    ["WhatsApp Business", "Official Business API message log"],
    ["Instagram / Social", "Comment + DM listening via Meta API"],
    ["Manual Upload", "CSV drop for brands without API access yet"],
  ];
  let cols = 3, rows = 2, cw = 3.9, ch = 1.7, gx = 0.25, gy = 0.3;
  let startX = 0.6, startY = 2.2;
  sources.forEach((src, i) => {
    let r = Math.floor(i / cols), c = i % cols;
    let bx = startX + c * (cw + gx), by = startY + r * (ch + gy);
    s.addShape("roundRect", { x: bx, y: by, w: cw, h: ch, rectRadius: 0.08, fill: { color: ICE } });
    s.addShape("roundRect", { x: bx + 0.25, y: by + 0.22, w: 0.42, h: 0.42, rectRadius: 0.21, fill: { color: CORAL } });
    s.addText(String(i + 1), { x: bx + 0.25, y: by + 0.22, w: 0.42, h: 0.42, align: "center", valign: "middle", color: WHITE, bold: true, fontSize: 13, fontFace: FONT_BODY });
    s.addText(src[0], { x: bx + 0.25, y: by + 0.75, w: cw - 0.5, h: 0.4, fontFace: FONT_BODY, bold: true, fontSize: 13.5, color: NAVY });
    s.addText(src[1], { x: bx + 0.25, y: by + 1.15, w: cw - 0.5, h: 0.5, fontFace: FONT_BODY, fontSize: 10.5, color: MUTED });
  });

  s.addText([
    { text: "Normalized to one schema:  ", options: { bold: true, color: NAVY } },
    { text: "brand_id · source · text · rating · timestamp · customer_id", options: { color: MUTED, fontFace: "Courier New" } },
  ], { x: 0.6, y: 6.55, w: 12, h: 0.4, fontFace: FONT_BODY, fontSize: 12.5 });

  footer(s, 5, "Think9 Pulse — Track 5 Submission");
}

// ---------- Slide 6: Cascaded pipeline ----------
{
  let s = pres.addSlide();
  s.background = { color: NAVY };
  sectionTag(s, "Layer 2", { color: TEAL });
  title(s, "The cascaded intelligence pipeline", { color: WHITE });

  const stages = [
    ["1", "Sentiment", "VADER / multilingual sentiment scoring, code-mixed EN-HI aware"],
    ["2", "Category", "Multi-label classifier: quality, packaging, delivery, pricing, service, safety"],
    ["3", "Severity", "Safety-keyword rules + sentiment + rating → critical / high / medium / low"],
    ["4", "Anomaly Detection", "IsolationForest over daily brand×category volume — catches spikes early"],
    ["5", "Clustering & Routing", "Embedding-based grouping of root causes → severity-routed alerts"],
  ];
  let n = stages.length, boxW = 2.15, gap = 0.32;
  let totalW = n * boxW + (n - 1) * gap;
  let startX = (PW - totalW) / 2, y = 2.3, h = 3.6;

  stages.forEach((st, i) => {
    let bx = startX + i * (boxW + gap);
    s.addShape("roundRect", { x: bx, y, w: boxW, h, rectRadius: 0.08, fill: { color: NAVY2 } });
    s.addShape("roundRect", { x: bx + 0.2, y: y + 0.22, w: 0.45, h: 0.45, rectRadius: 0.225, fill: { color: CORAL } });
    s.addText(st[0], { x: bx + 0.2, y: y + 0.22, w: 0.45, h: 0.45, align: "center", valign: "middle", bold: true, color: WHITE, fontFace: FONT_BODY, fontSize: 15 });
    s.addText(st[1], { x: bx + 0.2, y: y + 0.85, w: boxW - 0.4, h: 0.7, fontFace: FONT_BODY, bold: true, fontSize: 13.5, color: WHITE });
    s.addText(st[2], { x: bx + 0.2, y: y + 1.55, w: boxW - 0.4, h: 1.9, fontFace: FONT_BODY, fontSize: 10.5, color: "9DB1CC", lineSpacingMultiple: 1.25 });
    if (i < n - 1) {
      s.addText("→", { x: bx + boxW, y: y + h / 2 - 0.3, w: gap, h: 0.6, align: "center", valign: "middle", color: TEAL, bold: true, fontSize: 22, fontFace: FONT_BODY });
    }
  });

  s.addText("Mirrors the cascaded-pipeline pattern (Isolation Forest → classifier → risk engine) used in Vajra AI, retargeted from security telemetry to consumer feedback text.",
    { x: 0.6, y: y + h + 0.3, w: 12.1, h: 0.5, align: "center", italic: true, fontFace: FONT_BODY, fontSize: 11, color: "9DB1CC" });

  footer(s, 6, "Think9 Pulse — Track 5 Submission");
}

// ---------- Slide 7: Human-in-the-loop ----------
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  sectionTag(s, "Governance");
  title(s, "Human-in-the-loop checkpoints, by design");

  const checks = [
    ["Critical safety confirmation", "Any safety-flagged report (allergic reaction, contamination, choking hazard) is held for an analyst to confirm before any recall, PR, or customer-facing action is triggered. The system never escalates externally on its own."],
    ["Classifier correction loop", "Analysts can relabel misclassified feedback in the dashboard; corrections are queued to periodically retrain/fine-tune the category and severity models per brand."],
    ["Weekly root-cause review", "Clustering output (grouped complaints, suspected causes) is reviewed weekly before it's written into the shared institutional memory as a canonical 'known issue'."],
  ];
  let y = 2.15, h = 1.45, gap = 0.25;
  checks.forEach((c, i) => {
    let by = y + i * (h + gap);
    s.addShape("roundRect", { x: 0.6, y: by, w: 12.1, h, rectRadius: 0.08, fill: { color: ICE } });
    s.addShape("roundRect", { x: 0.9, y: by + (h - 0.5) / 2, w: 0.5, h: 0.5, rectRadius: 0.25, fill: { color: NAVY } });
    s.addText(String(i + 1), { x: 0.9, y: by + (h - 0.5) / 2, w: 0.5, h: 0.5, align: "center", valign: "middle", bold: true, color: WHITE, fontSize: 16, fontFace: FONT_BODY });
    s.addText(c[0], { x: 1.65, y: by + 0.18, w: 3.1, h: h - 0.36, valign: "middle", fontFace: FONT_BODY, bold: true, fontSize: 14, color: NAVY });
    s.addText(c[1], { x: 4.9, y: by + 0.18, w: 7.5, h: h - 0.36, valign: "middle", fontFace: FONT_BODY, fontSize: 11.5, color: MUTED, lineSpacingMultiple: 1.25 });
  });

  footer(s, 7, "Think9 Pulse — Track 5 Submission");
}

// ---------- Slide 8: Alert routing ----------
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  sectionTag(s, "Layer 3");
  title(s, "Severity-routed outputs — the right alert, right channel");

  const rows = [
    ["Critical", "Single safety-flagged report", "Slack #brand-safety + email to product owner", "Held for human confirmation", CORAL],
    ["High", "Quality/packaging defect, rating ≤2", "Auto-ticketed to brand + product team", "Reviewed at daily standup", "C77B00"],
    ["Volume spike", "Anomalous rise vs. brand baseline", "Slack digest + auto Jira ticket", "Root-cause review before closing", NAVY],
    ["Low/Medium", "Everything else, incl. positive & feature requests", "Rolled into weekly digest", "Informational only", MUTED],
  ];
  let y = 2.15, rh = 1.05;
  const headers = ["Severity", "Trigger", "Routed To", "Human Checkpoint"];
  const colX = [0.6, 2.6, 6.1, 9.6];
  const colW = [1.9, 3.4, 3.4, 3.1];
  headers.forEach((hdr, i) => {
    s.addText(hdr.toUpperCase(), { x: colX[i], y: y - 0.4, w: colW[i], h: 0.35, fontFace: FONT_BODY, bold: true, fontSize: 10.5, color: MUTED, charSpacing: 1 });
  });
  rows.forEach((r, i) => {
    let by = y + i * (rh + 0.12);
    s.addShape("roundRect", { x: 0.6, y: by, w: 12.1, h: rh, rectRadius: 0.06, fill: { color: i % 2 === 0 ? ICE : WHITE } });
    s.addShape("roundRect", { x: colX[0] + 0.15, y: by + rh / 2 - 0.14, w: 0.28, h: 0.28, rectRadius: 0.14, fill: { color: r[4] } });
    s.addText(r[0], { x: colX[0] + 0.5, y: by, w: colW[0] - 0.5, h: rh, valign: "middle", fontFace: FONT_BODY, bold: true, fontSize: 12.5, color: NAVY });
    s.addText(r[1], { x: colX[1], y: by, w: colW[1] - 0.2, h: rh, valign: "middle", fontFace: FONT_BODY, fontSize: 11, color: MUTED });
    s.addText(r[2], { x: colX[2], y: by, w: colW[2] - 0.2, h: rh, valign: "middle", fontFace: FONT_BODY, fontSize: 11, color: NAVY });
    s.addText(r[3], { x: colX[3], y: by, w: colW[3] - 0.2, h: rh, valign: "middle", fontFace: FONT_BODY, fontSize: 11, italic: true, color: MUTED });
  });

  footer(s, 8, "Think9 Pulse — Track 5 Submission");
}

// ---------- Slide 9: POC ----------
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  sectionTag(s, "Proof of Concept");
  title(s, "What I actually built — a working, runnable pipeline");

  s.addImage({ path: "/home/claude/think9-pulse/data/chart_spike.png", x: 0.6, y: 2.05, w: 6.2, h: 2.9 });
  s.addImage({ path: "/home/claude/think9-pulse/data/chart_categories.png", x: 6.95, y: 2.05, w: 5.75, h: 2.9 });

  const stats = [
    ["1,069", "synthetic feedback rows scored, across 5 brands / 35 days"],
    ["87.7%", "keyword-classifier accuracy vs. ground truth (POC-only; production uses a fine-tuned/LLM classifier)"],
    ["Day 27", "injected packaging-defect spike began — flagged by the anomaly detector within the same window"],
  ];
  let cw = 3.9, gx = 0.25, sy = 5.2;
  stats.forEach((st, i) => {
    let bx = 0.6 + i * (cw + gx);
    s.addShape("roundRect", { x: bx, y: sy, w: cw, h: 1.5, rectRadius: 0.08, fill: { color: NAVY } });
    s.addText(st[0], { x: bx + 0.25, y: sy + 0.15, w: cw - 0.5, h: 0.6, fontFace: FONT_HEAD, bold: true, fontSize: 26, color: CORAL });
    s.addText(st[1], { x: bx + 0.25, y: sy + 0.75, w: cw - 0.5, h: 0.65, fontFace: FONT_BODY, fontSize: 10, color: ICE, lineSpacingMultiple: 1.2 });
  });

  footer(s, 9, "Think9 Pulse — Track 5 Submission  ·  Code + Streamlit dashboard included in submission repo");
}

// ---------- Slide 10: Tech stack ----------
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  sectionTag(s, "Implementation");
  title(s, "Tech stack");

  const stack = [
    ["Ingestion", "Brand API connectors, n8n/Airbyte for low-code sources, S3/GCS raw landing zone"],
    ["Orchestration", "Python + FastAPI microservices, Airflow/Celery for scheduling, LangGraph/CrewAI for agent orchestration"],
    ["NLP / ML", "Fine-tuned classifier (or LLM w/ structured output), sentence-transformers embeddings, HDBSCAN clustering, IsolationForest anomaly detection"],
    ["Storage", "PostgreSQL for structured data, pgvector/Pinecone for embeddings"],
    ["Alerting", "Slack API, SendGrid email, Jira/Notion webhook for auto-ticketing"],
    ["Dashboard", "Streamlit for MVP (this POC) → React admin panel at scale"],
  ];
  let cols = 2, cw = 5.95, ch = 1.35, gx = 0.2, gy = 0.2, startX = 0.6, startY = 2.15;
  stack.forEach((row, i) => {
    let r = Math.floor(i / cols), c = i % cols;
    let bx = startX + c * (cw + gx), by = startY + r * (ch + gy);
    s.addShape("roundRect", { x: bx, y: by, w: cw, h: ch, rectRadius: 0.07, fill: { color: ICE } });
    s.addText(row[0], { x: bx + 0.25, y: by + 0.12, w: cw - 0.5, h: 0.35, fontFace: FONT_BODY, bold: true, fontSize: 13, color: CORAL });
    s.addText(row[1], { x: bx + 0.25, y: by + 0.48, w: cw - 0.5, h: 0.8, fontFace: FONT_BODY, fontSize: 10.5, color: NAVY, lineSpacingMultiple: 1.2 });
  });

  footer(s, 10, "Think9 Pulse — Track 5 Submission");
}

// ---------- Slide 11: 30-day roadmap ----------
{
  let s = pres.addSlide();
  s.background = { color: WHITE };
  sectionTag(s, "Implementation Plan");
  title(s, "30-day roadmap to an MVP");

  const weeks = [
    ["Week 1", "Foundation", "Connectors for 2-3 pilot brands (reviews + support chat), unified schema, zero-shot/keyword category classifier live"],
    ["Week 2", "Severity & Alerts", "Severity scoring, safety-keyword rules, Slack alert integration, first version of the dashboard"],
    ["Week 3", "Intelligence", "Anomaly/spike detection per brand-category, embedding clustering for root-cause grouping, human review UI"],
    ["Week 4", "Scale & Pilot", "Expand to more brands, classifier feedback loop, tie into institutional memory store, pilot with 2 real brand teams"],
  ];
  let n = 4, boxW = 2.85, gap = 0.25, totalW = n * boxW + (n - 1) * gap;
  let startX = (PW - totalW) / 2, y = 2.5, h = 3.6;

  s.addShape("line", { x: startX + boxW / 2, y: y - 0.35, w: totalW - boxW, h: 0, line: { color: ICE, width: 3 } });

  weeks.forEach((w, i) => {
    let bx = startX + i * (boxW + gap);
    s.addShape("roundRect", { x: bx + boxW / 2 - 0.22, y: y - 0.57, w: 0.44, h: 0.44, rectRadius: 0.22, fill: { color: CORAL } });
    s.addText(String(i + 1), { x: bx + boxW / 2 - 0.22, y: y - 0.57, w: 0.44, h: 0.44, align: "center", valign: "middle", bold: true, color: WHITE, fontSize: 14, fontFace: FONT_BODY });

    s.addShape("roundRect", { x: bx, y, w: boxW, h, rectRadius: 0.08, fill: { color: NAVY } });
    s.addText(w[0], { x: bx + 0.2, y: y + 0.2, w: boxW - 0.4, h: 0.35, fontFace: FONT_BODY, bold: true, fontSize: 12, color: CORAL, charSpacing: 1 });
    s.addText(w[1], { x: bx + 0.2, y: y + 0.55, w: boxW - 0.4, h: 0.5, fontFace: FONT_HEAD, bold: true, fontSize: 16, color: WHITE });
    s.addText(w[2], { x: bx + 0.2, y: y + 1.15, w: boxW - 0.4, h: 2.3, fontFace: FONT_BODY, fontSize: 10.5, color: "9DB1CC", lineSpacingMultiple: 1.3 });
  });

  footer(s, 11, "Think9 Pulse — Track 5 Submission");
}

// ---------- Slide 12: Closing ----------
{
  let s = pres.addSlide();
  s.background = { color: NAVY };
  s.addText("30+ BRANDS. ONE INTELLIGENCE LAYER.", {
    x: 0.8, y: 1.5, w: 11.5, h: 0.6, fontFace: FONT_BODY, bold: true, fontSize: 14, color: CORAL, charSpacing: 2,
  });
  s.addText("Built once. Deployed everywhere.", {
    x: 0.8, y: 2.1, w: 11.5, h: 1.1, fontFace: FONT_HEAD, bold: true, fontSize: 42, color: WHITE,
  });

  const closing = [
    "Shared infra amortizes the build cost ~30x — every new brand plugs into existing pipeline, storage, and alerting, not a rebuild",
    "Brand-specific severity rules and category taxonomies stay pluggable per brand, without forking the core system",
    "Feeds directly into the Track 3 'Think9 Brain' — every resolved issue becomes institutional memory for faster decisions next time",
  ];
  s.addText(closing.map(t => ({ text: t, options: { bullet: { code: "2192" }, color: ICE, breakLine: true, paraSpaceAfter: 14 } })),
    { x: 0.8, y: 3.5, w: 10.8, h: 2.4, fontFace: FONT_BODY, fontSize: 14.5, lineSpacingMultiple: 1.3 });

  s.addText("Thank you — happy to walk through the live POC.", {
    x: 0.8, y: 6.55, w: 8, h: 0.4, fontFace: FONT_BODY, fontSize: 12, color: MUTED,
  });
}

pres.writeFile({ fileName: "/home/claude/think9-pulse/Think9_Pulse_Pitch_Deck.pptx" }).then(() => {
  console.log("Deck written.");
});
