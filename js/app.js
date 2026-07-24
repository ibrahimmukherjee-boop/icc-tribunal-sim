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

function renderCharges() {
  const el = document.getElementById("charges-list");
  el.innerHTML = state.evidence.accused
    .map(
      (a) => `
    <h3>${a.name}</h3>
    <div class="muted">${a.role}</div>
    ${a.charges_sim.map((c) => `<div class="charge">${c}</div>`).join("")}
    <h3>Public record hooks</h3>
    ${a.public_record_hooks
      .map(
        (h) => `<div class="charge"><strong>${h.title}</strong><div class="muted">${h.summary}</div></div>`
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
      <div class="scrutiny-label">⚠ Adversarial scrutiny · ${beat.scrutiny.label}</div>
      <div class="tags">${(beat.scrutiny.tags || [])
        .map((t) => `<span class="tag">${t.replaceAll("_", " ")}</span>`)
        .join("")}</div>
      <div>${beat.scrutiny.analysis}</div>`;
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
        <div class="muted">Scrutiny: ${ex.scrutiny}</div>`;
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

  if (beat.verdict) {
    document.getElementById("verdict-banner").classList.add("show");
    state.tribunal.setConvictionMode(true);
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

function jumpVerdict() {
  const i = state.beats.findIndex((b) => b.verdict);
  if (i >= 0) {
    state.index = i;
    showBeat();
  }
}

window.addEventListener("DOMContentLoaded", async () => {
  state.tribunal = createTribunal(document.getElementById("canvas-wrap"));
  await load();

  document.getElementById("btn-enter").addEventListener("click", () => {
    document.getElementById("intro-modal").classList.add("hidden");
    showBeat();
  });
  document.getElementById("btn-next").addEventListener("click", next);
  document.getElementById("btn-prev").addEventListener("click", prev);
  document.getElementById("btn-verdict").addEventListener("click", jumpVerdict);

  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      next();
    }
    if (e.key === "ArrowLeft") prev();
  });
});
