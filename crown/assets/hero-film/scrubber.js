export function clamp(v, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

export function computeScrubProgress(sectionTop, sectionHeight, viewportHeight) {
  const scrollable = Math.max(1, sectionHeight - viewportHeight);
  return clamp(-sectionTop / scrollable, 0, 1);
}

export function progressToFrameIndex(progress, frameCount) {
  if (frameCount <= 1) return 0;
  return clamp(Math.round(clamp(progress, 0, 1) * (frameCount - 1)), 0, frameCount - 1);
}

export function getActiveBeatIndex(progress, thresholds = [0.25, 0.54, 0.8]) {
  const p = clamp(progress, 0, 1);
  for (let i = 0; i < thresholds.length; i++) {
    if (p < thresholds[i]) return i;
  }
  return thresholds.length;
}

export function resizeCanvasForDpr(canvas, maxDpr = 2) {
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return false;
  const nextW = Math.round(rect.width * dpr);
  const nextH = Math.round(rect.height * dpr);
  if (canvas.width !== nextW || canvas.height !== nextH) {
    canvas.width = nextW;
    canvas.height = nextH;
    return true;
  }
  return false;
}

export function drawCoverFrame(ctx, canvas, img, anchorX = 0.68, anchorY = 0.5) {
  if (!img || !img.naturalWidth || !canvas.width || !canvas.height) return;
  const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  const dx = (canvas.width - dw) * anchorX;
  const dy = (canvas.height - dh) * anchorY;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, dx, dy, dw, dh);
}
