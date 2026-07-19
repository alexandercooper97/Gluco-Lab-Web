/* GlucoLab — lógica de la aplicación (sin servidor: todo ocurre en el navegador) */
"use strict";

/* ------------------------------------------------ definición de campos --- */
const STEPS = [
  {
    nameKey: "b1", chip: "01",
    fields: [
      { key: "pname", type: "text", optional: true },
      { key: "pid", type: "text", optional: true },
      { key: "pregnancies", type: "number", min: 0, max: 20, step: 1 },
      { key: "age", type: "number", min: 1, max: 120, step: 1 }
    ]
  },
  {
    nameKey: "b2", chip: "02",
    fields: [
      { key: "glucose", type: "number", min: 0, max: 300, step: 1 },
      { key: "bp", type: "number", min: 0, max: 200, step: 1 },
      { key: "insulin", type: "number", min: 0, max: 900, step: 1 },
      { key: "dpf", type: "number", min: 0, max: 3, step: 0.01 }
    ]
  },
  {
    nameKey: "b3", chip: "03",
    fields: [
      { key: "skin", type: "number", min: 0, max: 100, step: 1 },
      { key: "bmi", type: "number", min: 0, max: 70, step: 0.1 }
    ]
  }
];
/* Orden que espera el modelo: [preg, glucose, bp, skin, insulin, bmi, dpf, age] */
const MODEL_ORDER = ["pregnancies", "glucose", "bp", "skin", "insulin", "bmi", "dpf", "age"];

/* -------------------------------------------- almacenamiento con respaldo - */
const store = (() => {
  let mem = {}, ok = false;
  try { const k = "__gl_test__"; localStorage.setItem(k, "1"); localStorage.removeItem(k); ok = true; } catch (_) {}
  return {
    get(key, fb) { try { const v = ok ? localStorage.getItem(key) : mem[key]; return v == null ? fb : JSON.parse(v); } catch (_) { return fb; } },
    set(key, val) { const v = JSON.stringify(val); try { if (ok) localStorage.setItem(key, v); else mem[key] = v; } catch (_) { mem[key] = v; } }
  };
})();

/* ----------------------------------------------------------------- estado - */
const state = {
  lang: store.get("gl_lang", (navigator.language || "es").slice(0, 2)),
  theme: store.get("gl_theme", "dark"),
  step: 0,
  values: {},
  lastResult: null,
  history: store.get("gl_history", [])
};
if (!LANGS[state.lang]) state.lang = "es";

const $ = (id) => document.getElementById(id);
const t = (k, vars) => tr(k, state.lang, vars);

/* ------------------------------------------------------------------- tema - */
function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  $("iconSun").style.display = state.theme === "dark" ? "" : "none";
  $("iconMoon").style.display = state.theme === "light" ? "" : "none";
  store.set("gl_theme", state.theme);
}
$("themeBtn").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; applyTheme(); });

/* ----------------------------------------------------------------- idioma - */
const langSel = $("langSelect");
for (const code in LANGS) { const o = document.createElement("option"); o.value = code; o.textContent = LANGS[code]; langSel.appendChild(o); }
langSel.value = state.lang;
langSel.addEventListener("change", () => {
  state.lang = langSel.value; store.set("gl_lang", state.lang);
  document.documentElement.lang = state.lang;
  renderChrome(); renderStep(null);
  if (state.lastResult) renderResult(state.lastResult, false);
  renderHistory();
});

/* --------------------------------------------------- textos fijos (chrome) */
function renderChrome() {
  $("sysStatus").textContent = " " + t("sys" in I18N ? "sys" : "nav_eval"); // fallback
  $("sysStatus").textContent = " SISTEMA ACTIVO";
  $("sysModel").textContent = "MODELO: SVM · DATOS: PIMA · PARÁMETROS: 08";
  $("tabEval").textContent = t("nav_eval");
  $("tabHistory").textContent = t("nav_history");
  $("themeBtn").setAttribute("aria-label", t("theme"));
  $("slabEyebrow").textContent = "GLUCOLAB · " + t("tag");
  const title = t("title");
  const parts = title.split(" ");
  $("slabTitle").innerHTML = parts[0] + ' <span class="glow">' + parts.slice(1).join(" ") + "</span>";
  $("slabSub").textContent = t("subtitle");
  $("disclaimerTxt").innerHTML = "⚕ <b>GLUCOLAB</b> — " + t("disclaimer");
  $("histTitle").textContent = t("hist_title");
  $("histSub").textContent = t("hist_sub");
  $("clearAllBtn").textContent = t("clear_all");
  $("pdfBtnTxt").textContent = t("pdf_btn");
  $("newEvalBtn").textContent = t("new_eval");
  $("resTitle").textContent = t("res_title");
  $("probaLbl").textContent = t("confidence");
  $("adviceTitle").textContent = "◆ " + t("advice_title");
  $("savedNote").textContent = t("saved_note");
}

/* ------------------------------------------------------ cambio de páginas - */
function showPage(name, animClass) {
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("visible", "anim-right", "anim-left", "anim-up"));
  const el = $("page-" + name);
  el.classList.add("visible");
  if (animClass) { void el.offsetWidth; el.classList.add(animClass); }
  $("tabEval").classList.toggle("active", name !== "history");
  $("tabHistory").classList.toggle("active", name === "history");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
$("tabEval").addEventListener("click", () => showPage("form", "anim-left"));
$("tabHistory").addEventListener("click", () => { renderHistory(); showPage("history", "anim-right"); });

/* ------------------------------------------------------- render del paso -- */
function renderStep(direction) {
  const stepDef = STEPS[state.step];
  $("stepChip").textContent = stepDef.chip;
  $("stepName").textContent = t(stepDef.nameKey);
  $("stepCount").textContent = t("step_of", { a: state.step + 1, b: STEPS.length });
  $("stepAlert").classList.remove("show");

  for (let i = 0; i < 3; i++) {
    const beat = $("beat" + i);
    beat.classList.toggle("done", i < state.step);
    beat.classList.toggle("current", i === state.step);
  }

  const grid = $("fieldsGrid");
  grid.innerHTML = "";
  for (const f of stepDef.fields) {
    const wrap = document.createElement("div");
    wrap.className = "field"; wrap.dataset.key = f.key;

    const label = document.createElement("label");
    label.setAttribute("for", "f_" + f.key);
    label.textContent = t(f.key);
    if (f.optional) { const o = document.createElement("span"); o.className = "opt"; o.textContent = " (" + t("optional") + ")"; label.appendChild(o); }
    wrap.appendChild(label);

    const input = document.createElement("input");
    input.type = f.type;
    input.id = "f_" + f.key;
    if (f.type === "number") {
      input.min = f.min; input.max = f.max; input.step = f.step;
      input.inputMode = "decimal"; input.placeholder = f.min + " – " + f.max;
    } else { input.maxLength = 80; input.autocomplete = "off"; }
    input.value = state.values[f.key] != null ? state.values[f.key] : "";
    if (state.values[f.key] == null) state.values[f.key] = input.value;
    input.addEventListener("input", () => { state.values[f.key] = input.value; if (wrap.classList.contains("invalid")) validateField(f, wrap, input); });
    wrap.appendChild(input);

    const err = document.createElement("div"); err.className = "err"; wrap.appendChild(err);
    grid.appendChild(wrap);
  }

  $("backBtn").textContent = t("back");
  $("backBtn").style.visibility = state.step === 0 ? "hidden" : "visible";
  $("nextBtn").textContent = state.step === STEPS.length - 1 ? t("btn") : t("next") + " →";

  if (direction) {
    const panel = document.querySelector("#page-form .panel");
    panel.classList.remove("anim-right", "anim-left");
    void panel.offsetWidth;
    panel.classList.add(direction === "fwd" ? "anim-right" : "anim-left");
  }
}

/* -------------------------------------------------------------- validación */
function validateField(f, wrap, input) {
  let msg = "";
  if (f.type === "number") {
    const v = input.value.trim();
    if (v === "") msg = t("err_required");
    else { const n = Number(v.replace(",", ".")); if (!isFinite(n) || n < f.min || n > f.max) msg = t("err_range", { min: f.min, max: f.max }); }
  }
  wrap.classList.toggle("invalid", !!msg);
  wrap.querySelector(".err").textContent = msg;
  return !msg;
}
function validateStep() {
  let firstBad = null;
  for (const f of STEPS[state.step].fields) {
    if (f.optional) continue;
    const wrap = document.querySelector('.field[data-key="' + f.key + '"]');
    const input = $("f_" + f.key);
    if (!validateField(f, wrap, input) && !firstBad) firstBad = input;
  }
  if (firstBad) { const a = $("stepAlert"); a.textContent = t("err_step"); a.classList.add("show"); firstBad.focus(); return false; }
  return true;
}

/* ------------------------------------------------------- navegación wizard */
$("backBtn").addEventListener("click", () => { if (state.step > 0) { state.step--; renderStep("back"); } });
$("clinicalForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateStep()) return;
  if (state.step < STEPS.length - 1) { state.step++; renderStep("fwd"); }
  else runAnalysis();
});

/* --------------------------------------------------------------- análisis */
function riskLevel(conf, pos) {
  // el nivel combina la predicción dura con la confianza calibrada
  if (conf < 0.35) return { key: "risk_low", cls: "risk-low", css: "--ok" };
  if (conf < 0.65) return { key: "risk_mod", cls: "risk-mod", css: "--warn" };
  return { key: "risk_high", cls: "risk-high", css: "--danger" };
}

function runAnalysis() {
  const num = (k) => Number(String(state.values[k]).replace(",", "."));
  const x = MODEL_ORDER.map(num);
  const { prediction, confidence, decision } = GLUCO_MODEL.predict(x);
  const vals = Object.fromEntries(MODEL_ORDER.map((k, i) => [k, x[i]]));

  const record = {
    id: Date.now(), ts: new Date().toISOString(), lang: state.lang,
    name: (state.values.pname || "").trim(), pid: (state.values.pid || "").trim(),
    inputs: vals, prediction, confidence, decision,
    advice: buildAdvice(vals, prediction, state.lang)
  };
  state.history.unshift(record);
  if (state.history.length > 200) state.history.length = 200;
  store.set("gl_history", state.history);
  state.lastResult = record;

  renderResult(record, true);
  showPage("result", "anim-up");
}

/* ------------------------------------------------------- render resultado - */
const GAUGE_LEN = Math.PI * 120;

function renderResult(rec, animate) {
  const pos = rec.prediction === 1;
  const conf = rec.confidence;
  const lvl = riskLevel(conf, pos);
  const color = getComputedStyle(document.documentElement).getPropertyValue(lvl.css).trim();

  $("resWho").textContent = [rec.name || t("hist_anon"), rec.pid].filter(Boolean).join(" · ");

  const fill = $("gaugeFill");
  fill.setAttribute("stroke", color);
  fill.setAttribute("stroke-dasharray", GAUGE_LEN);
  if (animate) { fill.style.transition = "none"; fill.setAttribute("stroke-dashoffset", GAUGE_LEN); void fill.getBoundingClientRect(); fill.style.transition = ""; }
  requestAnimationFrame(() => fill.setAttribute("stroke-dashoffset", GAUGE_LEN * (1 - conf)));

  const gv = $("gaugeValue"); gv.setAttribute("fill", color);
  animateNumber(gv, conf * 100, animate);
  $("gaugeCap").textContent = t("confidence");
  const badge = $("riskBadge"); badge.className = "risk-badge " + lvl.cls; badge.textContent = t(lvl.key);

  const verdict = $("verdict"); verdict.className = "verdict " + (pos ? "pos" : "neg");
  $("verdictTitle").textContent = (pos ? "▲ " : "＋ ") + t(pos ? "pos_t" : "neg_t");
  $("verdictBody").textContent = t(pos ? "pos_b" : "neg_b");

  $("probaPct").textContent = (conf * 100).toFixed(1) + "%";
  const bar = $("probaFill");
  if (animate) { bar.style.transition = "none"; bar.style.width = "0%"; void bar.offsetWidth; bar.style.transition = ""; }
  requestAnimationFrame(() => { bar.style.width = (conf * 100).toFixed(1) + "%"; });

  const ul = $("adviceList"); ul.innerHTML = "";
  for (const tip of rec.advice) { const li = document.createElement("li"); li.textContent = tip; ul.appendChild(li); }
}

function animateNumber(el, target, animate) {
  if (!animate || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) { el.textContent = target.toFixed(1) + "%"; return; }
  const t0 = performance.now(), dur = 900;
  (function frame(now) { const k = Math.min(1, (now - t0) / dur); const e = 1 - Math.pow(1 - k, 3); el.textContent = (target * e).toFixed(1) + "%"; if (k < 1) requestAnimationFrame(frame); })(t0);
}

$("newEvalBtn").addEventListener("click", () => { state.values = {}; state.step = 0; renderStep(null); showPage("form", "anim-left"); });

/* --------------------------------------------------------------- historial - */
function fmtDate(iso) {
  const d = new Date(iso), l = state.lang === "qu" ? "es" : state.lang;
  return d.toLocaleDateString(l, { year: "numeric", month: "2-digit", day: "2-digit" }) + " " + d.toLocaleTimeString(l, { hour: "2-digit", minute: "2-digit" });
}

function renderHistory() {
  const list = $("histList"), empty = $("histEmpty");
  list.innerHTML = "";
  empty.textContent = t("hist_empty");
  empty.style.display = state.history.length ? "none" : "";
  $("clearAllBtn").style.display = state.history.length ? "" : "none";

  for (const rec of state.history) {
    const lvl = riskLevel(rec.confidence, rec.prediction === 1);
    const li = document.createElement("li"); li.className = "hist-item";

    const info = document.createElement("div"); info.className = "info";
    const nm = document.createElement("div"); nm.className = "name"; nm.textContent = rec.name || t("hist_anon");
    const meta = document.createElement("div"); meta.className = "meta"; meta.textContent = [fmtDate(rec.ts), rec.pid].filter(Boolean).join(" · ");
    info.append(nm, meta);

    const conf = document.createElement("div"); conf.className = "conf"; conf.textContent = (rec.confidence * 100).toFixed(1) + "%";
    const badge = document.createElement("span"); badge.className = "risk-badge " + lvl.cls; badge.textContent = t(lvl.key);

    const btns = document.createElement("div"); btns.className = "btns";
    const pdfB = document.createElement("button"); pdfB.className = "btn btn-ghost"; pdfB.textContent = "PDF";
    pdfB.addEventListener("click", () => exportPDF(rec));
    const delB = document.createElement("button"); delB.className = "btn btn-danger"; delB.textContent = t("delete");
    delB.addEventListener("click", () => { if (!confirm(t("confirm_del"))) return; state.history = state.history.filter((r) => r.id !== rec.id); store.set("gl_history", state.history); renderHistory(); });
    btns.append(pdfB, delB);

    li.append(info, conf, badge, btns);
    list.appendChild(li);
  }
}
$("clearAllBtn").addEventListener("click", () => { if (!confirm(t("confirm_clear"))) return; state.history = []; store.set("gl_history", state.history); renderHistory(); });

/* ------------------------------------------------------------ exportar PDF */
/* jsPDF usa fuentes Latin-1: reemplaza símbolos fuera de ese rango. */
function pdfSafe(s) {
  return String(s)
    .replace(/≥/g, ">=").replace(/≤/g, "<=")
    .replace(/μ/g, "u").replace(/·/g, "-")
    .replace(/[₂²]/g, "2").replace(/[–—]/g, "-")
    .replace(/[""]/g, '"').replace(/['']/g, "'");
}

function paramRows(rec) {
  const units = {
    pregnancies: "", age: "", glucose: "mg/dL", bp: "mm Hg",
    insulin: "uU/mL", dpf: "", skin: "mm", bmi: "kg/m2"
  };
  return MODEL_ORDER.map((k) => {
    const raw = rec.inputs[k];
    const val = (k === "dpf" || k === "bmi") ? raw.toFixed(2) : String(raw);
    return [t(k).replace(/\s*\([^)]*\)/, ""), val + (units[k] ? " " + units[k] : ""), REF[k] || "—"];
  });
}

function exportPDF(rec) {
  if (!window.jspdf || !window.jspdf.jsPDF) { alert(t("pdf_err")); return; }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const W = 210, M = 18;
  let y = 0;

  // Encabezado tipo laboratorio
  doc.setFillColor(20, 24, 29);
  doc.rect(0, 0, W, 26, "F");
  // cruz de neón simplificada
  doc.setFillColor(0, 229, 255);
  doc.rect(M, 7, 3, 12, "F");
  doc.rect(M - 4.5, 11.5, 12, 3, "F");
  doc.setTextColor(0, 229, 255);
  doc.setFont("helvetica", "bold"); doc.setFontSize(15);
  doc.text("GLUCOLAB", M + 12, 12);
  doc.setTextColor(180, 200, 210);
  doc.setFont("helvetica", "normal"); doc.setFontSize(8);
  doc.text(pdfSafe(t("tag")), M + 12, 19);

  y = 40;
  doc.setTextColor(20, 30, 40);
  doc.setFont("helvetica", "bold"); doc.setFontSize(13);
  doc.text(pdfSafe(t("pdf_report")), M, y); y += 9;

  doc.setFontSize(10); doc.setFont("helvetica", "normal"); doc.setTextColor(70, 85, 100);
  doc.text(pdfSafe(t("pdf_date") + ": " + fmtDate(rec.ts)), M, y); y += 6;
  doc.text(pdfSafe(t("pdf_patient") + ": " + (rec.name || t("hist_anon"))), M, y); y += 6;
  if (rec.pid) { doc.text(pdfSafe(t("pdf_doc") + ": " + rec.pid), M, y); y += 6; }
  y += 4;

  // Tabla de parámetros (3 columnas)
  const cX = M + 2, cVal = 108, cRef = 158;
  doc.setFillColor(0, 229, 255);
  doc.rect(M, y - 4.5, W - 2 * M, 7, "F");
  doc.setFont("helvetica", "bold"); doc.setTextColor(20, 24, 29); doc.setFontSize(9);
  doc.text(pdfSafe(t("pdf_param").toUpperCase()), cX, y);
  doc.text(pdfSafe(t("pdf_val").toUpperCase()), cVal, y);
  doc.text(pdfSafe(t("pdf_ref").toUpperCase()), cRef, y);
  y += 7;

  doc.setFont("helvetica", "normal"); doc.setTextColor(40, 55, 70);
  doc.setDrawColor(210, 220, 228); doc.setLineWidth(0.2);
  for (const [label, val, ref] of paramRows(rec)) {
    doc.text(doc.splitTextToSize(pdfSafe(label), cVal - cX - 4), cX, y);
    doc.text(pdfSafe(val), cVal, y);
    doc.text(pdfSafe(ref), cRef, y);
    y += 6.6;
    doc.line(M, y - 4.6, W - M, y - 4.6);
  }
  y += 6;

  // Resultado
  const pos = rec.prediction === 1;
  const [r, g, b] = pos ? [214, 58, 88] : [0, 144, 168];
  doc.setDrawColor(r, g, b); doc.setLineWidth(1.2);
  doc.line(M, y - 2, M, y + 16);
  doc.setFont("helvetica", "bold"); doc.setFontSize(11); doc.setTextColor(r, g, b);
  doc.text(pdfSafe(t(pos ? "pos_t" : "neg_t")), M + 5, y + 2);
  doc.setFont("helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(40, 55, 70);
  doc.text(pdfSafe(t("confidence") + ": " + (rec.confidence * 100).toFixed(1) + " %"), M + 5, y + 9);
  y += 18;

  // Barra de confianza
  const barW = W - 2 * M - 5;
  doc.setFillColor(232, 238, 241); doc.rect(M + 5, y, barW, 5, "F");
  doc.setFillColor(r, g, b); doc.rect(M + 5, y, Math.max(4, barW * rec.confidence), 5, "F");
  y += 14;

  // Recomendación
  doc.setFont("helvetica", "bold"); doc.setFontSize(10.5); doc.setTextColor(0, 120, 140);
  doc.text(pdfSafe(t("pdf_advice")), M, y); y += 6;
  doc.setFont("helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(45, 58, 70);
  for (const tip of rec.advice) {
    const lines = doc.splitTextToSize(pdfSafe("-  " + tip), W - 2 * M);
    if (y + lines.length * 5 > 262) break;
    doc.text(lines, M, y); y += lines.length * 5 + 1.5;
  }

  // Descargo
  doc.setFont("helvetica", "italic"); doc.setFontSize(7.5); doc.setTextColor(120, 130, 140);
  doc.text(doc.splitTextToSize(pdfSafe(t("disclaimer")), W - 2 * M), M, 274);
  doc.setFont("helvetica", "normal");
  doc.text("GlucoLab · " + new Date().getFullYear(), M, 290);
  doc.text("1 / 1", W - M, 290, { align: "right" });

  const fname = "glucolab_" + (rec.name ? rec.name.replace(/[^\p{L}\p{N}]+/gu, "-").toLowerCase() + "_" : "") + rec.ts.slice(0, 10) + ".pdf";
  doc.save(fname);
}
$("pdfBtn").addEventListener("click", () => { if (state.lastResult) exportPDF(state.lastResult); });

/* ------------------------------------------------------------------ inicio */
document.documentElement.lang = state.lang;
applyTheme();
renderChrome();
renderStep(null);
renderHistory();
