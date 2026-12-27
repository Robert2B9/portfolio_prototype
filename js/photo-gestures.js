/* Zoom and swipe in the photo viewer.
   Not zoomed: drag or swipe sideways for the next or previous photo.
   Zoomed: drag to look around. Zoom with the wheel, a pinch, a double-click or the buttons.
   step(1) and step(-1) show the next and previous photo; onZoom(z) reports the zoom level. */
function photoGestures(stage, { step, onZoom }) {
  const img = stage.querySelector("img"), MAX = 4;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fingers = new Map();
  let z = 1, x = 0, y = 0, swipe = 0;

  function draw(animate) {
    const mx = Math.max(0, (img.offsetWidth * z - stage.clientWidth) / 2), my = Math.max(0, (img.offsetHeight * z - stage.clientHeight) / 2);
    x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y)); // never drag the photo out of view
    img.style.transition = animate && !calm ? "transform .18s ease-out" : "none";
    img.style.transform = z === 1 ? `translateX(${swipe}px)` : `translate(${x}px, ${y}px) scale(${z})`;
    stage.classList.toggle("zoomed", z > 1);
    onZoom(z);
  }
  /* Zoom so that the point under the pointer stays where it is. Points are measured from the middle of the stage. */
  function zoomTo(next, px = 0, py = 0, animate = true) {
    next = Math.max(1, Math.min(MAX, next)); if (next < 1.02) next = 1;
    x = px - (px - x) * next / z; y = py - (py - y) * next / z; z = next; swipe = 0;
    draw(animate);
  }
  const at = e => { const r = stage.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; };

  stage.addEventListener("pointerdown", e => { if (e.button) return; e.preventDefault(); fingers.set(e.pointerId, at(e)); stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", e => {
    if (!fingers.has(e.pointerId)) return;
    const was = fingers.get(e.pointerId), now = at(e); fingers.set(e.pointerId, now);
    if (fingers.size === 2) {                                        // pinch
      const other = [...fingers].find(p => p[0] !== e.pointerId)[1], gap = p => Math.hypot(p[0] - other[0], p[1] - other[1]);
      zoomTo(z * gap(now) / Math.max(1, gap(was)), (now[0] + other[0]) / 2, (now[1] + other[1]) / 2, false);
    } else if (z > 1) { x += now[0] - was[0]; y += now[1] - was[1]; draw(false); }
    else { swipe += now[0] - was[0]; draw(false); }
  });
  const lift = e => {
    if (!fingers.delete(e.pointerId) || fingers.size) return;
    if (z === 1 && Math.abs(swipe) > 60 && e.type === "pointerup") return step(swipe < 0 ? 1 : -1);
    if (swipe) { swipe = 0; draw(true); }                            // not far enough: slide back
  };
  stage.addEventListener("pointerup", lift);
  stage.addEventListener("pointercancel", lift);
  stage.addEventListener("dblclick", e => z > 1 ? zoomTo(1) : zoomTo(2.5, ...at(e)));
  stage.addEventListener("wheel", e => { e.preventDefault(); zoomTo(z * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 32 : 1) * .0018), ...at(e), false); }, { passive: false });

  return { by: k => zoomTo(z * k), reset: () => zoomTo(1) };
}
