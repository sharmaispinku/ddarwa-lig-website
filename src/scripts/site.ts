import { LANG_STORAGE_KEY } from './i18n';

type Lang = 'en' | 'hi';

function setupLanguage(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]'));
  if (!buttons.length) return;

  const apply = (lang: Lang, persist: boolean): void => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    buttons.forEach((button) => {
      const isActive = button.dataset.langBtn === lang;
      button.setAttribute('aria-pressed', String(isActive));
    });
    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        /* ignore unavailable storage */
      }
    }
    document.dispatchEvent(new CustomEvent('ddarwa:langchange', { detail: { lang } }));
  };

  const initial: Lang = document.documentElement.dataset.lang === 'hi' ? 'hi' : 'en';
  apply(initial, false);

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const next: Lang = button.dataset.langBtn === 'hi' ? 'hi' : 'en';
      apply(next, true);
    });
  });
}

function setupMobileMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!toggle || !menu) return;

  const setOpen = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu / मेनू बंद करें' : 'Open menu / मेनू खोलें');
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    header?.classList.toggle('is-menu-open', open);
  };

  toggle.addEventListener('click', () => setOpen(menu.hidden));

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (menu.hidden) return;
    const target = event.target as Node | null;
    if (target && !header?.contains(target)) setOpen(false);
  });

  const desktop = window.matchMedia('(min-width: 1080px)');
  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}

function setupDropdowns(): void {
  const dropdowns = Array.from(document.querySelectorAll<HTMLDetailsElement>('[data-dropdown]'));
  if (!dropdowns.length) return;

  document.addEventListener('click', (event) => {
    const target = event.target as Node | null;
    dropdowns.forEach((dropdown) => {
      if (dropdown.open && target && !dropdown.contains(target)) dropdown.open = false;
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    dropdowns.forEach((dropdown) => {
      if (!dropdown.open) return;
      dropdown.open = false;
      dropdown.querySelector<HTMLElement>('summary')?.focus();
    });
  });
}

export function initSite(): void {
  setupLanguage();
  setupMobileMenu();
  setupDropdowns();
}
