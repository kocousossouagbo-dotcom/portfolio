(() => {
  'use strict';
  const { profile: p, terminal, stats, skills, projects, labs, labsLink, certifications, experience } = DATA;
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const esc = (s = '') => String(s).replace(/[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const card = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]';
  const chip = 'rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-300';
  const btn = 'inline-flex items-center rounded-xl px-5 py-2.5 text-sm font-medium transition';
  const ghost = `${btn} border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5`;
  const ext = 'target="_blank" rel="noopener noreferrer"';
  const linkCls = 'text-blue-600 hover:underline dark:text-blue-400';

  // ---------- Templates (données -> HTML) ----------
  const section = (id, title, body) => `
    <section id="${id}" class="reveal translate-y-3 py-16 opacity-0 transition duration-700">
      <div class="mx-auto max-w-5xl px-5">
        <h2 class="mb-8 flex items-center gap-3 text-2xl font-bold text-slate-900 dark:text-white">
          <span class="h-6 w-1 rounded bg-blue-500"></span>${title}</h2>${body}
      </div>
    </section>`;

  const hero = () => `
    <section id="top" class="relative overflow-hidden">
      <div class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,.22),transparent_60%)]"></div>
      <div class="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-10 pt-24 md:grid-cols-[1fr_auto]">
        <div>
          <span class="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
            <span class="h-2 w-2 animate-pulse rounded-full bg-emerald-500"></span>${esc(p.status)}
          </span>
          <h1 class="mt-5 bg-gradient-to-r from-blue-500 to-emerald-500 bg-clip-text text-4xl font-bold leading-tight text-transparent sm:text-5xl">${esc(p.name)}</h1>
          <p class="mt-3 text-xl text-slate-900 dark:text-white">${esc(p.title)}</p>
          <p class="mt-2 text-sm text-slate-500">${esc(p.school)}</p>
          <p class="mt-4 max-w-xl leading-relaxed">${esc(p.tagline)}</p>
          <div class="mt-7 flex flex-wrap gap-3">
            <a href="#contact" class="${btn} bg-blue-600 text-white hover:bg-blue-700">Me contacter</a>
            <a href="#projects" class="${ghost}">Voir mes projets</a>
            ${p.cv ? `<a href="${esc(p.cv)}" download class="${ghost}">Mon CV</a>` : ''}
          </div>
          <div id="term" class="mt-8 min-h-[9.5rem] rounded-xl border border-white/10 bg-black p-4 font-mono text-sm text-emerald-400" aria-label="Présentation en terminal"></div>
        </div>
        <img id="photo" src="${esc(p.photo)}" alt="Portrait de ${esc(p.name)}" width="288" height="288"
          class="mx-auto h-56 w-56 rounded-3xl object-cover shadow-2xl ring-4 ring-blue-500/30 sm:h-72 sm:w-72">
      </div>
      <div class="mx-auto grid max-w-5xl grid-cols-2 gap-4 px-5 pb-6 sm:grid-cols-4">
        ${stats.map((s) => `
          <div class="${card} text-center">
            <p class="text-3xl font-bold text-slate-900 dark:text-white"><span data-count="${s.value}">0</span>${esc(s.suffix || '')}</p>
            <p class="mt-1 text-xs text-slate-500">${esc(s.label)}</p>
          </div>`).join('')}
      </div>
    </section>`;

  const about = () => section('about', 'À propos', `
    <div class="grid gap-8 md:grid-cols-[1.4fr_1fr]">
      <div>${p.about.map((t) => `<p class="mb-4 leading-relaxed">${esc(t)}</p>`).join('')}</div>
      <dl class="${card} space-y-3 text-sm">
        ${p.facts.map((f) => `<div><dt class="text-xs uppercase tracking-wide text-slate-500">${esc(f.label)}</dt>
          <dd class="text-slate-900 dark:text-slate-200">${esc(f.value)}</dd></div>`).join('')}
      </dl>
    </div>`);

  const skillsSec = () => section('skills', 'Compétences', `
    <div class="grid gap-4 sm:grid-cols-2">
      ${skills.map((g) => `
        <div class="${card}">
          <h3 class="mb-3 font-semibold text-slate-900 dark:text-white">${esc(g.group)}</h3>
          <div class="flex flex-wrap gap-2">${g.items.map((i) => `<span class="${chip}">${esc(i)}</span>`).join('')}</div>
        </div>`).join('')}
    </div>`);

  const projectCard = (x) => `
    <article class="${card} flex flex-col overflow-hidden !p-0 transition hover:-translate-y-1 hover:border-blue-500/60">
      ${x.image ? `<img src="${esc(x.image)}" alt="Aperçu de ${esc(x.title)}" loading="lazy"
        class="h-60 w-full ${x.fit === 'contain' ? 'bg-slate-100 object-contain py-3 dark:bg-white/5' : 'object-cover object-top'}"
        onerror="this.remove()">` : ''}
      <div class="flex flex-1 flex-col p-5">
        <h3 class="font-semibold text-slate-900 dark:text-white">${esc(x.title)}
          ${x.featured ? '<span class="ml-2 rounded bg-amber-100 px-2 py-0.5 align-middle text-xs font-medium text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">À la une</span>' : ''}</h3>
        <p class="mt-2 flex-1 text-sm leading-relaxed">${esc(x.description)}</p>
        <div class="mt-4 flex flex-wrap gap-2">${(x.stack || []).map((s) => `<span class="${chip}">${esc(s)}</span>`).join('')}</div>
        <div class="mt-4 flex gap-4 text-sm font-medium">
          ${(x.links || []).filter((l) => l.url).map((l) => `<a href="${esc(l.url)}" ${ext} class="${linkCls}">${esc(l.label)} ↗</a>`).join('')}
        </div>
      </div>
    </article>`;

  const projectsSec = () => {
    if (!projects.length) return '';
    const tags = ['Tous', ...new Set(projects.flatMap((x) => x.tags || []))];
    return section('projects', 'Projets', `
      <div id="filters" class="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filtrer les projets">
        ${tags.map((t, i) => `<button data-tag="${esc(t)}" aria-pressed="${i === 0}"
          class="filter rounded-full border border-slate-300 px-4 py-1.5 text-sm dark:border-white/15">${esc(t)}</button>`).join('')}
      </div>
      <div id="project-grid" class="grid gap-5 sm:grid-cols-2">${projects.map(projectCard).join('')}</div>`);
  };

  const labsSec = () => {
    if (!labs.length) return '';
    return section('labs', 'Labs réseau & preuves', `
      <p class="mb-6 max-w-2xl text-sm">Des captures réelles de mes labs sous Kali Linux. Clique sur une image pour l’agrandir.</p>
      <div class="grid gap-5 md:grid-cols-3">
        ${labs.map((l) => `
          <figure class="${card} !p-3">
            <a href="${esc(l.image)}" ${ext}>
              <img src="${esc(l.image)}" alt="${esc(l.title)}" loading="lazy" class="h-44 w-full rounded-lg object-cover object-top" onerror="this.closest('figure').remove()">
            </a>
            <figcaption class="mt-3 px-1">
              <p class="text-sm font-semibold text-slate-900 dark:text-white">${esc(l.title)}</p>
              <p class="mt-1 text-xs leading-relaxed">${esc(l.caption)}</p>
            </figcaption>
          </figure>`).join('')}
      </div>
      ${labsLink && labsLink.url ? `<p class="mt-6 text-sm font-medium"><a href="${esc(labsLink.url)}" ${ext} class="${linkCls}">${esc(labsLink.label)} ↗</a></p>` : ''}`);
  };

  const certsSec = () => section('certs', 'Certifications & compétitions', `
    <div class="grid gap-4 sm:grid-cols-2">
      ${certifications.map((c) => `
        <article class="${card}">
          <div class="flex items-center justify-between text-xs text-slate-500">
            <span class="${chip}">${esc(c.category)}</span><span>${esc(c.date)}</span>
          </div>
          <h3 class="mt-3 font-semibold text-slate-900 dark:text-white">${esc(c.title)}</h3>
          <p class="text-sm text-slate-500">${esc(c.issuer)}</p>
          <p class="mt-2 text-sm">${esc(c.note || '')}</p>
          ${c.verify ? `<a href="${esc(c.verify)}" ${ext} class="mt-3 inline-block text-sm font-medium ${linkCls}">${esc(c.verifyLabel || 'Vérifier')} ↗</a>` : ''}
        </article>`).join('')}
    </div>`);

  const parcoursSec = () => section('parcours', 'Parcours', `
    <ol class="space-y-7 border-l-2 border-blue-200 pl-6 dark:border-blue-500/30">
      ${experience.map((e) => `
        <li class="relative">
          <span class="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-blue-500"></span>
          ${e.period ? `<p class="text-xs text-slate-500">${esc(e.period)}</p>` : ''}
          <h3 class="font-semibold text-slate-900 dark:text-white">${esc(e.role)} · ${esc(e.org)}</h3>
          <ul class="mt-1 list-disc space-y-1 pl-5 text-sm">${e.points.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </li>`).join('')}
    </ol>`);

  const contactSec = () => {
    const msg = encodeURIComponent('Bonjour Hubert, j’ai vu votre portfolio et je souhaite vous contacter.');
    return section('contact', 'Contact', `
      <p class="mb-6 max-w-2xl">Je cherche un stage en réseaux, sécurité ou développement backend. Le plus rapide : WhatsApp ou email.</p>
      <div class="flex flex-wrap gap-3">
        <a id="email-protected" href="#contact" data-user="${esc(p.email.user)}" data-domain="${esc(p.email.domain)}" data-tld="${esc(p.email.tld)}"
           class="${btn} bg-blue-600 text-white hover:bg-blue-700">Afficher l’email</a>
        <a href="https://wa.me/${esc(p.whatsapp)}?text=${msg}" ${ext} class="${btn} bg-emerald-600 text-white hover:bg-emerald-700">WhatsApp</a>
        ${p.linkedin ? `<a href="${esc(p.linkedin)}" ${ext} class="${ghost}">LinkedIn</a>` : ''}
        ${p.github ? `<a href="${esc(p.github)}" ${ext} class="${ghost}">GitHub</a>` : ''}
      </div>`);
  };

  // ---------- Rendu ----------
  const sections = [
    ['about', 'À propos', about], ['skills', 'Compétences', skillsSec],
    ['projects', 'Projets', projectsSec], ['labs', 'Labs', labsSec],
    ['certs', 'Certifications', certsSec], ['parcours', 'Parcours', parcoursSec],
    ['contact', 'Contact', contactSec]
  ].map(([id, label, fn]) => ({ id, label, html: fn() })).filter((s) => s.html);

  $('#app').innerHTML = hero() + sections.map((s) => s.html).join('');
  const links = (cls) => sections.map((s) =>
    `<a href="#${s.id}" class="nav-link ${cls} hover:text-blue-500">${s.label}</a>`).join('');
  $('#nav').innerHTML = links('');
  $('#mobile-menu').innerHTML = links('rounded px-2 py-2');

  // ---------- Photo : repli si le fichier est absent ----------
  const photo = $('#photo');
  if (photo) {
    const fallback = () => photo.replaceWith(Object.assign(document.createElement('div'), {
      className: photo.className + ' flex items-center justify-center bg-gradient-to-br from-blue-600 to-emerald-500 text-6xl font-bold text-white',
      textContent: 'HSA'
    }));
    photo.addEventListener('error', fallback, { once: true });
    if (photo.complete && photo.naturalWidth === 0) fallback();
  }

  // ---------- Terminal animé ----------
  (async () => {
    const term = $('#term');
    for (const l of terminal) {
      const row = document.createElement('p');
      row.innerHTML = '<span class="text-slate-500">$ </span><span></span>';
      term.appendChild(row);
      const cmd = row.lastElementChild;
      for (const ch of l.cmd) { cmd.textContent += ch; await sleep(reduceMotion ? 0 : 45); }
      const out = document.createElement('p');
      out.className = 'mb-2 text-slate-300';
      out.textContent = l.out;
      term.appendChild(out);
      await sleep(reduceMotion ? 0 : 300);
    }
    const end = document.createElement('p');
    end.innerHTML = '<span class="text-slate-500">$ </span><span class="animate-pulse">▋</span>';
    term.appendChild(end);
  })();

  // ---------- Thème ----------
  const THEME_KEY = 'theme-preference';
  const themeBtn = $('#theme-toggle');
  const syncTheme = () => {
    const dark = root.classList.contains('dark');
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.textContent = dark ? '🌙' : '☀️';
  };
  syncTheme();
  themeBtn.addEventListener('click', () => {
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    root.classList.toggle('dark', next === 'dark');
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    syncTheme();
  });

  // ---------- Menu mobile ----------
  const menuBtn = $('#menu-toggle');
  const menu = $('#mobile-menu');
  const setMenu = (open) => {
    menu.classList.toggle('hidden', !open);
    menu.classList.toggle('flex', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.classList.contains('hidden')) { setMenu(false); menuBtn.focus(); }
  });

  // ---------- Filtre des projets ----------
  const filters = $('#filters');
  const styleFilters = (active) => filters.querySelectorAll('.filter').forEach((x) => {
    const on = x === active;
    x.setAttribute('aria-pressed', String(on));
    x.classList.toggle('bg-blue-600', on);
    x.classList.toggle('text-white', on);
    x.classList.toggle('border-blue-600', on);
  });
  if (filters) {
    styleFilters(filters.querySelector('.filter'));
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('.filter');
      if (!b) return;
      styleFilters(b);
      $('#project-grid').innerHTML = projects
        .filter((x) => b.dataset.tag === 'Tous' || (x.tags || []).includes(b.dataset.tag))
        .map(projectCard).join('');
    });
  }

  // ---------- Scroll spy ----------
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => {
        const on = a.getAttribute('href') === `#${en.target.id}`;
        a.classList.toggle('text-blue-500', on);
        a.classList.toggle('font-medium', on);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));

  // ---------- Apparition au scroll ----------
  const show = (el) => {
    el.classList.remove('opacity-0', 'translate-y-3');
    el.classList.add('opacity-100', 'translate-y-0');
  };
  const reveals = [...document.querySelectorAll('.reveal')];
  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(show);
  } else {
    const obs = new IntersectionObserver((entries, o) => entries.forEach((en) => {
      if (en.isIntersecting) { show(en.target); o.unobserve(en.target); }
    }), { threshold: 0.1 });
    reveals.forEach((el) => obs.observe(el));
  }

  // ---------- Compteurs ----------
  document.querySelectorAll('[data-count]').forEach((el) => {
    const end = +el.dataset.count;
    if (reduceMotion) { el.textContent = end; return; }
    const io = new IntersectionObserver(([en], o) => {
      if (!en.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min((t - t0) / 1200, 1);
        el.textContent = Math.round(end * k);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
  });

  // ---------- Email protégé (révélé au clic) ----------
  const mail = $('#email-protected');
  mail?.addEventListener('click', (e) => {
    const { user, domain, tld } = mail.dataset;
    const addr = `${user}@${domain}.${tld}`;
    if (!mail.href.startsWith('mailto:')) {
      e.preventDefault();
      mail.textContent = addr;
      mail.href = `mailto:${addr}`;
    }
  });

  $('#year').textContent = new Date().getFullYear();
})();
