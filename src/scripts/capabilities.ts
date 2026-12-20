const desktop = window.matchMedia('(min-width: 861px)');
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');

export function initCapabilities() {
  document.querySelectorAll<HTMLElement>('[data-capabilities]').forEach((root) => {
    const items = [...root.querySelectorAll<HTMLElement>('[data-cap-item]')];
    const triggers = items.map((item) => item.querySelector<HTMLButtonElement>('[data-cap-trigger]')!);
    const visualGroups = [...root.querySelectorAll<HTMLElement>('.caps__lens, .caps__copy')].map((group) => [
      ...group.querySelectorAll<HTMLElement>('[data-cap-visual]'),
    ]);

    let active = 0;

    const setActive = (index: number) => {
      active = index;
      items.forEach((item, i) => {
        const on = i === index;
        item.classList.toggle('is-active', on);
        triggers[i]?.setAttribute('aria-expanded', String(on));
      });
      visualGroups.forEach((group) => group.forEach((el, i) => el.classList.toggle('is-active', i === index)));
      const current = items[index];
      if (current) {
        root.style.setProperty('--c1', current.dataset.c1 ?? '');
        root.style.setProperty('--c2', current.dataset.c2 ?? '');
      }
    };

    triggers.forEach((trigger, i) => {
      trigger.addEventListener('click', () => {
        // On the mobile accordion a second tap collapses the open row.
        if (!desktop.matches && active === i && items[i]?.classList.contains('is-active')) {
          items[i]?.classList.remove('is-active');
          trigger.setAttribute('aria-expanded', 'false');
          return;
        }
        setActive(i);
      });
      trigger.addEventListener('focus', () => {
        if (desktop.matches) setActive(i);
      });
      items[i]?.addEventListener('pointerenter', () => {
        if (desktop.matches && canHover.matches) setActive(i);
      });
    });
  });
}
