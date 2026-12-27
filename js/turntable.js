/* Turn a 3D model by dragging it.
   There is no 3D engine here: the model is 36 pictures, one for every 10 degrees, and dragging swaps the picture.
   Dragging across the full width is one full turn. The arrow keys and the two buttons do the same thing. */
function turntable(stage, buttons) {
  const N = 36, img = stage.querySelector("img"), hint = stage.querySelector(".hint");
  const src = i => `${stage.dataset.dir}/${String(i).padStart(2, "0")}.jpg`;
  let f = +stage.dataset.start, drag = null, timer = 0;

  const loaded = Array.from({ length: N }, (_, i) => { const m = new Image(); m.src = src(i); return m; }); // load them all, so turning is smooth

  function show(i) {
    f = ((Math.round(i) % N) + N) % N;
    img.src = loaded[f].src;
    stage.setAttribute("aria-valuenow", f * 10);
    stage.setAttribute("aria-valuetext", `Turned ${f * 10} degrees`);
  }
  const touched = () => { hint.classList.add("gone"); clearInterval(timer); };

  stage.addEventListener("pointerdown", e => {
    if (e.button) return;
    touched(); drag = { x: e.clientX, f }; stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", e => { if (drag) show(drag.f - (e.clientX - drag.x) / stage.clientWidth * N); });
  const drop = () => { drag = null; };
  stage.addEventListener("pointerup", drop);
  stage.addEventListener("pointercancel", drop);

  stage.addEventListener("keydown", e => {
    const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
    if (d) { e.preventDefault(); touched(); show(f + d); }
  });
  buttons.forEach(b => b.addEventListener("click", () => {          // 40 degrees per press, in small steps
    touched(); let left = 4; const d = +b.dataset.turn;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return show(f + 4 * d);
    timer = setInterval(() => { show(f + d); if (--left === 0) clearInterval(timer); }, 45);
  }));
}
