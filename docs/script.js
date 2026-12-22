(() => {
  const $ = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icon = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // light and dark mode
  const root = document.documentElement;
  $('#theme').addEventListener('click', () => {
    const dark = root.getAttribute('data-theme') ? root.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // nav
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 10);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  const burger = $('#burger'), links = $('#links');
  burger.addEventListener('click', () => { const open = links.classList.toggle('open'); burger.setAttribute('aria-expanded', open); });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));

  // tools strip
  const tools = ['React', 'React Native', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'Supabase', 'Firebase', 'PostgreSQL', 'MySQL', 'MongoDB', 'Python', 'Azure', 'Git', 'Material UI', 'SASS', 'Adobe XD'];
  $('#marquee').innerHTML = [...tools, ...tools].map(t => `<span>${t}</span>`).join('');

  // skills
  const skills = [
    ['Mobile apps', 'Cross-platform iOS and Android apps with smooth screens, maps and live updates.', icon('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'), ['React Native', 'Expo']],
    ['Front end', 'Fast, responsive interfaces that work on every screen.', icon('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>'), ['React', 'TypeScript', 'JavaScript']],
    ['Styling and UI', 'Clean layouts and components, designed first and then built.', icon('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'), ['CSS', 'SASS', 'Material UI', 'Adobe XD']],
    ['Back end and APIs', 'APIs, sign-in and business logic that keep apps running.', icon('<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>'), ['Node.js', 'Express', 'Python']],
    ['Databases', 'Designing and tuning data so apps stay fast as they grow.', icon('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'), ['PostgreSQL', 'MySQL', 'MongoDB']],
    ['Cloud and real-time', 'Hosted back ends with real-time data, storage and payments.', icon('<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z"/>'), ['Supabase', 'Firebase', 'Azure']],
    ['Tools and workflow', 'Version control, reviews and clean handovers.', icon('<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 8.5v7M8.3 7.2 15.7 11M8.3 16.8 15.7 13"/>'), ['Git', 'GitHub']],
  ];
  $('#skillRow').innerHTML = skills.map(([t, d, i, c]) =>
    `<article class="card"><div class="ic">${i}</div><h3>${t}</h3><p>${d}</p><div class="chips">${c.map(x => `<span>${x}</span>`).join('')}</div></article>`).join('');

  // featured projects (live sites)
  const featured = [
    { name: 'Saloon', status: 'In development', text: 'Find nearby salons, join the queue or book, and pay deposits in the app. Salons are paid straight to their bank.', url: 'https://saloon-site.pages.dev', img: './assets/saloon-icon.png', glow: 'rgba(61,220,132,.38)' },
    { name: 'LiftMe', status: 'In development', text: 'Share a lift with drivers already going your way, with safety tools and an option to hire transport for moving.', url: 'https://liftme-site.pages.dev', img: './assets/liftme-icon.png', glow: 'rgba(61,220,132,.3)' },
    { name: 'Creative Coder', status: 'My company', text: 'A software studio in Polokwane that builds mobile apps, websites and connected devices.', url: 'https://creative-coder-site.pages.dev', img: '', glow: 'rgba(200,245,60,.28)' },
  ];
  $('#featured').innerHTML = featured.map(f => `<a class="feat reveal" href="${f.url}" target="_blank" rel="noopener" style="--g:${f.glow}">
      <div class="glow"></div>
      <div class="art">${f.img ? `<img src="${f.img}" width="118" height="118" alt="" loading="lazy">` : `<span class="ccmark">${icon('<path d="M9 7 4 12l5 5M15 7l5 5-5 5"/>')}</span>`}</div>
      <span class="status">${f.status}</span><h3>${f.name}</h3><p>${f.text}</p><span class="go">Visit the site <span aria-hidden="true">→</span></span></a>`).join('');

  // more projects from GitHub
  const projects = [
    ['Market Place', 'A marketplace app.', './assets/marketplace.jpg', 'https://github.com/khetzo/Mapgeo2'],
    ['Probability Game', 'A game built around probability.', './assets/game.jpg', 'https://github.com/khetzo/ProbabilityGame'],
    ['Text to Speech', 'Turns typed text into speech.', './assets/textToSpeach.webp', 'https://github.com/khetzo/text-to-speach'],
    ['CameraAI', 'A camera app with AI features.', './assets/cameraAI.webp', 'https://github.com/khetzo/CameraAi'],
    ['iStudy app', 'A study app with timetables for students.', './assets/Istudy_app/icon.png', 'https://github.com/khetzo/ISTUDY-APP'],
    ['Delivery app', 'A delivery app concept.', './assets/Ecomence/delevaryapp.jpg', 'https://github.com/khetzo?tab=repositories'],
  ];
  $('#projectRow').innerHTML = projects.map(([t, d, img, url]) =>
    `<article class="card proj"><div class="thumb"><img src="${img}" alt="${esc(t)}" loading="lazy"></div><div class="body"><h3>${t}</h3><p>${d}</p><a href="${url}" target="_blank" rel="noopener">View on GitHub →</a></div></article>`).join('');

  // glow that follows the mouse on cards
  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.card'); if (!c) return;
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  // page scrollbar width, so full-width rows don't make the page scroll sideways
  const sbw = () => root.style.setProperty('--sbw', (innerWidth - root.clientWidth) + 'px');
  sbw(); addEventListener('resize', sbw);

  // one-line rows that move right to left by themselves; people can drag, swipe or scroll them
  const autoRow = (row, speed) => {
    if (!row) return;
    [...row.children].forEach(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.querySelectorAll('a').forEach(a => a.tabIndex = -1); row.appendChild(k); });
    const half = () => row.scrollWidth / 2;
    let paused = false, resume, x = 0, last = performance.now();
    const pause = () => { paused = true; clearTimeout(resume); };
    const later = (ms = 2500) => { clearTimeout(resume); resume = setTimeout(() => { paused = false; x = row.scrollLeft; }, ms); };
    row.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pause(); });
    row.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') later(800); });
    row.addEventListener('touchstart', pause, { passive: true });
    row.addEventListener('touchend', () => later(), { passive: true });
    row.addEventListener('focusin', pause); row.addEventListener('focusout', () => later());
    row.addEventListener('wheel', () => { pause(); later(); }, { passive: true });
    let down = false, sx = 0, sl = 0, moved = false;
    row.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = row.scrollLeft; row.classList.add('drag'); pause(); });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 3) moved = true; row.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; row.classList.remove('drag'); later(1500); });
    row.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    row.addEventListener('dragstart', e => e.preventDefault());
    row.addEventListener('scroll', () => { const h = half(); if (row.scrollLeft >= h) row.scrollLeft -= h; else if (row.scrollLeft <= 0 && paused) row.scrollLeft += h; });
    const tick = now => {
      const dt = Math.min(50, now - last); last = now;
      if (!paused && !reduce) { x += dt * speed; const h = half(); if (x >= h) x -= h; row.scrollLeft = x; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  autoRow($('#skillRow'), .04);
  autoRow($('#projectRow'), .035);

  // contact form: check what people type, then open their email app
  const form = $('#contactForm'), note = $('#formNote');
  const rules = {
    name: v => /^[\p{L}][\p{L}\s'.-]{1,79}$/u.test(v) ? '' : 'Please enter your name, using letters only.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Please enter a valid email, like name@example.com.',
  };
  const check = el => {
    const v = el.value.trim(); let msg = '';
    if (!v) msg = 'This field is required.';
    else if (el.dataset.check && rules[el.dataset.check]) msg = rules[el.dataset.check](v);
    else if (el.dataset.min && v.length < +el.dataset.min) msg = `Please write at least ${el.dataset.min} characters.`;
    const f = el.closest('.field'); f.classList.toggle('bad', !!msg); f.querySelector('.ferr').textContent = msg;
    return !msg;
  };
  form.querySelectorAll('input,textarea').forEach(el => { el.addEventListener('blur', () => check(el)); el.addEventListener('input', () => { if (el.closest('.field').classList.contains('bad')) check(el); }); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const els = [...form.querySelectorAll('input,textarea')];
    const ok = els.map(check).every(Boolean);
    if (!ok) { els.find(el => el.closest('.field').classList.contains('bad')).focus(); return; }
    const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim();
    const body = `${msg}\n\nFrom: ${name} (${email})`;
    location.href = `mailto:mbedzimukhethwa50@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Your email app should open now. Press send there to deliver your message.';
  });

  $('#year').textContent = new Date().getFullYear();

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
