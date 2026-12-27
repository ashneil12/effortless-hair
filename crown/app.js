const CROWN_UNITS = {
  "loose-deep-wave": { name: "Loose Deep Wave", len: 24, den: 200, price: 445, salon: 790 },
  "bone-straight": { name: "Bone Straight", len: 22, den: 180, price: 345, salon: 620 },
  "blunt-bob": { name: "Blunt Short Bob", len: 12, den: 150, price: 285, salon: 510 },
  "deep-curly": { name: "Deep Curly", len: 20, den: 180, price: 365, salon: 660 },
  "body-wave": { name: "Body Wave", len: 22, den: 180, price: 355, salon: 640 },
  "kinky-straight": { name: "Kinky Straight", len: 20, den: 180, price: 375, salon: 690 },
};

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeKey = "loose-deep-wave";
const docketItems = [];

const nameEl = document.getElementById("c-unit-name");
const salonEl = document.getElementById("c-salon-comp");
const totalEl = document.getElementById("c-total");
const lenSel = document.getElementById("c-length");
const denSel = document.getElementById("c-density");
const capSel = document.getElementById("c-cap");
const partSel = document.getElementById("c-part");
const noteIn = document.getElementById("c-note");
const statusEl = document.getElementById("c-status");
const briefBox = document.getElementById("c-brief");
const briefList = document.getElementById("c-brief-list");
const briefTotal = document.getElementById("c-brief-total");

function calc(u) {
  const ld = Math.max(-30, Math.min(40, (Number(lenSel.value) - u.len) * 5));
  const dd = Number(denSel.value) === 200 && u.den < 200 ? 25 : Number(denSel.value) === 150 && u.den > 150 ? -15 : 0;
  return Math.max(285, Math.min(445, u.price + ld + dd));
}

function syncDocket(resetDefaults = false) {
  const u = CROWN_UNITS[activeKey];
  if (resetDefaults) {
    lenSel.value = String(u.len);
    denSel.value = String(u.den);
  }
  const p = calc(u);
  const thumb = document.getElementById("c-unit-thumb");
  if (thumb) { thumb.src = `assets/${activeKey}.webp`; thumb.alt = `Selected ${u.name} base wig preview`; }
  nameEl.textContent = u.name;
  salonEl.textContent = `£${u.salon} UK salon equivalent · Direct working price`;
  totalEl.textContent = `£${p}`;
  statusEl.textContent = `Itemised ${u.name} · ${lenSel.value}" · ${denSel.value}% · ${capSel.value} cap · ${partSel.value} (£${p} working price).`;
}

function renderDocket() {
  const cnt = document.getElementById("c-docket-count");
  if (cnt) cnt.textContent = String(docketItems.length);
  const sum = docketItems.reduce((a, b) => a + b.price, 0);
  briefTotal.textContent = `£${sum} (${docketItems.length} ${docketItems.length === 1 ? "unit" : "units"})`;
  briefList.innerHTML = "";
  docketItems.forEach((it, idx) => {
    const li = document.createElement("li");
    li.style.display = "flex"; li.style.justifyContent = "space-between"; li.style.alignItems = "center"; li.style.gap = "0.5rem";
    const sp = document.createElement("span");
    sp.textContent = `${it.name} · ${it.len}" · ${it.den}% · ${it.cap} cap · ${it.part}${it.note ? " · " + it.note : ""} — £${it.price}`;
    const rm = document.createElement("button");
    rm.type = "button"; rm.className = "cbtn cbtn--ghost cbtn--sm"; rm.textContent = "Remove";
    rm.addEventListener("click", () => { docketItems.splice(idx, 1); renderDocket(); statusEl.textContent = `Removed ${it.name} from stylist docket.`; });
    li.append(sp, rm);
    briefList.append(li);
  });
  briefBox.hidden = docketItems.length === 0;
  if (!briefBox.hidden) briefBox.scrollIntoView({ behavior: "auto", block: "nearest" });
}

document.querySelectorAll('input[name="crown-unit"]').forEach((rad) => {
  rad.addEventListener("change", () => {
    activeKey = rad.value;
    syncDocket(true);
  });
});

document.querySelectorAll("[data-select-radio]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.selectRadio;
    const rad = document.getElementById(`rad-${key}`);
    if (rad) {
      rad.checked = true;
      activeKey = key;
      syncDocket(true);
      document.getElementById("docket").scrollIntoView({ behavior: "auto" });
    }
  });
});

[lenSel, denSel, capSel, partSel].forEach((s) => s.addEventListener("change", () => syncDocket(false)));

document.getElementById("crown-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const u = CROWN_UNITS[activeKey];
  const p = calc(u);
  docketItems.push({ name: u.name, len: lenSel.value, den: denSel.value, cap: capSel.value, part: partSel.value, note: noteIn.value.trim(), price: p });
  renderDocket();
  statusEl.textContent = `Saved ${u.name} (£${p}) to your local stylist docket.`;
});

document.getElementById("c-reset-btn").addEventListener("click", () => {
  activeKey = "loose-deep-wave";
  const r = document.getElementById("rad-loose-deep-wave");
  if (r) r.checked = true;
  capSel.value = "Medium";
  partSel.value = "Middle Part";
  noteIn.value = "";
  syncDocket(true);
  statusEl.textContent = "Restored Loose Deep Wave base unit (£445 working price).";
});

document.getElementById("c-clear-btn").addEventListener("click", () => {
  docketItems.length = 0;
  renderDocket();
  statusEl.textContent = "Cleared saved stylist docket.";
});
document.getElementById("c-copy-btn").addEventListener("click", async () => {
  const txt = docketItems.map((it) => `${it.name} (${it.len}", ${it.den}%, ${it.part}) £${it.price}`).join(" | ");
  try { await navigator.clipboard.writeText(txt); statusEl.textContent = "Copied stylist docket to clipboard."; }
  catch { statusEl.textContent = `Stylist docket ready: ${txt}`; }
});

/* Scroll choreography */
const progFill = document.getElementById("crown-scroll-bar");
const waveHost = document.getElementById("crown-wave-bars");
const hudLabel = document.getElementById("crown-hud-label");
const heroSec = document.querySelector("[data-scroll-sequence]");
const N = 18;
const bars = [];
if (waveHost) {
  for (let i = 0; i < N; i++) {
    const b = document.createElement("span");
    b.className = "crown-wbar";
    waveHost.append(b);
    bars.push(b);
  }
}

let raf = null;
function tick() {
  raf = null;
  const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.min(1, Math.max(0, window.scrollY / maxY));
  if (progFill) progFill.style.transform = `scaleX(${reduced ? 1 : (0.08 + p * 0.92).toFixed(4)})`;
  if (!reduced && bars.length) {
    for (let i = 0; i < N; i++) {
      const crest = Math.pow(Math.cos((((i + 1) / N - p) * Math.PI) / 1.5), 32);
      bars[i].style.transform = `scaleY(${(1 + crest * 2.5).toFixed(3)})`;
    }
  }
  if (hudLabel && heroSec) {
    hudLabel.textContent = reduced ? "STATIC PORTRAIT" : `HERO ${Math.round(Number(heroSec.dataset.progress || 0) * 100)}%`;
  }
}
function onScroll() { if (raf == null) raf = requestAnimationFrame(tick); }
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll, { passive: true });
tick();

if (!reduced) {
  document.querySelectorAll(".m-card").forEach((card) => {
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

syncDocket(true);
