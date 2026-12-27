/* The handle between the project list and the preview pane.
   Drag it, or use the arrow keys, to share the width differently. Double-click switches between wide and normal.
   The width is remembered on this computer. */
const splitter = (() => {
  const NORMAL = 330, MIN = 250, LIST = 550; // smallest preview and smallest list, in pixels
  let width = NORMAL;
  try { width = +localStorage.getItem("previewWidth") || NORMAL; } catch (e) {}

  return split => {
    const bar = split.querySelector(".splitter");
    const max = () => Math.max(MIN, split.clientWidth - LIST - bar.offsetWidth);
    let drag = null;

    function set(w, save) {
      const now = Math.round(Math.max(MIN, Math.min(max(), w)));
      split.style.setProperty("--pw", now + "px");
      bar.setAttribute("aria-valuemax", max()); bar.setAttribute("aria-valuenow", now);
      if (save) { width = now; try { localStorage.setItem("previewWidth", now); } catch (e) {} }
    }
    const current = () => +bar.getAttribute("aria-valuenow");

    bar.setAttribute("aria-valuemin", MIN);
    set(width);
    bar.addEventListener("pointerdown", e => { if (e.button) return; e.preventDefault(); bar.focus(); drag = { x: e.clientX, w: current() }; bar.setPointerCapture(e.pointerId); });
    bar.addEventListener("pointermove", e => { if (drag) set(drag.w - (e.clientX - drag.x), true); });
    const drop = () => { drag = null; };
    bar.addEventListener("pointerup", drop);
    bar.addEventListener("pointercancel", drop);
    bar.addEventListener("dblclick", () => set(current() > NORMAL + 40 ? NORMAL : max(), true));
    bar.addEventListener("keydown", e => {
      const d = { ArrowLeft: 24, ArrowRight: -24 }[e.key];
      if (d) { e.preventDefault(); set(current() + d, true); }
    });
    new ResizeObserver(() => set(width)).observe(split); // the window changed size: keep both sides usable
  };
})();
