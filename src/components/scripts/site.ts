/**
 * Client behavior for the whole site (single tiny bundle, no third-party scripts).
 * Everything degrades gracefully: without JS the page is fully readable.
 */

// CSP (style-src hashes) blocks style="" attributes; per-element CSS vars come from data-vars and are set via CSSOM.
document.querySelectorAll<HTMLElement>('[data-vars]').forEach((el) => {
  for (const decl of (el.dataset.vars ?? '').split(';')) {
    const [name, value] = decl.split(':').map((x) => x.trim());
    if (name?.startsWith('--') && value) el.style.setProperty(name, value);
  }
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ *
 * Navigation: scrolled state + reading progress
 * ------------------------------------------------------------------ */
const nav = document.querySelector<HTMLElement>('[data-nav]');
const progress = document.querySelector<HTMLElement>('[data-scroll-progress]');

const onScroll = () => {
  const y = window.scrollY;
  nav?.classList.toggle('is-scrolled', y > 8);
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    progress.style.setProperty('--progress', value.toFixed(4));
  }
};

onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });

/* ------------------------------------------------------------------ *
 * Language: persist the choice for the root detector; the nav group
 * itself is clickable on its separator so the whole control toggles.
 * ------------------------------------------------------------------ */
document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((link) => {
  link.addEventListener('click', () => {
    try {
      localStorage.setItem('lang', link.dataset.lang ?? '');
    } catch {
      /* storage disabled: links still work */
    }
  });
});

document.querySelectorAll<HTMLElement>('.lang-switch--nav').forEach((group) => {
  group.addEventListener('click', (event) => {
    const target = event.target as Element | null;
    if (target?.closest('a')) return;
    const current = document.documentElement.lang;
    const other = group.querySelector<HTMLAnchorElement>(`[data-lang]:not([data-lang="${current}"])`);
    other?.click();
  });
});

/* ------------------------------------------------------------------ *
 * Mobile menu: open/close, focus handling, ESC, inert background
 * ------------------------------------------------------------------ */
const menu = document.querySelector<HTMLElement>('[data-menu]');
const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menuClose = document.querySelector<HTMLButtonElement>('[data-menu-close]');
let lastFocused: HTMLElement | null = null;
let closeTimer: number | undefined;

const focusables = (root: HTMLElement) =>
  Array.from(
    root.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.offsetParent !== null);

function openMenu() {
  if (!menu || !menuToggle) return;
  window.clearTimeout(closeTimer);
  lastFocused = document.activeElement as HTMLElement | null;
  menu.hidden = false;
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', menuToggle.dataset.labelClose ?? 'Close menu');
  nav?.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => {
    menu.classList.add('is-open');
    menu.querySelector<HTMLElement>('[data-menu-link]')?.focus({ preventScroll: true });
  });
}

function closeMenu() {
  if (!menu || !menuToggle) return;
  menu.classList.remove('is-open');
  nav?.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', menuToggle.dataset.labelOpen ?? 'Open menu');
  document.body.style.overflow = '';
  closeTimer = window.setTimeout(() => {
    if (!menu.classList.contains('is-open')) menu.hidden = true;
  }, reduceMotion ? 0 : 420);
  lastFocused?.focus({ preventScroll: true });
}

menuToggle?.addEventListener('click', () => {
  if (menu?.hidden) openMenu();
  else closeMenu();
});
menuClose?.addEventListener('click', closeMenu);
menu?.querySelector<HTMLElement>('[data-menu-backdrop]')?.addEventListener('click', closeMenu);

menu?.querySelectorAll<HTMLAnchorElement>('[data-menu-link]').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('is-open');
    nav?.classList.remove('is-open');
    document.body.style.overflow = '';
  });
});

document.addEventListener('keydown', (event) => {
  if (!menu || menu.hidden) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu();
    return;
  }
  if (event.key !== 'Tab') return;
  const panel = menu.querySelector<HTMLElement>('.menu__panel') ?? menu;
  const items = focusables(panel);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (!first || !last) return;
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* ------------------------------------------------------------------ *
 * Section spy (aria-current follows the section in the viewport)
 * ------------------------------------------------------------------ */
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
const sectionIds = new Set(navLinks.map((link) => link.dataset.section).filter(Boolean) as string[]);
const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]')).filter((section) =>
  sectionIds.has(section.id),
);

const activateSection = (id: string) => {
  navLinks.forEach((link) => {
    if (link.dataset.section === id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};

if ('IntersectionObserver' in window && sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activateSection(entry.target.id);
      }
    },
    { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
  );
  sections.forEach((section) => spy.observe(section));
}

/* ------------------------------------------------------------------ *
 * Reveal on scroll (CSS-driven, one observer, unobserve when done)
 * ------------------------------------------------------------------ */
const revealEls = Array.from(
  document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-scale], [data-reveal-lines], .clip-reveal'),
);

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-in'));
} else {
  const revealer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        revealer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.12 },
  );
  revealEls.forEach((el) => revealer.observe(el));
}

/* ------------------------------------------------------------------ *
 * Surface highlight follows the pointer (editorial card glow)
 * ------------------------------------------------------------------ */
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLElement>('.surface').forEach((surface) => {
    surface.addEventListener('pointermove', (event) => {
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      surface.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });
}

/* ------------------------------------------------------------------ *
 * Live clock (Colombia, UTC−5)
 * ------------------------------------------------------------------ */
const clocks = document.querySelectorAll<HTMLElement>('[data-clock]');
if (clocks.length) {
  const formatter = new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const tick = () => {
    const now = formatter.format(new Date());
    clocks.forEach((clock) => (clock.textContent = now));
  };
  tick();
  window.setInterval(tick, 30_000);
}

/* ------------------------------------------------------------------ *
 * Hero entrance (GSAP, dynamically imported, reduced-motion aware)
 * ------------------------------------------------------------------ */
const heroAnims = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-anim]'));
const heroPanel = document.querySelector<HTMLElement>('[data-hero-panel]');
const showHero = () => {
  heroAnims.forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
  if (heroPanel) {
    heroPanel.style.opacity = '1';
    heroPanel.style.transform = 'none';
  }
};

if (!heroAnims.length) {
  /* nothing to do */
} else if (reduceMotion) {
  showHero();
} else {
  import('gsap')
    .then(({ gsap }) => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.to(heroAnims, { opacity: 1, y: 0, duration: 0.9, stagger: 0.085, clearProps: 'transform' }, 0);
      if (heroPanel) {
        tl.fromTo(
          heroPanel,
          { opacity: 0, x: 32 },
          { opacity: 1, x: 0, duration: 1.15, clearProps: 'transform' },
          0.15,
        );
      }
    })
    .catch(showHero);
}
