const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// reveal elements as they scroll into view
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// navbar: mobile menu toggle
const siteNav = document.querySelector('.site-nav');
const navToggle = siteNav.querySelector('.nav-toggle');
const setMenu = open => {
  siteNav.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  navToggle.querySelector('ion-icon').setAttribute('name', open ? 'close-outline' : 'menu-outline');
};
navToggle.addEventListener('click', () => setMenu(!siteNav.classList.contains('open')));
siteNav.querySelectorAll('.nav-menu a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });

// navbar: highlight the link for the section in view
const navLinks = siteNav.querySelectorAll('a[href^="#"]:not(.monogram)');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

// showreel screen grows as it scrolls toward the middle of the viewport
const screen = document.querySelector('[data-scale]');
if (screen && !reduceMotion && window.innerWidth > 760) {
  const update = () => {
    const rect = screen.getBoundingClientRect();
    const progress = Math.min(Math.max(1 - rect.top / window.innerHeight, 0), 1);
    screen.style.setProperty('--s', (0.8 + progress * 0.7).toFixed(3));
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// count-up stats
const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseFloat(el.dataset.count);
    const decimals = Number(el.dataset.decimals || 0);
    const start = performance.now();
    const tick = now => {
      const t = reduceMotion ? 1 : Math.min((now - start) / 1400, 1);
      el.textContent = (target * (1 - Math.pow(1 - t, 3))).toFixed(decimals);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

// tool rows: clone each row 3 times so the marquee loops seamlessly
if (!reduceMotion) {
  document.querySelectorAll('.tool-row').forEach(row => {
    const items = [...row.children];
    for (let i = 0; i < 3; i++) {
      items.forEach(item => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        row.appendChild(clone);
      });
    }
    row.classList.add('running');
  });
}

// project details: clicking a ring card (or any [data-open] trigger) opens the dialog
const ring = document.querySelector('.ring');
const projectDialog = document.querySelector('.project-dialog');
const openProject = card => {
  projectDialog.querySelector('.pd-img').src = card.querySelector('img').src;
  projectDialog.querySelector('.pd-kind').textContent = card.dataset.kind;
  projectDialog.querySelector('.pd-title').textContent = card.dataset.title;
  projectDialog.querySelector('.pd-desc').textContent = card.dataset.desc;
  projectDialog.querySelector('.pd-index').textContent = card.querySelector('.ring-top span').textContent;
  projectDialog.querySelector('.pd-tags').replaceChildren(...card.dataset.tags.split(' · ').map(tag => {
    const li = document.createElement('li');
    li.textContent = tag;
    return li;
  }));
  const link = projectDialog.querySelector('.pd-link');
  link.hidden = !card.dataset.url;
  if (card.dataset.url) link.href = card.dataset.url;
  ring.classList.add('paused');
  projectDialog.showModal();
};
document.addEventListener('click', event => {
  const card = event.target.closest('.ring-card');
  const trigger = event.target.closest('[data-open]');
  if (card) openProject(card);
  else if (trigger) openProject(document.querySelector(`.ring-card[data-key="${trigger.dataset.open}"]`));
});
projectDialog.querySelector('.pd-close').addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('click', event => { if (event.target === projectDialog) projectDialog.close(); });
projectDialog.addEventListener('close', () => ring.classList.remove('paused'));

// contact form: send without leaving the page
const form = document.querySelector('.contact-form');
const status = form.querySelector('.form-status');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async event => {
  event.preventDefault();
  submitBtn.disabled = true;
  status.className = 'form-status';
  status.textContent = 'Sending…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    });
    const result = await response.json();
    if (!result.success) throw new Error(result.message);
    form.reset();
    status.classList.add('ok');
    status.textContent = "Message sent. I'll reply to the email you gave.";
  } catch {
    status.classList.add('error');
    status.textContent = "Message didn't send. Check your connection and try again, or email me directly.";
  } finally {
    submitBtn.disabled = false;
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
