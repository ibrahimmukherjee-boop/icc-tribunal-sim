import { createTribunal } from "./scene.js";

const SPEAKER_LABELS = {
  judge: "Judge",
  prosecution: "Prosecution",
  defense: "Defense Counsel",
  netanyahu: "Benjamin Netanyahu",
  smotrich: "Bezalel Smotrich",
  "ben-gvir": "Itamar Ben-Gvir",
};

const state = {
  evidence: null,
  script: null,
  beats: [],
  index: 0,
  tribunal: null,
};

async function load() {
  const [evidence, script] = await Promise.all([
    fetch("./data/evidence.json").then((r) => r.json()),
    fetch("./data/script.json").then((r) => r.json()),
  ]);
  state.evidence = evidence;
  state.script = script;
  state.beats = script.phases.flatMap((p) =>
    p.beats.map((b) => ({ ...b, phase: p.label, phaseId: p.id }))
  );
  renderEvidenceRail();
  renderDocs();
  renderCharges();
}

function renderEvidenceRail() {
  const el = document.getElementById("evidence-list");
  el.innerHTML = state.evidence.exhibits
    .map(
      (ex) => `
    <div class="charge" data-ex="${ex.id}">
      <strong class="mono">${ex.id}</strong> · ${ex.title}
      <div class="muted">${ex.claim}</div>
    </div>`
    )
    .join("");
}

function renderDocs() {
  const el = document.getElementById("docs-list");
  const docs = state.evidence.genocide_documentation || [];
  el.innerHTML = docs
    .map(
      (d) => `
    <a class="doc-link" href="${d.url}" target="_blank" rel="noopener">
      <strong>${d.name}</strong>
      <span class="mono">${d.kind}</span>
      <span class="muted">${d.note}</span>
    </a>`
    )
    .join("");
}

function renderCharges() {
  const el = document.getElementById("charges-list");
  el.innerHTML = state.evidence.accused
    .map(
      (a) => `
    <h3>${a.name}</h3>
    <div class="muted">${a.role}</div>
    ${a.charges_sim.map((c) => `<div class="charge">${c}</div>`).join("")}
    <h3>Record</h3>
    ${a.public_record_hooks
      .map(
        (h) => `<div class="charge"><strong>${h.title}</strong><div class="muted">${h.summary}</div>
        ${(h.sources || []).map((s) => `<div><a class="inline-link" href="${s}" target="_blank" rel="noopener">${s.replace(/^https?:\/\//, "").slice(0, 48)}</a></div>`).join("")}
        </div>`
      )
      .join("")}`
    )
    .join("");
}

function scrutinyClass(tags = []) {
  if (tags.includes("hide_behind_gaps")) return "gap";
  if (tags.includes("spin") || tags.includes("obfuscation")) return "spin";
  return "";
}

function linkList(urls = []) {
  if (!urls.length) return "";
  return `<div class="refutes"><span class="mono">Refuted by</span>${urls
    .map(
      (u) =>
        `<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\//, "").replace(/\/$/, "").slice(0, 56)}</a>`
    )
    .join("")}</div>`;
}

function showBeat() {
  const beat = state.beats[state.index];
  if (!beat) return;

  document.getElementById("phase-label").textContent = beat.phase;
  document.getElementById("speaker-label").textContent =
    SPEAKER_LABELS[beat.speaker] || beat.speaker;
  document.getElementById("dialogue-text").textContent = beat.text;

  const box = document.getElementById("scrutiny-box");
  if (beat.scrutiny) {
    box.hidden = false;
    box.className = `scrutiny ${scrutinyClass(beat.scrutiny.tags)}`;
    box.innerHTML = `
      <div class="scrutiny-label">Fact check · ${beat.scrutiny.label}</div>
      <div class="tags">${(beat.scrutiny.tags || [])
        .map((t) => `<span class="tag">${t.replaceAll("_", " ")}</span>`)
        .join("")}</div>
      <div>${beat.scrutiny.analysis}</div>
      ${linkList(beat.scrutiny.refutes_with || [])}`;
  } else {
    box.hidden = true;
    box.innerHTML = "";
  }

  const exBox = document.getElementById("active-exhibit");
  if (beat.exhibit) {
    const ex = state.evidence.exhibits.find((e) => e.id === beat.exhibit);
    if (ex) {
      exBox.hidden = false;
      exBox.innerHTML = `
        <strong>${ex.id} · ${ex.title}</strong>
        <div>${ex.claim}</div>
        <div class="muted" style="margin-top:0.4rem">Expected spin: ${ex.rebuttal_spin}</div>
        <div class="muted">Court response: ${ex.scrutiny}</div>
        ${linkList(ex.docs || [])}`;
      document.querySelectorAll("[data-ex]").forEach((n) => {
        n.style.outline = n.getAttribute("data-ex") === ex.id ? "1px solid #e8d2a0" : "none";
      });
    }
  } else {
    exBox.hidden = true;
  }

  const pct = ((state.index + 1) / state.beats.length) * 100;
  document.getElementById("progress-bar").style.width = `${pct}%`;
  document.getElementById("step-count").textContent = `${state.index + 1} / ${state.beats.length}`;

  state.tribunal.setCamera(beat.camera || "wide");
  state.tribunal.setSpeaker(beat.speaker);

  const banner = document.getElementById("verdict-banner");
  if (beat.verdict) {
    banner.hidden = false;
    banner.classList.add("show");
    state.tribunal.setConvictionMode(true);
  } else {
    banner.hidden = true;
    banner.classList.remove("show");
    state.tribunal.setConvictionMode(false);
  }

  document.getElementById("btn-prev").disabled = state.index === 0;
  document.getElementById("btn-next").disabled = state.index >= state.beats.length - 1;
}

function next() {
  if (state.index < state.beats.length - 1) {
    state.index += 1;
    showBeat();
  }
}
function prev() {
  if (state.index > 0) {
    state.index -= 1;
    showBeat();
  }
}

window.addEventListener("DOMContentLoaded", async () => {
  state.tribunal = createTribunal(document.getElementById("canvas-wrap"));
  await load();

  const banner = document.getElementById("verdict-banner");
  banner.hidden = true;
  banner.classList.remove("show");

  document.getElementById("btn-enter").addEventListener("click", () => {
    document.getElementById("intro-modal").classList.add("hidden");
    showBeat();
  });
  document.getElementById("btn-next").addEventListener("click", next);
  document.getElementById("btn-prev").addEventListener("click", prev);

  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      next();
    }
    if (e.key === "ArrowLeft") prev();
  });
});
