const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

/* --------------------------------------------------------------------------
   Frame scheduler: one rAF loop that sleeps when nothing is moving.
   -------------------------------------------------------------------------- */

type FrameTask = () => boolean; // return true while still animating
const tasks = new Set<FrameTask>();
let frame = 0;

function tick() {
  frame = 0;
  let active = false;
  for (const task of tasks) active = task() || active;
  if (active) frame = requestAnimationFrame(tick);
}

function wake() {
  if (!frame) frame = requestAnimationFrame(tick);
}

/* --------------------------------------------------------------------------
   Scroll reveal
   -------------------------------------------------------------------------- */

function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Viewport tracking shared by scroll-linked effects
   -------------------------------------------------------------------------- */

function whenVisible(elements: Iterable<Element>, onChange: (el: Element, visible: boolean) => void) {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => onChange(e.target, e.isIntersecting)),
    { rootMargin: '20% 0px' },
  );
  for (const el of elements) observer.observe(el);
}

/* --------------------------------------------------------------------------
   Word-by-word illumination (About statement)
   -------------------------------------------------------------------------- */

function initWordReveal() {
  const blocks = [...document.querySelectorAll<HTMLElement>('[data-word-reveal]')];
  if (!blocks.length) return;

  if (reducedMotion.matches) {
    blocks.forEach((b) => b.querySelectorAll<HTMLElement>('.about__word').forEach((w) => w.style.setProperty('--p', '1')));
    return;
  }

  const state = blocks.map((block) => ({
    block,
    words: [...block.querySelectorAll<HTMLElement>('.about__word')],
    values: [] as number[],
    visible: false,
  }));

  whenVisible(blocks, (el, visible) => {
    const s = state.find((x) => x.block === el);
    if (s) s.visible = visible;
    wake();
  });

  let dirty = true;
  window.addEventListener('scroll', () => ((dirty = true), wake()), { passive: true });
  window.addEventListener('resize', () => ((dirty = true), wake()), { passive: true });

  tasks.add(() => {
    if (!dirty) return false;
    dirty = false;
    const vh = window.innerHeight;
    for (const s of state) {
      if (!s.visible) continue;
      const rect = s.block.getBoundingClientRect();
      const progress = clamp((vh * 0.82 - rect.top) / (rect.height + vh * 0.3));
      const n = s.words.length;
      const spread = 5;
      s.words.forEach((word, i) => {
        const p = Math.round(clamp((progress * (n + spread) - i) / spread) * 100) / 100;
        if (s.values[i] !== p) {
          s.values[i] = p;
          word.style.setProperty('--p', String(p));
        }
      });
    }
    return false;
  });
}

/* --------------------------------------------------------------------------
   Parallax — uses the independent `translate` property so it never fights
   with component transforms or keyframes.
   -------------------------------------------------------------------------- */

function initParallax() {
  if (reducedMotion.matches) return;
  const items = [...document.querySelectorAll<HTMLElement>('[data-parallax]')].map((el) => ({
    el,
    factor: Number(el.dataset.parallax) || 0,
    visible: false,
    current: 0,
    primed: false,
  }));
  if (!items.length) return;

  whenVisible(
    items.map((i) => i.el),
    (el, visible) => {
      const item = items.find((i) => i.el === el);
      if (item) item.visible = visible;
      wake();
    },
  );

  const isSmall = () => window.innerWidth < 720;
  window.addEventListener('scroll', wake, { passive: true });

  tasks.add(() => {
    const vh = window.innerHeight;
    const strength = isSmall() ? 0.5 : 1;
    let moving = false;
    for (const item of items) {
      if (!item.visible) continue;
      const rect = item.el.getBoundingClientRect();
      const offset = rect.top + rect.height / 2 - vh / 2;
      const target = -offset * item.factor * strength;
      // Start at the resting position instead of easing in from 0 (avoids a jump on load or deep links).
      item.current = item.primed ? lerp(item.current, target, 0.12) : target;
      item.primed = true;
      if (Math.abs(item.current - target) > 0.1) moving = true;
      item.el.style.translate = `0 ${item.current.toFixed(2)}px`;
    }
    return moving;
  });
}

/* --------------------------------------------------------------------------
   Pointer: ambient light, 3D tilt, sheen, magnetic buttons
   -------------------------------------------------------------------------- */

function initPointer() {
  if (reducedMotion.matches || !finePointer.matches) return;

  const root = document.documentElement;
  const light = document.querySelector<HTMLElement>('[data-cursor-light]');
  const pointer = { x: window.innerWidth / 2, y: window.innerHeight * 0.4 };
  const lightPos = { ...pointer };

  const tilts = [...document.querySelectorAll<HTMLElement>('[data-tilt]')].map((el) => ({
    el,
    visible: false,
    x: 0,
    y: 0,
  }));

  whenVisible(
    tilts.map((t) => t.el),
    (el, visible) => {
      const t = tilts.find((i) => i.el === el);
      if (t) t.visible = visible;
    },
  );

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!root.classList.contains('has-pointer')) root.classList.add('has-pointer');
      wake();
    },
    { passive: true },
  );

  document.addEventListener('pointerleave', () => root.classList.remove('has-pointer'));

  tasks.add(() => {
    let moving = false;

    if (light) {
      lightPos.x = lerp(lightPos.x, pointer.x, 0.08);
      lightPos.y = lerp(lightPos.y, pointer.y, 0.08);
      light.style.setProperty('--cx', `${lightPos.x.toFixed(1)}px`);
      light.style.setProperty('--cy', `${lightPos.y.toFixed(1)}px`);
      if (Math.abs(lightPos.x - pointer.x) + Math.abs(lightPos.y - pointer.y) > 0.5) moving = true;
    }

    for (const t of tilts) {
      if (!t.visible) continue;
      const rect = t.el.getBoundingClientRect();
      const tx = clamp((pointer.x - (rect.left + rect.width / 2)) / (rect.width * 0.75), -1, 1);
      const ty = clamp((pointer.y - (rect.top + rect.height / 2)) / (rect.height * 0.75), -1, 1);
      t.x = lerp(t.x, tx, 0.07);
      t.y = lerp(t.y, ty, 0.07);
      t.el.style.setProperty('--px', t.x.toFixed(3));
      t.el.style.setProperty('--py', t.y.toFixed(3));
      if (Math.abs(t.x - tx) + Math.abs(t.y - ty) > 0.002) moving = true;
    }

    return moving;
  });

  document.querySelectorAll<HTMLElement>('[data-sheen]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      el.style.setProperty('--tx', `${(dx * 0.18).toFixed(1)}px`);
      el.style.setProperty('--ty', `${(dy * 0.3).toFixed(1)}px`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--tx', '0px');
      el.style.setProperty('--ty', '0px');
    });
  });
}

/* --------------------------------------------------------------------------
   Pause continuous CSS animations while their scope is offscreen
   -------------------------------------------------------------------------- */

function initAnimScopes() {
  const scopes = document.querySelectorAll<HTMLElement>('[data-anim-scope]');
  if (reducedMotion.matches || !scopes.length) return;
  whenVisible(scopes, (el, visible) => el.classList.toggle('is-paused', !visible));
}

export function initMotion() {
  initAnimScopes();
  initReveal();
  initWordReveal();
  initParallax();
  initPointer();
  wake();
}
