const DESKTOP_NAV = window.matchMedia('(min-width: 861px)');

function initScrollState() {
  const root = document.documentElement;
  let scrolled = false;
  const update = () => {
    const next = window.scrollY > 24;
    if (next !== scrolled) {
      scrolled = next;
      root.classList.toggle('is-scrolled', next);
    }
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initActiveSection() {
  const container = document.querySelector<HTMLElement>('[data-nav-links]');
  const lens = document.querySelector<HTMLElement>('[data-nav-lens]');
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  if (!container || !lens || !links.length) return;

  let current: HTMLAnchorElement | null = null;

  const placeLens = () => {
    if (!current) {
      lens.style.setProperty('--lens-o', '0');
      return;
    }
    lens.style.setProperty('--lens-x', `${current.offsetLeft}px`);
    lens.style.setProperty('--lens-w', `${current.offsetWidth}px`);
    lens.style.setProperty('--lens-o', '1');
  };

  const setActive = (id: string | null) => {
    const next = links.find((l) => l.dataset.navLink === id) ?? null;
    if (next === current) return;
    current?.removeAttribute('aria-current');
    current = next;
    current?.setAttribute('aria-current', 'true');
    placeLens();
  };

  const sections = links
    .map((l) => document.getElementById(l.dataset.navLink ?? ''))
    .filter((s): s is HTMLElement => s !== null);

  const visible = new Map<string, boolean>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
      const active = sections.find((s) => visible.get(s.id));
      setActive(active?.id ?? null);
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => observer.observe(s));

  window.addEventListener('resize', placeLens, { passive: true });
  document.fonts?.ready.then(placeLens);
}

function initMobileMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const label = document.querySelector<HTMLElement>('[data-menu-label]');
  if (!toggle || !menu) return;

  const setOpen = (open: boolean, restoreFocus = false) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    if (label) label.textContent = (open ? label.dataset.close : label.dataset.open) ?? '';
    if (open) menu.querySelector<HTMLElement>('a')?.focus();
    else if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

  menu.querySelectorAll('[data-menu-link]').forEach((link) => link.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) setOpen(false, true);
  });

  document.addEventListener('click', (e) => {
    if (menu.hidden) return;
    const target = e.target as Node;
    if (!menu.contains(target) && !toggle.contains(target)) setOpen(false);
  });

  DESKTOP_NAV.addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  });
}

type Theme = 'light' | 'dark';

function initTheme() {
  const root = document.documentElement;
  const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const meta = document.querySelector<HTMLMetaElement>('[data-theme-color]');
  const system = window.matchMedia('(prefers-color-scheme: dark)');

  const apply = (theme: Theme) => {
    root.dataset.theme = theme;
    meta?.setAttribute('content', theme === 'dark' ? '#0C0D10' : '#F4F5F7');
    if (toggle) {
      toggle.setAttribute('aria-label', (theme === 'dark' ? toggle.dataset.labelLight : toggle.dataset.labelDark) ?? '');
      toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  };

  const stored = (): Theme | null => {
    try {
      const value = localStorage.getItem('theme');
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  };

  apply(root.dataset.theme === 'dark' ? 'dark' : 'light');

  toggle?.addEventListener('click', () => {
    const next: Theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable: the choice lasts for this page view */
    }
  });

  system.addEventListener('change', (e) => {
    if (!stored()) apply(e.matches ? 'dark' : 'light');
  });
}

export function initNavigation() {
  initTheme();
  initScrollState();
  initActiveSection();
  initMobileMenu();
}
