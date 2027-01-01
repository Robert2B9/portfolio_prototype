/*
  skill-map.js: the animated skill map on the landing page.

  The skills are normal buttons in the page (left and right column). This file only
  1. draws the branches between them and the card in the middle, as SVG curves, and
  2. shows the evidence for a skill in that card while the visitor points at it or tabs to it.
  There are three layouts, chosen by the width of the map (style.css places the buttons):
  - wide:   two columns with the card in the middle
  - medium: two columns with a small "Skills" node in the middle
  - narrow: one column, where the branches grow downwards like a folder tree (phones)

  root     = the .smap element
  evidence = function (skill key) -> HTML for the card
*/
function skillMap(root, evidence) {
  const svg = root.querySelector("svg"), card = root.querySelector(".smcard"), hub = root.querySelector(".smroot");
  const nodes = [...root.querySelectorAll("[data-node]")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = 0, on = null;

  /* An S-shaped curve from (x1,y1) to (x2,y2) that leaves and arrives horizontally. */
  const curve = (x1, y1, x2, y2) => { const m = (x1 + x2) / 2; return `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`; };

  function draw() {
    const R = root.getBoundingClientRect(), c = (card.offsetParent ? card : hub).getBoundingClientRect();
    if (R.width < 520) { tree(R, c); return; }
    svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
    const cy = R.height / 2; /* the card is centred, so the branches stay put when its height changes */
    let out = "";
    root.querySelectorAll(".smgroup").forEach((g, gi) => {
      const left = !!g.closest(".smleft"), items = [...g.querySelectorAll("[data-node]")].map(b => [b, b.getBoundingClientRect()]);
      const mid = (items[0][1].top + items[items.length - 1][1].bottom) / 2 - R.top;
      const edge = left ? Math.max(...items.map(i => i[1].right)) - R.left : Math.min(...items.map(i => i[1].left)) - R.left;
      const from = (left ? c.left : c.right) - R.left, fork = edge + (from - edge) * .5;
      out += `<path class="trunk" data-g="${gi}" pathLength="1" d="${curve(from, cy, fork, mid)}"/>`;
      items.forEach(([b, r], i) => {
        const x = (left ? r.right : r.left) - R.left, y = r.top + r.height / 2 - R.top;
        out += `<path class="twig" data-g="${gi}" data-for="${b.dataset.node}" pathLength="1" style="--i:${i}" d="${curve(fork, mid, x, y)}"/>`;
      });
    });
    svg.innerHTML = out;
    if (on) light(on);
  }

  /* Narrow layout: one line down from the "Skills" node, a branch to each heading, and from there one to each skill. */
  function tree(R, c) {
    svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
    const x0 = 16, top = c.bottom - R.top, turn = (x, y1, y2, to) => `M${x} ${y1}V${y2 - 12}Q${x} ${y2} ${x + 12} ${y2}H${to}`;
    svg.innerHTML = [...root.querySelectorAll(".smgroup")].map((g, gi) => {
      const h = g.querySelector("h3").getBoundingClientRect(), left = h.left - R.left, x = left + 10;
      return `<path class="trunk" data-g="${gi}" pathLength="1" d="${turn(x0, top, h.top + h.height / 2 - R.top, left - 6)}"/>`
        + [...g.querySelectorAll("[data-node]")].map((b, i) => {
          const r = b.getBoundingClientRect();
          return `<path class="twig" data-g="${gi}" data-for="${b.dataset.node}" pathLength="1" style="--i:${i}" d="${turn(x, h.bottom - R.top + 2, r.top + r.height / 2 - R.top, r.left - R.left)}"/>`;
        }).join("");
    }).join("");
    if (on) light(on);
  }

  function light(key) {
    const twig = svg.querySelector(`[data-for="${CSS.escape(key)}"]`);
    svg.querySelectorAll("path").forEach(p => p.classList.toggle("lit", p === twig || (!!twig && p.classList.contains("trunk") && p.dataset.g === twig.dataset.g)));
    nodes.forEach(n => n.classList.toggle("lit", n.dataset.node === key));
  }

  function show(key) {
    if (on === key) return;
    on = key; light(key);
    card.innerHTML = `<div class="smev">${evidence(key)}</div>`;
  }

  const canHover = matchMedia("(hover: hover)");
  root.addEventListener("mouseover", e => {
    const n = e.target.closest("[data-node]"); if (!n || !canHover.matches) return;
    clearTimeout(timer); timer = setTimeout(() => show(n.dataset.node), 90);
  });
  root.addEventListener("mouseout", e => { if (e.target.closest("[data-node]")) clearTimeout(timer); });
  root.addEventListener("focusin", e => { const n = e.target.closest("[data-node]"); if (n) show(n.dataset.node); });

  /* Grow the branches once when the page opens; afterwards just redraw when the size changes. */
  if (!calm) { root.classList.add("grow"); setTimeout(() => root.classList.remove("grow"), 1900); }
  draw();
  const ro = new ResizeObserver(() => root.isConnected ? draw() : ro.disconnect());
  ro.observe(root);
  if (document.fonts) document.fonts.ready.then(draw);
}
