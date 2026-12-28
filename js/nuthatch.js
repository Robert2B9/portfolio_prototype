/* The nuthatch scrollbar.
   A nuthatch climbs a pole at the right edge of a scrolling area. It shows how far down the page you are,
   and turns head first in the direction you scroll, the way real nuthatches climb.

   The area still scrolls natively (wheel, keys, touch pads), so this only draws the position and adds the
   two things a normal scrollbar does with the mouse: drag the handle, and click the pole to move one screen.

   On phones the whole page scrolls instead of the area, so there the bird follows the page.

   scroller: the element that scrolls. perch: the empty element that holds the pole and the bird. */
function nuthatch(scroller, perch) {
  const ART = `<svg viewBox="0 0 64 120" aria-hidden="true"><g transform="matrix(0 -1 1 0 0 120)" stroke-linejoin="round"><path fill="none" stroke="var(--leg,#a5876b)" stroke-width="3.6" stroke-linecap="round" d="M52 52L49 62M49 62H42M49 62H55M70 51L69 62M69 62H62M69 62H75"/><path fill="var(--belly,#f6f1e4)" d="M14 19C13 28 18 34 27 38C34 50 54 58 78 51L100 42L66 26L34 14Z"/><path fill="var(--flank)" d="M46 53C62 59 76 54.500 86 49.500L102 41.500L74 38C64 42 54 47 46 53Z"/><path fill="var(--bird,#7ba0c4)" d="M13 14C14 3 27 -1 37 5C43 9 46 13 53 15C68 18 82 24 97 30L119 34.500Q120.500 38 118 41.500L97 42.500C78 42 62 38 50 30C40 23 26 17 13 14Z"/><path fill="var(--wing,#4f7396)" d="M52 24C68 24 90 31 109 38C94 43 68 42 55 33Z"/><path fill="#14202c" d="M12.500 11.500C21 8.500 34 11 50 24.500C38 23.500 24 20.500 12.500 17Z"/><path fill="var(--bill,#93a3b1)" d="M13.500 11L.5 12.500L13.500 18Z"/><circle cx="24" cy="13" r="2.200" fill="#fff"/></g></svg>`;
  perch.innerHTML = `<div class="pole"></div><div class="bird">${ART}</div>`;
  const bird = perch.querySelector(".bird");
  const phone = matchMedia("(max-width: 860px)");                         // the same limit as the phone layout in style.css
  const area = () => phone.matches ? document.scrollingElement : scroller;
  let last = area().scrollTop, drag = null;

  const range = () => area().scrollHeight - area().clientHeight;          // how far the content can scroll
  const travel = () => perch.clientHeight - bird.offsetHeight;            // how far the bird can climb

  function draw() {
    const r = range();
    perch.classList.toggle("off", r <= 1);                                // nothing to scroll: no scrollbar
    if (r <= 1) { last = 0; bird.classList.remove("up"); return; }
    const top = area().scrollTop;
    if (Math.abs(top - last) >= 1) bird.classList.toggle("up", top < last);
    if (top < 1) bird.classList.remove("up");                             // at either end, face the only way you can go
    else if (top >= r - 1) bird.classList.add("up");
    last = top;
    const y = Math.max(0, Math.min(1, top / r)) * travel();
    bird.style.setProperty("--y", y + "px");
    bird.style.setProperty("--hop", -Math.abs(Math.sin(y / 9)) * 3 + "px"); // small hops away from the pole
  }

  bird.addEventListener("pointerdown", e => {
    if (e.button) return;
    e.preventDefault(); e.stopPropagation();
    drag = { y: e.clientY, top: area().scrollTop };
    bird.setPointerCapture(e.pointerId); bird.classList.add("held");
  });
  bird.addEventListener("pointermove", e => {
    if (drag) area().scrollTop = drag.top + (e.clientY - drag.y) / Math.max(1, travel()) * range();
  });
  const drop = () => { drag = null; bird.classList.remove("held"); };
  bird.addEventListener("pointerup", drop);
  bird.addEventListener("pointercancel", drop);

  perch.addEventListener("pointerdown", e => {
    if (e.button) return;
    e.preventDefault();
    const b = bird.getBoundingClientRect(), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollBy({ top: (e.clientY < b.top ? -0.9 : 0.9) * scroller.clientHeight, behavior: calm ? "auto" : "smooth" });
  });
  perch.addEventListener("wheel", e => {                                  // the pole is beside the content, so pass the wheel on
    e.preventDefault(); scroller.scrollTop += e.deltaY * (e.deltaMode === 1 ? 32 : 1);
  }, { passive: false });

  scroller.addEventListener("scroll", draw, { passive: true });
  addEventListener("scroll", draw, { passive: true });                    // phones
  addEventListener("resize", draw);
  phone.addEventListener("change", () => { last = area().scrollTop; draw(); });
  scroller.addEventListener("load", draw, true);                          // a picture finished loading
  new MutationObserver(() => requestAnimationFrame(draw)).observe(scroller, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "style"] });
  new ResizeObserver(draw).observe(scroller);
  draw();
}
