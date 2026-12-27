const STYLES = {
  "deep-curly": { name: "Deep Curly", len: 20, den: 180, price: 365, salon: 660, img: "assets/deep-curly.webp", copy: "Defined spring curls that bounce back with water alone, paired with an invisible pre-plucked hairline." },
  "bone-straight": { name: "Bone Straight", len: 22, den: 180, price: 345, salon: 620, img: "assets/bone-straight.webp", copy: "Silky raw strands pressed mirror-flat with an undetectable HD Swiss lace middle part." },
  "blunt-bob": { name: "Blunt Short Bob", len: 12, den: 150, price: 285, salon: 510, img: "assets/blunt-bob.webp", copy: "Chin-skimming precision bob cut to stay sharp without glue or heavy styling product." },
  "body-wave": { name: "Body Wave", len: 22, den: 180, price: 355, salon: 640, img: "assets/body-wave.webp", copy: "Sculpted soft S-waves with natural movement and a breathable everyday glueless dome cap." },
  "kinky-straight": { name: "Kinky Straight", len: 20, den: 180, price: 375, salon: 690, img: "assets/kinky-straight.webp", copy: "Natural blown-out silk-press texture that blends cleanly with textured hairlines." },
  "loose-deep-wave": { name: "Loose Deep Wave", len: 24, den: 200, price: 445, salon: 790, img: "assets/loose-deep-wave.webp", copy: "Cascading water-wave fullness at plush density with bleached knots and elastic nape security." },
};

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentKey = "deep-curly";

const spotImg = document.getElementById("spot-img");
const spotTitle = document.getElementById("spot-title");
const spotCopy = document.getElementById("spot-copy");
const spotLen = document.getElementById("spot-len");
const spotDen = document.getElementById("spot-den");
const spotPrice = document.getElementById("spot-price");
const spotSalon = document.getElementById("spot-salon");
const vStyle = document.getElementById("v-style");
const vLength = document.getElementById("v-length");
const vDensity = document.getElementById("v-density");
const vPart = document.getElementById("v-part");
const vCap = document.getElementById("v-cap");
const vNote = document.getElementById("v-note");
const vTotal = document.getElementById("v-total");
const vSalonRef = document.getElementById("v-salon-ref");
const vStatus = document.getElementById("v-status");

function calcPrice(key) {
  const s = STYLES[key];
  const l = Number(vLength.value);
  const d = Number(vDensity.value);
  const ld = Math.max(-30, Math.min(40, (l - s.len) * 5));
  const dd = d === 200 && s.den < 200 ? 25 : d === 150 && s.den > 150 ? -15 : 0;
  return Math.max(285, Math.min(445, s.price + ld + dd));
}

function updateSpotlight(key) {
  currentKey = key;
  const s = STYLES[key];
  spotImg.src = s.img;
  spotImg.alt = `Black woman wearing Effortless ${s.name} glueless wig.`;
  spotTitle.textContent = s.name;
  spotCopy.textContent = s.copy;
  spotLen.textContent = `${s.len}"`;
  spotDen.textContent = `${s.den}%`;
  spotPrice.textContent = `£${s.price}`;
  spotSalon.textContent = `£${s.salon}`;
  document.querySelectorAll(".point-tab").forEach((b) => {
    const active = b.dataset.style === key;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-selected", String(active));
  });
}

function syncSelector(resetDefaults = false) {
  const s = STYLES[vStyle.value];
  if (resetDefaults) {
    vLength.value = String(s.len);
    vDensity.value = String(s.den);
  }
  const total = calcPrice(vStyle.value);
  const diff = total - s.price;
  const deltaStr = diff > 0 ? ` (base £${s.price} + £${diff} custom)` : diff < 0 ? ` (base £${s.price} - £${Math.abs(diff)})` : "";
  vTotal.textContent = `£${total}`;
  vSalonRef.textContent = `vs £${s.salon} UK salon equivalent${deltaStr}`;
  vStatus.textContent = `Configured ${s.name} · ${vLength.value}" · ${vDensity.value}% · ${vCap.value} cap · ${vPart.value} (£${total}${deltaStr}).`;
}

document.querySelectorAll(".point-tab").forEach((btn) => {
  btn.addEventListener("click", () => { updateSpotlight(btn.dataset.style); document.getElementById("spot-title")?.scrollIntoView({ behavior: "auto", block: "nearest" }); });
});

document.getElementById("spot-load-btn").addEventListener("click", () => {
  vStyle.value = currentKey;
  syncSelector(true);
  document.getElementById("selector").scrollIntoView({ behavior: "auto" });
});

vStyle.addEventListener("change", () => syncSelector(true));
[vLength, vDensity, vPart, vCap].forEach((el) => el.addEventListener("change", () => syncSelector(false)));

const savedBrief = [];
const vBriefBox = document.getElementById("v-brief-box");
const vBriefList = document.getElementById("v-brief-list");
const vBriefTotal = document.getElementById("v-brief-total");

function renderSavedBrief() {
  const cntEl = document.getElementById("v-brief-count");
  if (cntEl) cntEl.textContent = String(savedBrief.length);
  const sum = savedBrief.reduce((a, b) => a + b.total, 0);
  if (vBriefTotal) vBriefTotal.textContent = `£${sum} (${savedBrief.length} ${savedBrief.length === 1 ? "unit" : "units"})`;
  if (vBriefList) {
    vBriefList.innerHTML = "";
    savedBrief.forEach((it, idx) => {
      const li = document.createElement("li");
      li.style.display = "flex";
      li.style.justifyContent = "space-between";
      li.style.alignItems = "center";
      li.style.gap = "0.5rem";
      const sp = document.createElement("span");
      sp.textContent = `${it.name} · ${it.len}" · ${it.den}% · ${it.cap} cap · ${it.part}${it.note ? " · " + it.note : ""} — £${it.total}`;
      const rm = document.createElement("button");
      rm.type = "button";
      rm.className = "vbtn vbtn--outline vbtn--sm";
      rm.textContent = "Remove";
      rm.addEventListener("click", () => { savedBrief.splice(idx, 1); renderSavedBrief(); vStatus.textContent = `Removed ${it.name} from local brief.`; });
      li.append(sp, rm);
      vBriefList.append(li);
    });
  }
  if (vBriefBox) {
    vBriefBox.hidden = savedBrief.length === 0;
    if (!vBriefBox.hidden) vBriefBox.scrollIntoView({ behavior: "auto", block: "nearest" });
  }
}

document.getElementById("inline-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const s = STYLES[vStyle.value];
  const total = calcPrice(vStyle.value);
  const noteText = vNote.value.trim();
  savedBrief.push({ name: s.name, len: vLength.value, den: vDensity.value, part: vPart.value, cap: vCap.value, note: noteText, total });
  renderSavedBrief();
  vStatus.textContent = `Saved ${s.name} (${vLength.value}", ${vDensity.value}%, ${vPart.value}${noteText ? ", " + noteText : ""}) at £${total} to your local brief.`;
});

document.getElementById("v-clear-btn")?.addEventListener("click", () => {
  savedBrief.length = 0;
  renderSavedBrief();
  vStatus.textContent = "Cleared local stylist brief.";
});

document.getElementById("v-copy-btn")?.addEventListener("click", async () => {
  const txt = savedBrief.map((it) => `${it.name} (${it.len}", ${it.den}%, ${it.part}) £${it.total}`).join(" | ");
  try { await navigator.clipboard.writeText(txt); vStatus.textContent = "Copied local stylist brief to clipboard."; }
  catch { vStatus.textContent = `Stylist brief ready: ${txt}`; }
});

document.getElementById("v-restore-btn").addEventListener("click", () => {
  vStyle.value = "deep-curly";
  vPart.value = "Middle Part";
  vCap.value = "Medium";
  vNote.value = "";
  syncSelector(true);
  vStatus.textContent = "Restored Deep Curly base unit (£365 working price).";
});

/* Scroll choreography: connector bar + cosine wave strip */
const waveHost = document.getElementById("velour-wave-cells");
const connectorLine = document.getElementById("velour-connector-line");
const CELLS = 18;
const cells = [];
for (let i = 0; i < CELLS; i++) {
  const c = document.createElement("span");
  c.className = "velour-cell";
  waveHost.append(c);
  cells.push(c);
}

let raf = null;
function onFrame() {
  raf = null;
  const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.min(1, Math.max(0, window.scrollY / maxY));
  if (connectorLine) {
    connectorLine.style.transform = `scaleX(${reduced ? 1 : (0.15 + p * 0.85).toFixed(4)})`;
  }
  if (!reduced) {
    for (let i = 0; i < CELLS; i++) {
      const pos = (i + 1) / CELLS;
      const crest = Math.pow(Math.cos(((pos - p) * Math.PI) / 1.5), 32);
      cells[i].style.transform = `scaleY(${(1 + crest * 2.6).toFixed(3)})`;
    }
  }
}
function queue() { if (raf == null) raf = requestAnimationFrame(onFrame); }
window.addEventListener("scroll", queue, { passive: true });
window.addEventListener("resize", queue, { passive: true });
onFrame();

if (!reduced) {
  document.querySelectorAll(".v-card").forEach((card) => {
    card.addEventListener("pointermove", (ev) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${((ev.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty("--my", `${((ev.clientY - r.top) / r.height) * 100}%`);
    });
  });
}

const laceImg = document.getElementById("lace-macro-img");
const lw = document.getElementById("loupe-warm");
const ld = document.getElementById("loupe-day");
if (laceImg && lw && ld) {
  lw.addEventListener("click", () => { laceImg.classList.remove("is-daylight"); lw.classList.add("is-active"); lw.setAttribute("aria-pressed", "true"); ld.classList.remove("is-active"); ld.setAttribute("aria-pressed", "false"); });
  ld.addEventListener("click", () => { laceImg.classList.add("is-daylight"); ld.classList.add("is-active"); ld.setAttribute("aria-pressed", "true"); lw.classList.remove("is-active"); lw.setAttribute("aria-pressed", "false"); });
}

syncSelector(true);
