type Lang = 'en' | 'hi';

/** Client-side category + keyword filter for the notice board. */
export function initNoticeFilters(): void {
  const root = document.querySelector<HTMLElement>('[data-notice-filters]');
  const grid = document.querySelector<HTMLElement>('[data-notice-grid]');
  if (!root || !grid) return;

  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-filter]'));
  const search = root.querySelector<HTMLInputElement>('[data-notice-search]');
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-notice-card]'));
  const empty = document.querySelector<HTMLElement>('[data-notice-empty]');
  const status = document.querySelector<HTMLElement>('[data-notice-status]');
  const reset = document.querySelector<HTMLButtonElement>('[data-notice-reset]');

  let active = 'all';

  const lang = (): Lang => (document.documentElement.dataset.lang === 'hi' ? 'hi' : 'en');

  const apply = (): void => {
    const query = (search?.value ?? '').trim().toLowerCase();
    let visible = 0;

    cards.forEach((card) => {
      const category = card.dataset.category ?? '';
      const haystack = (card.textContent ?? '').toLowerCase();
      const matchesCategory = active === 'all' || category === active;
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesCategory && matchesQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (empty) empty.hidden = visible !== 0;

    if (status) {
      const en = query
        ? `${visible} ${visible === 1 ? 'notice' : 'notices'} found for “${search?.value.trim()}”`
        : `${visible} ${visible === 1 ? 'notice' : 'notices'} shown`;
      const hi = query
        ? `“${search?.value.trim()}” के लिए ${visible} सूचनाएँ मिलीं`
        : `${visible} सूचनाएँ दिखाई जा रही हैं`;
      status.textContent = lang() === 'hi' ? hi : en;
    }

    if (search) {
      search.placeholder = lang() === 'hi' ? 'सूचनाएँ खोजें…' : 'Search notices…';
    }
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      active = chip.dataset.filter ?? 'all';
      chips.forEach((item) => item.setAttribute('aria-pressed', String(item === chip)));
      apply();
    });
  });

  search?.addEventListener('input', apply);

  reset?.addEventListener('click', () => {
    active = 'all';
    if (search) search.value = '';
    chips.forEach((chip) =>
      chip.setAttribute('aria-pressed', String(chip.dataset.filter === 'all')),
    );
    apply();
    search?.focus();
  });

  document.addEventListener('ddarwa:langchange', apply);
  apply();
}
