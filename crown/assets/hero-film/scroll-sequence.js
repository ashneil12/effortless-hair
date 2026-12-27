// Include scroll-sequence.css and load this module once per page. The poster
// remains the accessible image, even when the decorative canvas covers it.
import {
  clamp, computeScrubProgress, progressToFrameIndex, resizeCanvasForDpr, drawCoverFrame,
} from "./scrubber.js";

const instances = new WeakMap();

export function mountScrollSequence(section) {
  if (instances.has(section)) return instances.get(section);

  const sticky = section.querySelector(":scope > .scroll-sequence__sticky");
  const poster = sticky?.querySelector(":scope > img");
  const canvas = sticky?.querySelector(":scope > canvas");
  const count = Number(section.dataset.count);
  if (!poster || !canvas || !Number.isSafeInteger(count) || count < 2) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const base = (section.dataset.frames || "frames/").replace(/\/?$/, "/");
  const detailBase = section.dataset["frames-4k"]?.trim();
  const anchor = Number(section.dataset.anchorX);
  const anchorX = Number.isFinite(anchor) ? clamp(anchor) : 0.68;
  const last = count - 1;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const { connection, deviceMemory } = window.navigator;
  const constrained = connection?.saveData || deviceMemory <= 4 || window.innerWidth < 768;
  const concurrency = constrained ? 2 : 4;
  const radius = constrained ? 3 : 7;
  const loaded = new Map();
  const pending = new Map();
  const failed = new Set();
  const failedDetail = new Set();

  let progress, previousTime, lastDrawn, raf;
  let detailTimer, detailImage;
  let direction = 1;
  let active = !window.IntersectionObserver;
  let destroyed = false;

  function requestPaint() {
    if (active && !destroyed && raf == null) raf = requestAnimationFrame(paint);
  }

  function filename(index) {
    return "frame_" + String(index + 1).padStart(3, "0") + ".webp";
  }

  // The optional detail tier never enters the prefetch window. A browser
  // without connection hints still has to finish all base requests first.
  function canSharpen() {
    if (!detailBase || !active || destroyed || pending.size || window.innerWidth < 1024 ||
        window.navigator.userAgentData?.mobile || deviceMemory <= 4 ||
        canvas.width * canvas.height <= 1920 * 1080 ||
        connection?.saveData || connection?.downlink < 5 ||
        (connection?.effectiveType && connection.effectiveType !== "4g")) return false;
    const rect = canvas.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  function cancelDetail() {
    if (detailTimer != null) window.clearTimeout(detailTimer);
    detailTimer = undefined;
    if (detailImage) {
      detailImage.onload = detailImage.onerror = null;
      detailImage.removeAttribute("src");
      detailImage = undefined;
    }
  }

  function invalidate() {
    cancelDetail();
    requestPaint();
  }

  function scheduleDetail(index) {
    if (detailTimer != null || detailImage || failedDetail.has(index) ||
        section.dataset.quality === "4k" || !canSharpen()) return;
    detailTimer = window.setTimeout(() => {
      detailTimer = undefined;
      if (index !== lastDrawn || !canSharpen()) return;
      const image = new Image();
      detailImage = image;
      image.decoding = "async";
      image.fetchPriority = "low";
      image.onload = image.onerror = () => {
        if (image !== detailImage) return;
        detailImage = undefined;
        if (!image.naturalWidth) failedDetail.add(index);
        else if (index === lastDrawn && canSharpen()) {
          drawCoverFrame(ctx, canvas, image, anchorX);
          section.dataset.quality = "4k";
        }
      };
      image.src = detailBase.replace(/\/?$/, "/") + filename(index);
    }, 250);
  }

  function load(index) {
    const image = new Image();
    pending.set(index, image);
    image.decoding = "async";
    image.onload = image.onerror = () => {
      pending.delete(index);
      if (image.naturalWidth) {
        if (active) loaded.set(index, image);
      } else {
        failed.add(index);
      }
      // A nearest-frame substitute must be replaced even after scroll stops.
      requestPaint();
    };
    image.src = base + filename(index);
  }

  function prepareFrames(desired, target) {
    // The HTML poster requests frame zero. Prioritize the opposite endpoint,
    // then what is visible and where the scroll is heading. Never queue a film.
    const wanted = new Set([0, last]);
    if (!reduced.matches) {
      wanted.add(desired);
      wanted.add(target);
      for (let i = 1; i <= radius; i++) {
        wanted.add(clamp(desired + direction * i, 0, last));
        wanted.add(clamp(desired - direction * i, 0, last));
      }
    }
    for (const index of loaded.keys()) {
      if (!wanted.has(index) && (index !== lastDrawn || reduced.matches)) loaded.delete(index);
    }
    for (const index of wanted) {
      if (pending.size >= concurrency) break;
      if (index && !loaded.has(index) && !pending.has(index) && !failed.has(index)) load(index);
    }
  }

  function paint(time) {
    raf = null;
    if (!active || destroyed) return;
    const rect = section.getBoundingClientRect();
    const target = computeScrubProgress(rect.top, rect.height, sticky.getBoundingClientRect().height);
    if (reduced.matches) {
      progress = 0;
    } else if (previousTime == null) {
      progress = target; // Initial load, restored scroll position or re-entry.
    } else {
      // Time spent idle before the scroll event isn't animation time.
      const elapsed = (time - previousTime) / 1000;
      const dt = elapsed > 0.1 ? 1 / 60 : elapsed;
      if (target !== progress) direction = Math.sign(target - progress);
      progress += (target - progress) * (1 - Math.exp(-22 * dt));
      if (Math.abs(target - progress) < 0.08 / count) progress = target;
      else requestPaint();
    }
    previousTime = time;
    const value = String(progress);
    if (section.dataset.progress !== value) {
      section.dataset.progress = value;
      section.style.setProperty("--sequence-progress", value);
    }

    const desired = progressToFrameIndex(progress, count);
    prepareFrames(desired, progressToFrameIndex(target, count));
    if (poster.naturalWidth) loaded.set(0, poster);
    if (resizeCanvasForDpr(canvas, 2)) lastDrawn = undefined;

    let nearest;
    for (const index of loaded.keys()) {
      if (nearest == null || Math.abs(index - desired) < Math.abs(nearest - desired)) nearest = index;
    }
    if (nearest == null) return;
    // Avoid flashing the end image while the browser is still loading the poster.
    if (!desired && nearest && !poster.complete) return;
    if (nearest !== lastDrawn) {
      cancelDetail();
      drawCoverFrame(ctx, canvas, loaded.get(nearest), anchorX);
      lastDrawn = nearest;
      section.dataset.frame = String(nearest + 1);
      section.dataset.quality = "1080p";
      section.dataset.ready = "true";
    }
    if (nearest === desired && (reduced.matches || progress === target)) scheduleDetail(desired);
    else cancelDetail();
  }

  section.style.setProperty("--sequence-anchor-x", anchorX * 100 + "%");
  section.dataset.mounted = "true";
  canvas.setAttribute("aria-hidden", "true");
  poster.addEventListener("load", requestPaint);
  poster.addEventListener("error", requestPaint);
  reduced.addEventListener("change", invalidate);
  connection?.addEventListener?.("change", invalidate);
  window.addEventListener("scroll", invalidate, { passive: true });
  window.addEventListener("resize", invalidate);

  const resize = window.ResizeObserver && new ResizeObserver(invalidate);
  resize?.observe(canvas);
  resize?.observe(section);
  const visibility = window.IntersectionObserver && new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    previousTime = undefined;
    if (active) requestPaint();
    else {
      cancelDetail();
      // Keep the last painted frame available while reloading on re-entry.
      for (const index of loaded.keys()) {
        if (index !== lastDrawn) loaded.delete(index);
      }
    }
  }, { rootMargin: "300px 0px" });
  visibility?.observe(section);
  requestPaint();

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    cancelDetail();
    if (raf != null) cancelAnimationFrame(raf);
    visibility?.disconnect();
    resize?.disconnect();
    window.removeEventListener("scroll", invalidate);
    window.removeEventListener("resize", invalidate);
    reduced.removeEventListener("change", invalidate);
    connection?.removeEventListener?.("change", invalidate);
    poster.removeEventListener("load", requestPaint);
    poster.removeEventListener("error", requestPaint);
    for (const image of pending.values()) image.onload = image.onerror = null;
    pending.clear();
    loaded.clear();
    for (const key of ["mounted", "ready", "frame", "progress", "quality"]) delete section.dataset[key];
    section.style.removeProperty("--sequence-anchor-x");
    section.style.removeProperty("--sequence-progress");
    instances.delete(section);
  }
  instances.set(section, destroy);
  return destroy;
}

if (typeof document !== "undefined") {
  document.querySelectorAll("[data-scroll-sequence]").forEach(mountScrollSequence);
}
