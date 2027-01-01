/*
  app.js: builds every view from window.PORTFOLIO (content.js).

  How it works, in Java/C# terms:
  - The page is one HTML document. Each "view" (About, Projects, a README...) is a
    function that returns an HTML string; render() picks one based on the URL hash
    (#projects, #p-notice-tuve ...) and puts it in the content pane. It's like a
    router with a switch on the route, where each case returns a view.
  - Because the view lives in the hash, the browser's own Back button works and
    every view has its own link.
  - Clicks are handled by one listener on the whole document ("event delegation"):
    it looks at data-* attributes on what was clicked to decide what to do.
*/
(() => {
  const D = window.PORTFOLIO;
  const $ = s => document.querySelector(s);
  const pane = $("#pane"), nav = $("#nav"), addr = $("#addr");

  /* ---------- Icons (inline SVG, same stroke style everywhere) ---------- */
  const svg = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const I = {
    file: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
    photo: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 16l-5-5-8 8"/>'),
    music: svg('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    down: svg('<path d="M6 9l6 6 6-6"/>'),
    right: svg('<path d="M9 6l6 6-6 6"/>'),
    back: svg('<path d="M15 6l-6 6 6 6"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
    link: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')
  };

  /* Folder icons: one folder shape, with the place's symbol inside it.
     Briefcase, wrench, graduation cap and smiley are from Phosphor Icons (MIT licence);
     the folder with the student cap is drawn for this site. */
  const FOLD = '<path class="fd" d="M216,72H131.31L104,44.69A15.86,15.86,0,0,0,92.69,40H40A16,16,0,0,0,24,56V200.62A15.4,15.4,0,0,0,39.38,216H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72Z"/>';
  const folder = inner => `<svg class="i fo" viewBox="16 32 224 192" aria-hidden="true">${FOLD}${inner}</svg>`;
  Object.assign(I, {
    folder: folder(""),
    me: folder('<g transform="translate(11,18) scale(.91)"><path class="fs" d="M56 211C58 193 82 187 106 182L130 206L156 182C178 187 202 193 204 211Z"/><path class="cw" d="M100 122V148C100 167 113 180 131 180S163 167 163 148V114Z"/><path class="fs" d="M96 148C107 151 113 160 123 158C129 155 135 155 141 158C151 159 156 150 167 145V150C166 172 151 185 131 185S97 172 96 150Z"/><path class="cw" d="M96 137C76 130 72 104 90 91C108 78 146 73 163 84C179 95 179 110 166 118Z"/><path class="fs hl2" d="M98 143C116 123 146 114 170 119C168 128 122 146 98 143Z"/><path class="fs" d="M90 127C104 107 140 97 172 106L174 119C149 113 118 121 97 142Z"/><circle class="cy" cx="121" cy="115" r="6.5"/><path class="ct" d="M94 134L87 166"/><path class="fs hl" d="M80 163H94L99 203H75Z"/></g>'),
    projects: folder('<g class="fs" transform="translate(64,78) scale(.5)"><path d="M152,112a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,112Zm80-40V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56H80V48a24,24,0,0,1,24-24h48a24,24,0,0,1,24,24v8h40A16,16,0,0,1,232,72ZM96,56h64V48a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8Zm120,57.61V72H40v41.61A184,184,0,0,0,128,136,184,184,0,0,0,216,113.61Z"/></g>'),
    skills: folder('<g class="fs" transform="translate(64,78) scale(.5)"><path d="M232,96a72,72,0,0,1-100.94,66L79,222.22c-.12.14-.26.29-.39.42a32,32,0,0,1-45.26-45.26c.14-.13.28-.27.43-.39L94,124.94a72.07,72.07,0,0,1,83.54-98.78,8,8,0,0,1,3.93,13.19L144,80l5.66,26.35L176,112l40.65-37.52a8,8,0,0,1,13.19,3.93A72.6,72.6,0,0,1,232,96Z"/></g>'),
    education: folder('<g class="winter"><path class="ct" d="M94 110C80 112 70 123 66 136"/><circle class="fs" cx="65" cy="141" r="7.5"/><path class="fs so" d="M60 152H71L81 197C72 201 58 201 49 197Z"/><path d="M63 166L61 200M69 166L72 200" fill="none" stroke="var(--fold)" stroke-width="3.5"/><path class="fs so" d="M94 128C83 118 84 103 97 97C120 89 160 88 184 97C200 104 204 118 197 131L194 155C164 143 122 142 95 151Z"/><path d="M90 130C122 118 166 120 201 133" fill="none" stroke="var(--fold)" stroke-width="5"/><circle cx="131" cy="123" r="10" fill="var(--fold)"/><circle class="fs" cx="131" cy="123" r="4.5"/><path class="fs so" d="M96 161C120 151 158 151 187 163C183 172 160 180 135 179C115 178 100 172 96 161Z"/></g><g class="summer"><path class="ct" d="M94 110C80 112 70 123 66 136"/><circle class="fs" cx="65" cy="141" r="7.5"/><path class="fs so" d="M60 152H71L81 197C72 201 58 201 49 197Z"/><path d="M63 166L61 200M69 166L72 200" fill="none" stroke="var(--fold)" stroke-width="3.5"/><path class="cw" d="M95 129C83 118 84 103 97 97C120 89 160 88 184 97C200 104 204 118 196 131Z"/><path class="fs so" d="M95 129C125 119 163 121 195 131L194 155C164 143 122 142 95 151Z"/><circle cx="131" cy="133" r="8.5" fill="var(--fold)"/><path class="fs so" d="M96 161C120 151 158 151 187 163C183 172 160 180 135 179C115 178 100 172 96 161Z"/></g>'),
    /* International alternative for "education": swap the two if the user test shows the cap is not understood. */
    educationGrad: folder('<g class="fs" transform="translate(64,78) scale(.5)"><path d="M176,207.24a119,119,0,0,0,16-7.73V240a8,8,0,0,1-16,0Zm11.76-88.43-56-29.87a8,8,0,0,0-7.52,14.12L171,128l17-9.06Zm64-29.87-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V130.67L171,128l-43,22.93L43.83,106l0,0L25,96,128,41.07,231,96l-18.78,10-.06,0L188,118.94a8,8,0,0,1,4,6.93v73.64a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12Z"/></g>'),
    personal: folder('<g class="fs" transform="translate(64,78) scale(.5)"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM92,96a12,12,0,1,1-12,12A12,12,0,0,1,92,96Zm82.92,60c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8ZM164,120a12,12,0,1,1,12-12A12,12,0,0,1,164,120Z"/></g>')
  });

  /* ---------- Helpers ---------- */
  const T = v => v === "TODO" || v == null ? '<span class="todo">TODO</span>' : v;
  const SN = Object.fromEntries(D.skillList.map(([k, n]) => [k, n]));
  const SX = Object.fromEntries(D.skillList.map(([k, , o]) => [k, (o && o.extra) || []]));
  const uses = k => D.projects.filter(p => p.skills.some(s => s[0] === k));
  const proj = id => D.projects.find(p => p.id === id);
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  /* Optional README section: left out completely while its text is still "TODO". */
  const opt = (h, v) => v && v !== "TODO" ? `<h2>${h}</h2><p>${v}</p>` : "";
  const meta = (l, v) => `<div><b>${l}</b>${T(v)}</div>`;
  const tagBtn = k => `<button class="tag" data-sk="${k}">${SN[k]}</button>`;
  const seeLinks = links => links && links.length
    ? `<p class="see">See: ${links.map(([l, r]) => `<button class="lnk" data-go="${r}">${l}</button>`).join("")}</p>` : "";

  const NAV = [
    ["about", I.me, "Robert Sahlqvist", "About"],
    ["projects", I.projects, "Projects", "Projects"],
    ["skills", I.skills, "Skills", "Skills"],
    ["background", I.education, "Education and experience", "Education"],
    ["personal", I.personal, "Personal", "Personal"]
  ];
  nav.innerHTML = NAV.map(([k, ic, long, short]) =>
    `<button data-go="${k}">${ic}<span class="long">${long}</span><span class="short">${short}</span></button>`).join("");
  $("#back").innerHTML = I.back;

  /* ---------- State ---------- */
  let typeFilter = "All", skf = new Set(), pv = null, gallery = [], gi = 0, navCount = 0;
  let current = null, forward = false; /* current route; true while following a link (not Back) */
  const seen = {};                      /* route -> scroll position when it was last left */

  /* ---------- Address bar (breadcrumb) ---------- */
  function crumbs(list) {
    const n = list.length;
    addr.innerHTML = list.map(([label, route], i) => {
      const early = i < n - 2 || i === 0 ? " early" : "";
      return i < n - 1
        ? `<button class="crumb${early}" data-go="${route}">${label}</button><span class="sep${early}" aria-hidden="true">/</span>`
        : `<span class="cur" aria-current="page">${label}</span>`;
    }).join("");
  }

  /* ---------- Views ---------- */
  const V = {};

  V.about = () => `<div class="prof">
    ${D.person.photo ? `<img class="avatar" src="${D.person.photo.src}" alt="${D.person.photo.alt}" width="170" height="170">` : `<div class="avatar" role="img" aria-label="Photo placeholder"><div>${I.photo}Photo placeholder</div></div>`}
    <div><h1>${D.person.name}</h1><p>${D.person.tagline}</p><p>${T(D.person.overview)}</p>
    <p style="margin-top:20px"><button class="btn outline" data-go="projects">See my projects ${I.right}</button></p></div></div>${mapHTML()}`;

  /* Skill map (js/skill-map.js). Skills with a project look and act like every other skill tag;
     skills that only come from a course have a dashed outline and open Education. */
  const learnedIn = k => D.education.flatMap(e => e.skills.filter(s => s[0] === k || (!s[0] && s[1] === k)).map(s => [e.short || e.name, s[2]]));
  const nodeBtn = k => SN[k]
    ? `<button class="tag" data-node="${k}" ${uses(k).length ? `data-sk="${k}"` : `data-go="${SX[k][0][1]}"`}>${SN[k]}</button>`
    : `<button class="tag course" data-node="${k}" data-go="education">${k}</button>`;
  const mapSide = side => `<div class="sm${side}">${D.skillGroups.filter(g => g.side === side).map(g =>
    `<section class="smgroup"><h3>${g.name}</h3>${g.skills.map(nodeBtn).join("")}</section>`).join("")}</div>`;
  const mapHTML = () => `<h2 class="smh">What I can do, and where I learned it</h2>
    <div class="smwrap"><p class="lead smlead"><span class="mouse">Point at a skill to see where it comes from. Click it to open the projects.</span><span class="touch">Select a skill to open the projects where I used it.</span> Dashed skills come from courses and have no project here.</p><div class="smap" id="smap"><svg aria-hidden="true"></svg><b class="smroot" aria-hidden="true">Skills</b>${mapSide("left")}
      <div class="smcard" aria-live="polite"><div class="smev"><b class="smt">Skills</b><p>${D.skillList.length} skills from ${D.projects.length} projects, and ${D.skillGroups.flatMap(g => g.skills).filter(k => !SN[k]).length} more from my courses.</p></div></div>
      ${mapSide("right")}</div></div>`;
  function evidenceHTML(k) {
    const row = (l, r, how) => `<li><button class="lnk" data-go="${r}">${l}</button>${how ? `<span>${how}</span>` : ""}</li>`;
    const work = uses(k).map(p => row(p.name, "p-" + p.id, p.skills.find(s => s[0] === k)[1])).concat((SX[k] || []).map(x => row(x[0], x[1], x[2])));
    const study = learnedIn(k).flatMap(([prog, course]) => course ? [].concat(course).map(c => row(c, "education", D.courses[c])) : [row(prog, "education", "")]);
    return `<b class="smt">${SN[k] || k}</b>${work.length ? `<h4>Used in</h4><ul>${work.join("")}</ul>` : ""}${study.length ? `<h4>Courses</h4><ul>${study.join("")}</ul>` : ""}`;
  }

  /* Projects: details view with filters and a preview pane */
  const shown = () => D.projects.filter(p =>
    (typeFilter === "All" || p.type === typeFilter) && (!skf.size || p.skills.some(s => skf.has(s[0]))));

  function projectRows() {
    const one = skf.size === 1 ? [...skf][0] : null;
    const head = one ? `How I used ${SN[one]}` : skf.size > 1 ? "Matching skills" : "My role";
    const last = p => {
      if (one) { const e = p.skills.find(s => s[0] === one); return T(e && e[1]); }
      if (skf.size > 1) return p.skills.filter(s => skf.has(s[0])).map(s => SN[s[0]]).join(", ");
      return T(p.role);
    };
    const rows = shown();
    if (!rows.length) return `<p class="lead">No projects match these filters. <button class="lnk" id="skclear2">Clear the filters</button></p>`;
    return `<table><thead><tr><th style="width:32%">Name</th><th>Type</th><th>Year</th><th>Team</th><th style="width:32%">${head}</th></tr></thead><tbody>
      ${rows.map(p => `<tr class="row${pv === p.id ? " on" : ""}" tabindex="0" data-go="p-${p.id}" data-pid="${p.id}">
        <td class="c-name"><span class="nm">${I.file}${p.name}</span><span class="chev">${I.right}</span></td>
        <td class="c-meta">${p.type}</td><td class="c-meta">${p.year}</td><td class="c-meta c-team">${T(p.team)}</td>
        <td class="c-last">${last(p)}</td></tr>`).join("")}</tbody></table>`;
  }

  function previewHTML(fresh) {
    const p = proj(pv);
    if (!p) return `<aside class="prev" aria-label="Preview pane"><h2>Preview</h2><p class="hint">Point at a project, or move to it with the Tab key, to preview it here. Click a project to open it.</p></aside>`;
    return `<aside class="prev${fresh ? " fresh" : ""}" aria-label="Preview of ${p.name}">
      <div class="hd"><h2>${p.name}</h2><button class="ic" id="pvx" aria-label="Close preview">${I.x}</button></div>
      ${p.image ? `<div class="pic"><img src="${p.image.src}" alt="${p.image.alt}"></div>` : p.code ? `<pre class="code thumb" aria-label="Part of the code">${esc(p.code.text)}</pre>` : ""}
      <div class="meta">${meta("Type", p.type)}${meta("Year", p.year)}${meta("Team", p.team)}</div>
      <p>${p.overview}</p><div class="tags">${p.skills.map(s => tagBtn(s[0])).join("")}</div>
      <button class="btn" data-go="p-${p.id}">Open project ${I.right}</button></aside>`;
  }

  V.projects = () => `<h1>Projects</h1>
    <div class="tools">
      <label>Type <select id="typef">${["All", "School", "Personal", "Association"].map(v =>
        `<option value="${v}"${v === typeFilter ? " selected" : ""}>${v === "All" ? "All types" : v}</option>`).join("")}</select></label>
      <button class="btn" id="skb" aria-expanded="false" aria-controls="skp"></button>
      <div class="skp" id="skp" hidden>${D.skillList.filter(([k]) => uses(k).length).map(([k, n]) =>
        `<label><input type="checkbox" value="${k}">${n}<small>${uses(k).length}</small></label>`).join("")}</div>
      <span id="chips" style="display:contents"></span>
      <span class="cnt" id="cnt" aria-live="polite"></span>
    </div>
    <div class="split" id="split"></div>`;

  function refreshProjects() {
    $("#chips").innerHTML = [...skf].map(k =>
      `<button class="chip" data-unsk="${k}" aria-label="Remove filter ${SN[k]}"><b style="font-weight:500">${SN[k]}</b><span>${I.x}</span></button>`).join("")
      + (skf.size ? `<button class="lnk" id="skclear">Clear all</button>` : "");
    $("#skb").innerHTML = `Skills${skf.size ? " (" + skf.size + ")" : ""} ${I.down}`;
    $("#cnt").textContent = `${shown().length} of ${D.projects.length} items`;
    $("#split").innerHTML = `<div>${projectRows()}</div>
      <div class="splitter" tabindex="0" role="separator" aria-orientation="vertical" aria-label="Resize the preview pane" title="Drag to resize. Double-click for wide or normal."><i></i></div>${previewHTML(false)}`;
    splitter($("#split"));
    document.querySelectorAll(".skp input").forEach(c => c.checked = skf.has(c.value));
  }

  function readme(p) {
    return `<article class="readme"><span class="file">${I.file}README</span><h1>${p.name}</h1>
      <div class="meta">${meta("Type", p.type)}${meta("Year", p.year)}${meta("Team", p.team)}${meta("My role", p.role)}</div>
      ${p.image && !p.demo ? `<div class="shot"><img src="${p.image.src}" alt="${p.image.alt}"></div>` : ""}
      <h2>Overview</h2><p>${p.overview}</p>
      <h2>My part</h2><p>${T(p.part)}</p>
      ${opt("Approach", p.approach)}
      <h2>Result</h2><p>${T(p.result)}</p>
      ${p.link ? `<p><a href="${p.link.href}" target="_blank" rel="noopener">${p.link.label}</a> ${I.link}</p>` : ""}
      ${p.code ? `<h2>A piece of the code</h2><p>${p.code.caption}</p><pre class="code" tabindex="0" aria-label="Code example">${esc(p.code.text)}</pre>` : ""}
      ${opt("Lessons", p.lessons)}
      <h2>Skills shown here</h2><p class="lead" style="margin:0">Select a skill to see every project where I used it.</p>
      <div class="tags">${p.skills.map(s => tagBtn(s[0])).join("")}</div>
      ${p.demo ? `<h2>Interactive demo</h2><div id="dm" data-src="${p.demo.src}" data-lbl="${p.demo.label}">${emptyDemo(p)}</div>` : ""}
    </article>`;
  }
  const emptyDemo = p => `${p && p.image ? `<div class="shot"><img src="${p.image.src}" alt="${p.image.alt}"></div>` : ""}
    <div class="dempty"><span>Try the prototype here, inside the portfolio.</span><button class="btn" id="run">Run prototype</button></div>
    ${p && p.demo && p.demo.mobileNote ? `<p class="mnote">${p.demo.mobileNote}</p>` : ""}`;

  V.skills = () => `<h1>Skills</h1><p class="lead">Select a skill to see the projects where I used it, with one line on how.</p>
    <table><thead><tr><th style="width:36%">Skill</th><th>Evidence</th><th>Shown in</th></tr></thead><tbody>
    ${D.skillList.map(([k, n]) => {
      const u = uses(k), x = SX[k], go = u.length ? `data-sk="${k}"` : `data-go="${x[0] && x[0][1]}"`;
      const names = u.map(p => p.name).concat(x.map(e => e[0])).join(", ");
      return `<tr class="row" tabindex="0" ${go}><td class="c-name"><span class="nm">${I.folder}${n}</span><span class="chev">${I.right}</span></td>
        <td data-label="Evidence">${u.length + x.length}</td><td class="c-last">${names}</td></tr>`;
    }).join("")}</tbody></table>`;

  V.background = () => `<h1>Education and experience</h1><table><thead><tr><th style="width:55%">Name</th><th>Type</th><th>Items</th></tr></thead><tbody>
    <tr class="row" tabindex="0" data-go="education"><td class="c-name"><span class="nm">${I.folder}Education</span><span class="chev">${I.right}</span></td><td class="c-meta">Folder</td><td class="c-last">${D.education.length} programmes</td></tr>
    <tr class="row" tabindex="0" data-go="experience"><td class="c-name"><span class="nm">${I.folder}Experience</span><span class="chev">${I.right}</span></td><td class="c-meta">Folder</td><td class="c-last">${D.experience.length} entries</td></tr>
    </tbody></table>`;

  const courseList = e => {
    const list = [...new Set(e.skills.flatMap(s => s[2] || []))];
    return list.length ? `<details class="courses"><summary>${list.length} courses behind these skills</summary><dl>${list.map(c => `<dt>${c}</dt><dd>${D.courses[c]}</dd>`).join("")}</dl></details>` : "";
  };
  V.education = () => `<h1>Education</h1><p class="lead">Each programme lists the key skills I gained there. Outlined skills open the projects where I used them; grey ones have no project linked.</p>
    <table><thead><tr><th style="width:36%">Programme</th><th>Where</th><th style="width:18%">When</th><th style="width:34%">Skills gained</th></tr></thead><tbody>
    ${D.education.map(e => `<tr class="card"><td class="c-name"><b style="font-weight:600">${e.name}</b>${e.note ? `<br><span class="lead" style="font-size:14px">${e.note}</span>` : ""}${courseList(e)}</td>
      <td data-label="Where">${e.where}</td><td data-label="When">${e.when}</td>
      <td><div class="tags" style="margin:4px 0 0">${Array.isArray(e.skills) ? e.skills.map(([k, l]) => k ? `<button class="tag" data-sk="${k}">${l}</button>` : `<span class="tagx">${l}</span>`).join("") : T(e.skills)}</div></td></tr>`).join("")}
    </tbody></table>`;

  V.experience = () => `<h1>Experience</h1><p class="lead">Summer jobs and associations.</p>
    <table><thead><tr><th style="width:40%">What</th><th>Type</th><th>When</th><th>Related</th></tr></thead><tbody>
    ${D.experience.map(([what, type, when, desc, rel]) => `<tr class="card"><td class="c-name"><b style="font-weight:600">${what}</b>${desc ? `<br><span class="lead" style="font-size:14px">${desc}</span>` : ""}</td>
      <td data-label="Type">${type}</td><td data-label="When">${when}</td>
      <td>${rel.map(([l, r]) => `<button class="lnk" data-go="${r}">${l}</button>`).join(", ")}</td></tr>`).join("")}
    </tbody></table>`;

  const folderCount = x => x.children
    ? x.children.length + (x.id === "choir" ? (x.children.length === 1 ? " arrangement" : " arrangements") : (x.children.length === 1 ? " project" : " projects"))
    : "Photos (placeholders)";
  V.personal = () => `<h1>Personal</h1><p class="lead">Who I am outside the project list: what I value, how I work with others, and what I do in my free time.</p>
    <table><thead><tr><th style="width:55%">Name</th><th>Type</th><th>Items</th></tr></thead><tbody>
    ${D.documents.map(d => `<tr class="row" tabindex="0" data-go="d-${d.id}"><td class="c-name"><span class="nm">${I.file}${d.name}</span><span class="chev">${I.right}</span></td><td class="c-meta">Document</td><td class="c-last"></td></tr>`).join("")}
    ${D.interests.map(x => `<tr class="row" tabindex="0" data-go="i-${x.id}"><td class="c-name"><span class="nm">${I.folder}${x.name}</span><span class="chev">${I.right}</span></td><td class="c-meta">Folder</td><td class="c-last">${folderCount(x)}</td></tr>`).join("")}
    </tbody></table>`;

  const docView = d => `<article class="doc"><span class="file">${I.file}Document</span><h1>${d.name}</h1>
    ${d.blocks.map(b => `${b.h ? `<h2>${b.h}</h2>` : ""}${b.p.map(t => `<p>${t}</p>`).join("")}${seeLinks(b.links)}`).join("")}</article>`;

  function galleryView(x) {
    const real = !!x.photos;
    gallery = real ? x.photos : Array.from({ length: 6 }, (_, i) => ({ caption: `Photo ${i + 1}. Placeholder until photos are added.` }));
    const render = real && (x.turn || gallery.every(p => p.kind === "Render")), photo = x.turn && gallery.some(p => p.kind === "Photo");
    const link = x.link ? `<p><a href="${x.link.href}" target="_blank" rel="noopener">${x.link.label}</a> ${I.link}</p>` : "";
    const turn = x.turn ? `<div class="turnbox"><div class="turn" id="turn" tabindex="0" role="slider" aria-label="Turn the 3D model" aria-valuemin="0" aria-valuemax="350"
        aria-valuenow="${x.turn.start * 10}" aria-valuetext="Turned ${x.turn.start * 10} degrees" data-dir="${x.turn.dir}" data-start="${x.turn.start}">
        <img src="${x.turn.dir}/${String(x.turn.start).padStart(2, "0")}.jpg" alt="${x.turn.alt}" width="960" height="600" draggable="false"><span class="hint">Drag to turn</span></div>
      <div class="turnctl"><button class="btn" data-turn="1">${I.back} Turn left</button><button class="btn" data-turn="-1">Turn right ${I.right}</button></div></div>` : "";
    return `<h1>${x.name}</h1><p>${x.text}</p>${link}${turn}${real ? `<p class="lead">${render ? (photo ? "A photo of the printed box, and pictures of the 3D model." : x.turn ? "Still pictures of the 3D model." : "Pictures of the 3D model.") : "Pictures from the work."} Select one to view it larger.</p>` : `<p class="todo">Photos to be added.</p>`}
      <div class="grid">${gallery.map((p, i) => `<button class="tile" data-ph="${i}">
        <div class="pic">${p.src ? `<img src="${p.src}" alt=""${p.focus ? ` style="object-position: 50% ${p.focus}"` : ""}>` : I.photo}</div>
        <small>${real ? `${p.label || `${render ? "View" : "Step"} ${i + 1}`} <i>${p.kind || ""}</i>` : `Photo ${i + 1}`}</small></button>`).join("")}</div>`;
  }

  const scoreView = () => `<b style="font-weight:600">Score.pdf</b><div class="docph">${I.file}<br>Score placeholder. The score pages will show here.</div>`;
  const midiView = () => `<div style="display:flex;gap:10px;align-items:center">${I.music}<b style="font-weight:600">Arrangement.mid</b></div>
    <p class="todo" style="margin-top:8px">The MIDI player will go here. It never plays by itself; the check boxes turn each voice on or off.</p>
    <div class="voices">${["Soprano", "Alto", "Tenor", "Bass"].map(v => `<label><input type="checkbox" checked> ${v}</label>`).join("")}</div>`;
  const arrView = k => `<h1>${k.name}</h1><p class="todo">${k.text}</p>
    <table><thead><tr><th style="width:55%">Name</th><th>Type</th></tr></thead><tbody>
      <tr class="row" tabindex="0" data-f="pdf"><td class="c-name"><span class="nm">${I.file}Score.pdf</span></td><td class="c-meta">PDF score</td></tr>
      <tr class="row" tabindex="0" data-f="mid"><td class="c-name"><span class="nm">${I.music}Arrangement.mid</span></td><td class="c-meta">MIDI file</td></tr>
    </tbody></table><div class="fview" id="fview" aria-live="polite">${scoreView()}</div>`;

  const folderView = x => `<h1>${x.name}</h1><p>${x.text}</p>
    <table><thead><tr><th style="width:55%">Name</th><th>Type</th><th>Items</th></tr></thead><tbody>
    ${x.children.map(k => `<tr class="row" tabindex="0" data-go="c-${k.id}"><td class="c-name"><span class="nm">${I.folder}${k.name}</span><span class="chev">${I.right}</span></td><td class="c-meta">Folder</td>
      <td class="c-last">${k.arrangement ? "2 files" : (k.turn ? "3D model, " : "") + k.photos.length + (k.photos.length === 1 ? " picture" : " pictures")}</td></tr>`).join("")}</tbody></table>`;

  /* ---------- Router ---------- */
  function render() {
    if (current !== null) seen[current] = lastScroll;
    if (viewer.open) viewer.close(); // the browser's Back button while a photo is open
    const r = location.hash.slice(1) || "about";
    const root = ["This portfolio", "about"];
    let sel = r, html, cr;

    if (r.startsWith("p-") && proj(r.slice(2))) {
      const p = proj(r.slice(2)); sel = "projects"; cr = [root, ["Projects", "projects"], [p.name]]; html = readme(p);
    } else if (r.startsWith("d-") && D.documents.find(d => "d-" + d.id === r)) {
      const d = D.documents.find(d => "d-" + d.id === r); sel = "personal"; cr = [root, ["Personal", "personal"], [d.name]]; html = docView(d);
    } else if (r.startsWith("i-") && D.interests.find(x => "i-" + x.id === r)) {
      const x = D.interests.find(x => "i-" + x.id === r); sel = "personal"; cr = [root, ["Personal", "personal"], [x.name]];
      html = x.children ? folderView(x) : galleryView(x);
    } else if (r.startsWith("c-")) {
      for (const x of D.interests) for (const k of x.children || []) if ("c-" + k.id === r) {
        sel = "personal"; cr = [root, ["Personal", "personal"], [x.name, "i-" + x.id], [k.name]];
        html = k.arrangement ? arrView(k) : galleryView(k);
      }
    } else if (r === "education" || r === "experience") {
      sel = "background"; cr = [root, ["Education and experience", "background"], [r === "education" ? "Education" : "Experience"]]; html = V[r]();
    }
    if (!html) {
      if (!V[sel] || ["education", "experience"].includes(sel)) sel = "about";
      html = V[sel]();
      cr = [root, [NAV.find(n => n[0] === sel)[2]]];
    }

    nav.querySelectorAll("button").forEach(b => b.dataset.go === sel ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
    crumbs(cr);
    pane.innerHTML = `<div class="view-in">${html}</div>`;
    document.title = (cr[cr.length - 1][0] === D.person.name ? "" : cr[cr.length - 1][0] + " | ") + "Robert Sahlqvist, portfolio";
    if (r === "projects" || (sel === "projects" && !r.startsWith("p-"))) refreshProjects();
    if ($("#smap")) skillMap($("#smap"), evidenceHTML);
    if ($("#turn")) turntable($("#turn"), pane.querySelectorAll("[data-turn]"));

    /* New page: start at the top. Back/forward: return to where the visitor was,
       with keyboard focus on the row they opened. */
    const back = !forward && seen[r];
    pane.scrollTop = back ? back.pane : 0; window.scrollTo(0, back ? back.win : 0);
    if (current !== null && current !== r) {
      const row = back && pane.querySelector(`[data-go="${current}"]`);
      (row || pane).focus({ preventScroll: true });
    }
    current = r; forward = false;
  }

  const go = route => { navCount++; forward = true;  if (location.hash === "#" + route) render(); else location.hash = route; };
  function filterBySkill(k) { skf = new Set([k]); typeFilter = "All"; pv = null; go("projects"); }

  /* ---------- Preview pane: hover (with a short delay) or keyboard focus ---------- */
  let hoverTimer = 0;
  const canHover = matchMedia("(hover: hover)");
  function setPreview(id) {
    if (pv === id) return; pv = id;
    const a = document.querySelector(".prev"); if (a) a.outerHTML = previewHTML(true);
    document.querySelectorAll("tr[data-pid]").forEach(r => r.classList.toggle("on", r.dataset.pid === pv));
  }
  pane.addEventListener("mouseover", e => {
    const r = e.target.closest("tr[data-pid]"); if (!r || !canHover.matches) return;
    clearTimeout(hoverTimer); hoverTimer = setTimeout(() => setPreview(r.dataset.pid), 180);
  });
  pane.addEventListener("mouseout", e => { if (e.target.closest("tr[data-pid]")) clearTimeout(hoverTimer); });
  pane.addEventListener("focusin", e => { const r = e.target.closest("tr[data-pid]"); if (r && e.target === r) setPreview(r.dataset.pid); });

  /* ---------- Contact popover ---------- */
  const decode = s => atob(s).split("").reverse().join("");
  function openContact() {
    const c = D.contact, email = decode(c.emailEnc), phone = decode(c.phoneEnc), tel = decode(c.telEnc);
    $("#pop").innerHTML = `<dl>
      <dt>Email</dt><dd><a href="mailto:${email}">${email}</a><button class="copy" data-copy="${email}">Copy</button></dd>
      <dt>Phone</dt><dd><a href="tel:${tel}">${phone}</a><button class="copy" data-copy="${phone}">Copy</button></dd>
      <dt>LinkedIn</dt><dd><a href="${c.linkedin}" target="_blank" rel="noopener">Profile</a></dd>
      <dt>GitHub</dt><dd><a href="${c.github}" target="_blank" rel="noopener">Robert2B9</a></dd>
      </dl><p class="ok" id="copied" aria-live="polite" style="margin:10px 0 0"></p>`;
    $("#pop").hidden = false; $("#cbtn").setAttribute("aria-expanded", "true");
  }
  function closeContact() { $("#pop").hidden = true; $("#cbtn").setAttribute("aria-expanded", "false"); }

  /* ---------- Photo viewer ---------- */
  const viewer = $("#viewer");
  let zoom = null;
  function showPhoto(i, from) {
    const n = gallery.length; gi = (i + n) % n; const p = gallery[gi];
    const had = viewer.contains(document.activeElement) && document.activeElement.id; // keep the focus on Next while stepping
    viewer.innerHTML = `<div class="vbar"><b>${p.kind ? p.kind + " " : "Photo "}${gi + 1} of ${n}</b>
      ${p.src ? `<span class="zoom" role="group" aria-label="Zoom"><button class="btn" id="zo" aria-label="Zoom out">−</button><span id="zt" aria-live="polite">100%</span><button class="btn" id="zi" aria-label="Zoom in">+</button></span>` : ""}
      <button class="btn" id="vp">Previous</button><button class="btn" id="vn">Next</button><button class="btn" id="vx">Close</button></div>
      <div class="vpic${from ? (from > 0 ? " from-right" : " from-left") : ""}">${p.src ? `<img src="${p.src}" alt="${p.caption}" draggable="false">` : I.photo}</div><p class="${p.src ? "" : "todo"}">${p.caption}</p>
      ${p.src ? `<p class="how"><span class="mouse">Scroll or double-click to zoom.${n > 1 ? " Drag sideways for the next photo." : ""}</span><span class="touch">Pinch to zoom.${n > 1 ? " Swipe for the next photo." : ""}</span></p>` : ""}`;
    if (!viewer.open) viewer.showModal();
    if (had && $("#" + had)) $("#" + had).focus();
    zoom = p.src ? photoGestures(viewer.querySelector(".vpic"), {
      step: d => showPhoto(gi + d, d),
      onZoom: z => { $("#zt").textContent = Math.round(z * 100) + "%"; }
    }) : null;
  }
  viewer.addEventListener("close", () => { const t = pane.querySelector(`[data-ph="${gi}"]`); if (t) t.focus(); });

  /* ---------- Light / dark ---------- */
  function setPal(m) {
    document.documentElement.dataset.pal = m;
    const b = $("#mode"), label = m === "dark" ? "Switch to light mode" : "Switch to dark mode";
    b.setAttribute("aria-label", label); b.title = label; b.innerHTML = m === "dark" ? I.sun : I.moon;
    try { localStorage.setItem("pal", m); } catch (e) {}
  }
  setPal(document.documentElement.dataset.pal || "dark");

  /* ---------- Events ---------- */
  document.addEventListener("change", e => {
    if (e.target.id === "typef") { typeFilter = e.target.value; refreshProjects(); }
    if (e.target.closest(".skp")) { e.target.checked ? skf.add(e.target.value) : skf.delete(e.target.value); refreshProjects(); }
  });

  document.addEventListener("click", e => {
    const t = e.target;
    const skp = $("#skp");
    if (skp && !t.closest("#skp") && !t.closest("#skb")) { skp.hidden = true; $("#skb").setAttribute("aria-expanded", "false"); }
    if (t.closest("#skb")) { skp.hidden = !skp.hidden; $("#skb").setAttribute("aria-expanded", String(!skp.hidden)); return; }
    if (!t.closest("#pop") && !t.closest("#cbtn")) closeContact();
    if (t.closest("#cbtn")) { $("#pop").hidden ? openContact() : closeContact(); return; }
    const cp = t.closest("[data-copy]");
    if (cp) { navigator.clipboard && navigator.clipboard.writeText(cp.dataset.copy).then(() => { $("#copied").textContent = "Copied to the clipboard."; }, () => {}); return; }

    const un = t.closest("[data-unsk]"); if (un) { skf.delete(un.dataset.unsk); refreshProjects(); return; }
    if (t.closest("#skclear") || t.closest("#skclear2")) { skf.clear(); typeFilter = "All"; const s = $("#typef"); if (s) s.value = "All"; refreshProjects(); return; }
    if (t.closest("#pvx")) { setPreview(null); return; }
    const sk = t.closest("[data-sk]"); if (sk) { filterBySkill(sk.dataset.sk); return; }
    const f = t.closest("[data-f]"); if (f) { $("#fview").innerHTML = f.dataset.f === "pdf" ? scoreView() : midiView(); return; }
    const g = t.closest("[data-go]");
    if (g && g.dataset.go !== "undefined") {
      closeContact();
      if (g.dataset.go === "projects" && nav.contains(g)) { skf.clear(); typeFilter = "All"; } /* sidebar = the full list */
      go(g.dataset.go); return;
    }
    const ph = t.closest("[data-ph]"); if (ph) { showPhoto(+ph.dataset.ph); return; }
    if (t.closest("#zi")) return zoom.by(1.5);
    if (t.closest("#zo")) return zoom.by(1 / 1.5);
    if (t.closest("#vp")) return showPhoto(gi - 1, -1);
    if (t.closest("#vn")) return showPhoto(gi + 1, 1);
    if (t.closest("#vx")) return viewer.close();

    if (t.closest("#run")) {
      const dm = $("#dm");
      dm.innerHTML = `<div class="demo" id="dbox"><div class="dbar"><span>${dm.dataset.lbl}</span>
        <button class="btn" id="dbig" aria-pressed="false">Expand</button><button class="btn" id="dfs">Fullscreen</button><button class="btn" id="dstop">Stop</button></div>
        <iframe src="${dm.dataset.src}" title="${dm.dataset.lbl}" allow="fullscreen"></iframe></div>`;
      return;
    }
    if (t.closest("#dfs")) { const b = $("#dbox"); if (b.requestFullscreen) b.requestFullscreen().catch(() => {}); return; }
    if (t.closest("#dstop")) { $("#dm").innerHTML = emptyDemo(proj(location.hash.slice(3))); return; }
    const db = t.closest("#dbig");
    if (db) { const big = $("#dbox").classList.toggle("big"); db.textContent = big ? "Shrink" : "Expand"; db.setAttribute("aria-pressed", String(big)); return; }
  });

  document.addEventListener("keydown", e => {
    const tr = e.target.closest && e.target.closest("tr.row");
    if (tr && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); tr.click(); return; }
    if (viewer.open && e.key === "ArrowLeft") showPhoto(gi - 1, -1);
    if (viewer.open && e.key === "ArrowRight") showPhoto(gi + 1, 1);
    if (viewer.open && zoom && (e.key === "+" || e.key === "=")) zoom.by(1.5);
    if (viewer.open && zoom && e.key === "-") zoom.by(1 / 1.5);
    if (e.key === "Escape") {
      const skp = $("#skp"); if (skp && !skp.hidden) { skp.hidden = true; $("#skb").focus(); return; }
      if (!$("#pop").hidden) { closeContact(); $("#cbtn").focus(); }
    }
  });

  $("#mode").onclick = () => setPal(document.documentElement.dataset.pal === "dark" ? "light" : "dark");
  $("#back").onclick = () => { if (navCount > 0) { navCount--; history.back(); } else go("about"); };
  let lastScroll = { pane: 0, win: 0 };
  const track = () => { lastScroll = { pane: pane.scrollTop, win: scrollY }; };
  pane.addEventListener("scroll", track); addEventListener("scroll", track);
  addEventListener("hashchange", render);
  render();
  nuthatch(pane, $("#perch"));
})();
