/*
 * Builds the page from content.js and adds the small interactions.
 * You should not need to edit this file to change any text — use content.js.
 */
(() => {
  "use strict";

  const c = content;
  const $ = (sel, root = document) => root.querySelector(sel);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- helpers ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const pad = (n) => String(n).padStart(2, "0");
  const isExternal = (url) => /^https?:\/\//.test(url);
  const ext = (url) => (isExternal(url) ? ' target="_blank" rel="noopener noreferrer"' : "");
  const safeUrl = (url) => (/^(https?:\/\/|mailto:|tel:|#)/.test(url) || !/^[a-z]+:/i.test(url) ? url : "#");

  // [[words]] → teal highlight, [label](url) → link
  const mark = (s) =>
    esc(s)
      .replace(/\[\[(.+?)\]\]/g, '<strong class="hl">$1</strong>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => `<a href="${safeUrl(url)}"${ext(url)}>${label}</a>`);

  const display = (tag, id, a, b, cls = "display") =>
    `<${tag} class="${cls}" id="${id}"><span class="display__a">${esc(a)}</span> <span class="display__b">${esc(b)}</span></${tag}>`;

  // ---------- pixel icons (each "#" is one square) ----------
  const ICONS = {
    connector: [
      "####........####",
      "#..#........#..#",
      "#..##########..#",
      "####...##...####",
      ".......##.......",
      ".......##.......",
      ".....######.....",
      ".....#....#.....",
      ".....#....#.....",
      ".....######.....",
    ],
    database: [
      "...##########...",
      ".##..........##.",
      ".#............#.",
      ".##..........##.",
      ".#.##########.#.",
      ".#............#.",
      ".#.........##.#.",
      ".##..........##.",
      ".#.##########.#.",
      ".#............#.",
      ".#.........##.#.",
      ".##..........##.",
      "...##########...",
    ],
    monitor: [
      "################",
      "#..............#",
      "#.###..........#",
      "#..............#",
      "#.#######......#",
      "#..............#",
      "#.####.........#",
      "#..............#",
      "################",
      ".......##.......",
      ".......##.......",
      "....########....",
    ],
    cloud: [
      "......####......",
      "....##....##....",
      "...#........#...",
      ".###.........##.",
      "#..............#",
      "#..............#",
      ".##############.",
      "................",
      "...#....#....#..",
      "...#....#....#..",
      "................",
      "...#....#....#..",
    ],
  };

  function pixelSvg(name) {
    const rows = ICONS[name] || ICONS.monitor;
    const w = Math.max(...rows.map((r) => r.length));
    let rects = "";
    rows.forEach((row, y) => {
      row.replace(/#+/g, (run, x) => {
        rects += `<rect x="${x}" y="${y}" width="${run.length}" height="1"/>`;
        return run;
      });
    });
    return `<svg class="pix" viewBox="0 0 ${w} ${rows.length}" width="${w * 6}" height="${rows.length * 6}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${rects}</svg>`;
  }

  // ---------- render ----------
  const page = document.body.dataset.page || "home";
  const current = page === "home" ? "index.html" : `${page}.html`;
  const oldPages = {"#about":"about.html", "#experience":"experience.html", "#projects":"projects.html", "#skills":"skills.html", "#education":"education.html", "#contact":"contact.html"};
  if (page === "home" && oldPages[location.hash]) { location.replace(oldPages[location.hash]); return; }
  const active = (n) => n.href === current ? ' aria-current="page"' : "";
  const set = (id, html) => { const node = $(id); if (node) node.innerHTML = html; };
  const [emailUser, emailDomain] = c.email.split("@");
  const resumeLink = `href="${esc(c.links.resume)}" download`;

  // Header
  set("#header", `
    <div class="wrap header__bar">
      <a class="logo" href="index.html" aria-label="${esc(c.name)}, home">MP</a>
      <nav class="nav" aria-label="Main">
        ${c.nav.map((n) => `<a class="nav__link${n.href === current ? " is-active" : ""}" href="${esc(n.href)}"${active(n)}>${esc(n.label)}</a>`).join("")}
        <a class="btn btn--red btn--small press" href="contact.html">${esc(c.ui.letsTalk)}</a>
      </nav>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span></button>
    </div>
    <nav class="mnav" id="mnav" aria-label="Mobile">
      <div class="wrap">
        ${c.nav.map((n) => `<a href="${esc(n.href)}"${active(n)}>${esc(n.label)}<span aria-hidden="true">↗</span></a>`).join("")}
        <a class="btn btn--red press" href="contact.html">${esc(c.ui.letsTalk)}</a>
      </div>
    </nav>`);

  // Hero — personal portfolio edition
  set("#hero", `
    <div class="wrap">
      <div class="edition-bar"><span><span class="sq"></span> PERSONAL PORTFOLIO / 2026</span><span class="edition-coordinates">${esc(c.location.toUpperCase())} · USA</span><a href="contact.html">SAY HELLO ↗</a></div>
      <div class="hero-layout hero-edition"><div class="hero-copy">
        <p class="eyebrow hero-kicker">Hello, I’m</p>
        ${display("h1", "hero-title", c.hero.line1, c.hero.line2, "hero__title")}
        <p class="hero-manifesto">Curious by nature.<br>Builder by choice.</p>
        <p class="hero__sub">${esc(c.hero.subline)} · Software, data &amp; technology.</p>
        <div class="hero__actions"><a class="btn btn--red press" href="projects.html">Explore my work ↗</a><a class="btn btn--cream press" ${resumeLink}>${esc(c.ui.resume)} ↓</a></div>
      </div><div class="portrait-stack"><div class="portrait-index"><span>MP / FIELD NOTES</span><span>01 — 07</span></div><figure class="photo hero-photo"><img src="${esc(c.photo)}" alt="${esc(c.photoAlt)}" width="720" height="960" decoding="async"><figcaption><span class="meta">FIG. 01 / MANAN PATEL</span><span class="portrait-mark" aria-hidden="true">✳</span></figcaption></figure><div class="portrait-note"><span class="meta">CURRENTLY BASED IN</span><strong>${esc(c.location)}</strong><time class="clock__time" id="clock">--:--:--</time></div></div></div>
      <div class="tile-intro"><span class="meta">01 / What I work on</span><span class="meta">Choose a direction ↘</span></div>
      <div class="tiles">
        ${c.hero.tiles.map((t,i) => `
          <a class="tile tile--${esc(t.color)} press" href="${esc(t.href)}" data-cursor="View">
            <span class="tile__label">${pad(i+1)} / ${esc(t.label)}</span>
            ${pixelSvg(t.icon)}
            <span class="tile-detail">${esc(t.detail)} <span aria-hidden="true">↗</span></span>
          </a>`).join("")}
      </div>
      <div class="hero__meta"><span class="meta">BUILT WITH CURIOSITY &amp; CODE</span><a class="scroll-cue" href="#home-intro"><span class="sq" aria-hidden="true"></span>Scroll to discover ↓</a></div>
    </div>`);

  // About
  set("#about", `
    <div class="wrap about-top"><p class="eyebrow">${esc(c.about.eyebrow)}</p><h1 class="display" id="about-title">About <span class="display__b">${esc(c.name)}</span></h1><p class="about-lead">Exploring software, data and the problems technology can solve.</p><span class="meta">Scroll to read my story ↓</span></div>
    <div class="wrap about__grid">
      <figure class="photo">
        <img src="${esc(c.photo)}" alt="${esc(c.photoAlt)}" width="720" height="960" loading="lazy" decoding="async"><figcaption><span class="meta">Portrait / 02</span><span class="portrait-mark" aria-hidden="true">✳</span></figcaption>
      </figure>
      <div class="story-copy">
        <p class="eyebrow">My story</p>
        <p class="reveal-text">${esc(c.about.text)}</p>
        <a class="btn btn--cream press about__cta" ${resumeLink}>${esc(c.ui.resume)} <span aria-hidden="true">↓</span></a>
      </div>
    </div>`);

  // Experience
  const accItem = (prefix, i, open, title, body, faq) => `
    <li class="acc__item${open ? " is-open" : ""}">
      <h3 class="acc__h">
        <button class="acc__btn" type="button" id="${prefix}-btn-${i}" aria-expanded="${open}" aria-controls="${prefix}-${i}">
          ${faq ? "" : `<sup class="acc__num">${pad(i + 1)}</sup>`}
          <span class="acc__title">${esc(title)}</span>
          ${faq ? '<span class="acc__toggle" aria-hidden="true"></span>' : '<span class="acc__arrow" aria-hidden="true">↗</span>'}
        </button>
      </h3>
      <div class="acc__panel" id="${prefix}-${i}" role="region" aria-labelledby="${prefix}-btn-${i}">
        <div class="acc__inner"><div class="acc__body">${body}</div></div>
      </div>
    </li>`;

  set("#experience", `
    <div class="wrap">
      <div class="sec-head" data-reveal>
        <div>
          <p class="eyebrow">${esc(c.experienceSection.eyebrow)}</p>
          ${display("h1", "experience-title", c.experienceSection.line1, c.experienceSection.line2)}
        </div>
      </div>
      <ul class="acc" data-reveal>
        ${c.experience.map((job, i) => accItem("exp", i, i === 0, job.title, `
          <p class="meta">${esc(job.org)} · ${esc(job.location)} · ${esc(job.dates)}</p>
          <ul class="bullets">${job.bullets.map((b) => `<li>${mark(b)}</li>`).join("")}</ul>`)).join("")}
      </ul>
    </div>`);

  // Projects
  const colors = ["cream", "salmon", "blue", "sea"];
  set("#projects", `
    <div class="wrap">
      <div class="sec-head" data-reveal>
        <div>
          <p class="eyebrow">${esc(c.projectsSection.eyebrow)}</p>
          ${display("h1", "projects-title", c.projectsSection.line1, c.projectsSection.line2)}
        </div>
        <div class="project-tools"><span class="meta">${c.projects.length} selected projects</span><div class="rail-controls" aria-label="Project layout"><button type="button" class="layout-toggle" aria-pressed="false">Grid view</button><button type="button" class="rail-prev" aria-label="Previous projects">←</button><button type="button" class="rail-next" aria-label="Next projects">→</button></div><span class="meta rail-hint">Drag or scroll sideways</span></div>
      </div>
    </div>
    <div class="rail project-collection" tabindex="0" role="region" aria-label="Projects, scroll sideways">
      ${c.projects.map((p, i) => `
        <article${p.id ? " id=\""+esc(p.id)+"\"" : ""} class="card card--${esc(p.color || colors[i % colors.length])}${p.href ? " press" : ""}">
          <p class="meta card__kicker">Project ${pad(i + 1)}</p>
          <h3 class="card__title">${esc(p.title)}</h3>
          <p class="card__desc">${mark(p.description)}</p>
          <p class="meta card__label">${esc(c.ui.builtWith)}</p>
          <ul class="card__tech">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          ${p.href ? `<a class="card__link" href="${esc(safeUrl(p.href))}"${ext(p.href)} data-cursor="Open">${esc(p.linkLabel || c.ui.openProject)} <span aria-hidden="true">→</span></a>` : ""}
          <span class="card__num" aria-hidden="true">${pad(i + 1)}</span>
        </article>`).join("")}
    </div>`);

  // Skills / FAQ
  const answers = {
    skills: () => Object.entries(c.skills).map(([group, items]) => `
      <div class="skill-group">
        <p class="meta">${esc(group)}</p>
        <ul class="tags">${items.map((s) => `<li class="tag">${esc(s)}</li>`).join("")}</ul>
      </div>`).join(""),
    training: () => `
      <p><strong>${esc(c.training.title)}</strong><span class="badge">${esc(c.training.status)}</span></p>
      <p>${mark(c.training.text)}</p>`,
    education: () => c.education.map((e) => `
      <div class="edu">
        <p class="edu__deg">${esc(e.degree)}</p>
        <p class="meta">${esc(e.school)} · ${esc(e.location)} · ${esc(e.dates)}</p>
        ${e.note ? `<p>${mark(e.note)}</p>` : ""}
      </div>`).join(""),
    certifications: () => `<ul class="certs">${c.certifications.map((x) => `<li>${mark(x)}</li>`).join("")}</ul>`,
  };

  set("#skills", `
    <div class="wrap">
      <div class="sec-head"><div><p class="eyebrow">Technical toolkit</p>${display("h1", "skills-title", "Skills &", "technical toolkit")}</div></div>
      <div class="skill-grid">${Object.entries(c.skills).map(([group, items]) => `<article class="skill-box"><h2>${esc(group)}</h2><ul class="tags">${items.map(item => `<li class="tag">${esc(item)}</li>`).join("")}</ul></article>`).join("")}</div>
      <div class="faq__grid restored-faq"><div class="faq__intro"><p class="eyebrow">${esc(c.faq.eyebrow)}</p>${display("h2", "faq-title", c.faq.line1, c.faq.line2)}</div><ul class="acc acc--faq">${c.faq.items.map((q,i)=>accItem("faq",i,i===0,q.question,q.show && answers[q.show] ? answers[q.show]() : `<p>${mark(q.answer || "")}</p>`,true)).join("")}</ul></div>
    </div>`);

  set("#education", `
    <div class="wrap">
      <div class="sec-head"><div><p class="eyebrow">Academic background</p>${display("h1", "education-title", "Education &", "certifications")}</div></div>
      <div class="education-grid"><section class="skill-box"><h2>Degrees</h2>${answers.education()}</section><section class="skill-box"><h2>Certifications & coursework</h2>${answers.certifications()}</section></div>
    </div>`);

  if (page === "home") {
    const intro = document.createElement("section"); intro.id = "home-intro"; intro.className = "home-intro";
    intro.innerHTML = `<div class="wrap intro-grid"><div><p class="eyebrow">A little about me</p><h2 class="display">Beyond the <span class="display__b">code.</span></h2><a class="text-link" href="about.html">More about me ↗</a></div><div><p class="reveal-text">${esc(c.about.text)}</p></div></div>`;
    const oldIntro = $("#home-intro"); if (oldIntro) oldIntro.replaceWith(intro); else $("#explore").before(intro);
    const featured = document.createElement("section"); featured.className="home-work"; featured.id="home-work";
    featured.innerHTML=`<div class="wrap"><div class="work-head"><div><p class="eyebrow">02 / Selected work</p><h2 class="display">From idea <span class="display__b">to execution.</span></h2></div><a class="text-link" href="projects.html">All projects ↗</a></div><div class="work-list">${c.projects.map((p,i)=>`<a href="projects.html${p.id ? "#" + esc(p.id) : ""}" class="work-row"><span class="work-num">${pad(i+1)}</span><strong>${esc(p.title)}</strong><span class="work-tech">${p.tech.map(esc).join(" / ")}</span><span class="work-arrow" aria-hidden="true">↗</span></a>`).join("")}</div></div>`;
    const oldWork = $("#home-work"); if (oldWork) oldWork.replaceWith(featured); else $("#explore").before(featured);
  }
  set("#explore", `<div class="wrap"><div class="sec-head"><div><p class="eyebrow">Portfolio index</p><h2 class="display">Explore the portfolio</h2></div></div><div class="explore-grid">${c.nav.filter(n => n.href !== "index.html").map((n,i) => `<a class="explore-card" href="${esc(n.href)}"><span class="meta">0${i+1}</span><strong>${esc(n.label)}</strong><span aria-hidden="true">→</span></a>`).join("")}</div></div>`);

  // Contact
  const phoneHref = c.phone.replace(/[^\d+]/g, "");
  set("#contact", `
    <div class="wrap" data-reveal>
      <p class="eyebrow">${esc(c.contact.eyebrow)}</p>
      <h1 class="contact__title" id="contact-title">${esc(c.contact.heading)}</h1>
      ${c.contact.text ? `<p class="contact__text">${mark(c.contact.text)}</p>` : ""}
      <a class="email" href="mailto:${esc(c.email)}" data-cursor="Write"><span class="email__user">${esc(emailUser)}</span><wbr><span class="email__domain">@${esc(emailDomain)}</span></a>
      <div class="contact__row">
        <a class="btn btn--dark press" ${resumeLink}>${esc(c.ui.resume)} <span aria-hidden="true">↓</span></a>
        <a class="contact__link" href="${esc(c.links.linkedin)}"${ext(c.links.linkedin)}>LinkedIn <span aria-hidden="true">↗</span></a>
        <a class="contact__link" href="${esc(c.links.github)}"${ext(c.links.github)}>GitHub <span aria-hidden="true">↗</span></a>
        ${c.showPhone ? `<a class="contact__phone" href="tel:${esc(phoneHref)}">${esc(c.phone)}</a>` : ""}
        <span class="contact__loc"><span class="sq" aria-hidden="true"></span>${esc(c.location)}</span>
      </div>
    </div>`);

  const idx = c.nav.findIndex(n => n.href === current);
  const prev = c.nav[idx - 1];
  const next = c.nav[idx + 1];
  set("#page-nav", `<div class="wrap page-nav__inner">
      ${prev ? `<a href="${esc(prev.href)}"><span class="meta">← Previous</span><strong>${esc(prev.label)}</strong></a>` : `<a href="about.html"><span class="meta">Start here</span><strong>About →</strong></a>`}
      <a class="page-nav__home" href="index.html">Home</a>
      ${next && page !== "home" ? `<a class="page-nav__next" href="${esc(next.href)}"><span class="meta">Next →</span><strong>${esc(next.label)}</strong></a>` : `<a class="page-nav__next" href="${page === "home" ? "contact.html" : "index.html"}"><span class="meta">${page === "home" ? "Get in touch" : "Back to start"}</span><strong>${page === "home" ? "Contact →" : "Home →"}</strong></a>`}
    </div>`);

  // Footer
  set("#footer", `
    <div class="wrap">
      <div class="footer__grid">
        <a class="logo" href="index.html" aria-label="${esc(c.name)}, home">MP</a>
        <nav class="footer__links" aria-label="Footer">
          ${c.nav.map((n) => `<a href="${esc(n.href)}"${active(n)}>${esc(n.label)}</a>`).join("")}
        </nav>
        <div class="footer__links">
          <a href="${esc(c.links.linkedin)}"${ext(c.links.linkedin)}>LinkedIn ↗</a>
          <a href="${esc(c.links.github)}"${ext(c.links.github)}>GitHub ↗</a>
          <a href="mailto:${esc(c.email)}">Email ↗</a>
        </div>
      </div>
      <p class="footer__copy">© ${new Date().getFullYear()} ${esc(c.name)}</p>
    </div>`);

  if (page === "projects" && location.hash === "#flowsync") {
    requestAnimationFrame(() => $("#flowsync")?.scrollIntoView({ block: "start", inline: "start", behavior: "auto" }));
  }

  // ---------- live clock ----------
  const clock = $("#clock");
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: c.timezone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
  const tick = () => { clock.textContent = fmt.format(new Date()); };
  if (clock) { tick(); setInterval(tick, 1000); }

  // ---------- header: hide on scroll down, show on scroll up ----------
  const header = $("#header");
  const menuBtn = $(".menu-btn");
  let lastY = scrollY;

  function updateHeader() {
    const y = scrollY;
    header.classList.toggle("is-solid", y > 8);
    if (!header.classList.contains("menu-open") && Math.abs(y - lastY) > 4) {
      header.classList.toggle("is-hidden", y > lastY && y > 160);
      lastY = y;
    }
  }
  header.addEventListener("focusin", () => header.classList.remove("is-hidden"));

  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
  $("#mnav").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("menu-open")) { setMenu(false); menuBtn.focus(); }
  });
  matchMedia("(min-width: 900px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  // Scroll-reactive text and portrait: update only once per animation frame.
  const clamp = x => Math.max(0, Math.min(1, x));
  const paragraphs = [...document.querySelectorAll(".reveal-text")].map(para => {
    if (reduceMotion) return null;
    const text = para.textContent.trim();
    para.innerHTML = text.split(/\s+/).map(word => `<span class="w">${esc(word)}</span>`).join(" ");
    return {para, words: [...para.children], lit: -1};
  }).filter(Boolean);
  const portraits = [...document.querySelectorAll(".photo")];
  const progress = document.createElement("div"); progress.className="reading-progress"; progress.setAttribute("aria-hidden","true"); document.body.append(progress);
  function updateScrollEffects() {
    const vh = innerHeight, max = Math.max(1,document.documentElement.scrollHeight-vh);
    progress.style.transform = `scaleX(${clamp(scrollY/max)})`;
    paragraphs.forEach(item => {
      const r=item.para.getBoundingClientRect();
      const t=clamp((vh*.90-r.top)/(r.height*.55+vh*.32));
      const n=Math.round(t*item.words.length);
      if(n!==item.lit){item.words.forEach((word,i)=>word.classList.toggle("on",i<n));item.lit=n;}
    });
    portraits.forEach(photo=>{
      if(reduceMotion) return;
      const r=photo.getBoundingClientRect();
      const amount=photo.classList.contains("hero-photo") ? clamp(scrollY/Math.max(180,r.height*.65)) : clamp((vh*.76-r.top)/(Math.max(160,r.height*.7)));
      photo.style.setProperty("--photo-gray",String(1-amount));
    });
  }
  let ticking=false;
  function refresh(){if(!ticking){ticking=true;requestAnimationFrame(()=>{updateHeader();updateScrollEffects();ticking=false;});}}
  addEventListener("scroll",refresh,{passive:true});addEventListener("resize",refresh,{passive:true});
  document.fonts?.ready.then(refresh);updateHeader();updateScrollEffects();

  // ---------- accordions (one open per list) ----------
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".acc__btn");
    if (!btn) return;
    const item = btn.closest(".acc__item");
    const willOpen = !item.classList.contains("is-open");
    item.parentElement.querySelectorAll(":scope > .acc__item.is-open").forEach((it) => {
      it.classList.remove("is-open");
      $(".acc__btn", it).setAttribute("aria-expanded", "false");
    });
    if (willOpen) {
      item.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
    }
  });

  // ---------- project rail: mouse drag (touch/trackpad scroll natively) ----------
  const rail = $(".rail");
  if (rail) {
  const prevBtn=$('.rail-prev'), nextBtn=$('.rail-next'), toggle=$('.layout-toggle');
  const scrollRail=dir=>rail.scrollBy({left:dir*(rail.querySelector('.card').offsetWidth+28),behavior:reduceMotion?'auto':'smooth'});
  prevBtn.addEventListener('click',()=>scrollRail(-1)); nextBtn.addEventListener('click',()=>scrollRail(1));
  toggle.addEventListener('click',()=>{const grid=rail.classList.toggle('grid-mode');toggle.setAttribute('aria-pressed',String(grid));toggle.textContent=grid?'Rail view':'Grid view';prevBtn.disabled=nextBtn.disabled=grid;rail.setAttribute('aria-label',grid?'Projects, grid view':'Projects, scroll sideways');});
  let drag = null;
  let dragged = false;
  rail.addEventListener("pointerdown", (e) => {
    if (rail.classList.contains("grid-mode") || e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, left: rail.scrollLeft };
    dragged = false;
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!dragged && Math.abs(dx) > 5) { dragged = true; rail.classList.add("is-dragging"); }
    if (dragged) rail.scrollLeft = drag.left - dx;
  });
  addEventListener("pointerup", () => {
    if (!drag) return;
    drag = null;
    rail.classList.remove("is-dragging");
  });
  rail.addEventListener("click", (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
  rail.addEventListener("dragstart", (e) => e.preventDefault());
  addEventListener("pointercancel",()=>{drag=null;rail.classList.remove("is-dragging");});
  }


  // ---------- reveal sections as they enter ----------
  if ("IntersectionObserver" in window && !reduceMotion) {
    const els = document.querySelectorAll("[data-reveal], .skill-box, .training-box, .explore-card, .restored-faq, .page-nav");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }

  // ---------- custom cursor (mouse/trackpad only) ----------
  if (!reduceMotion && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const cur = document.createElement("div");
    cur.className = "cursor";
    cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = "<span></span>";
    document.body.append(cur);
    const label = cur.firstChild;
    const ease = reduceMotion ? 1 : 0.22;
    let x = -100, y = -100, cx = x, cy = y, raf = 0;

    const move = () => {
      cx += (x - cx) * ease;
      cy += (y - cy) * ease;
      cur.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = Math.abs(x - cx) > 0.2 || Math.abs(y - cy) > 0.2 ? requestAnimationFrame(move) : 0;
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      cur.classList.add("is-visible");
      if (!raf) raf = requestAnimationFrame(move);
    }, { passive: true });
    document.addEventListener("pointerover", (e) => {
      const big = e.target.closest("[data-cursor]");
      label.textContent = big ? big.dataset.cursor : "";
      cur.classList.toggle("is-big", !!big);
      cur.classList.toggle("is-link", !big && !!e.target.closest("a, button"));
    });
    document.documentElement.addEventListener("mouseleave", () => cur.classList.remove("is-visible"));
  }
})();
