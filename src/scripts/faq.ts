type Lang = 'en' | 'hi';

const lang = (): Lang => (document.documentElement.dataset.lang === 'hi' ? 'hi' : 'en');

export function initFaqFilters(): void {
  const root = document.querySelector<HTMLElement>('[data-faq-filters]');
  const list = document.querySelector<HTMLElement>('[data-faq-list]');
  if (!root || !list) return;

  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-faq-filter]'));
  const search = root.querySelector<HTMLInputElement>('[data-faq-search]');
  const items = Array.from(list.querySelectorAll<HTMLDetailsElement>('[data-faq-item]'));
  const empty = document.querySelector<HTMLElement>('[data-faq-empty]');
  const status = document.querySelector<HTMLElement>('[data-faq-status]');
  const reset = document.querySelector<HTMLButtonElement>('[data-faq-reset]');

  let active = 'all';

  const apply = (): void => {
    const query = (search?.value ?? '').trim().toLowerCase();
    let visible = 0;

    items.forEach((item) => {
      const category = item.dataset.category ?? '';
      const haystack = (item.textContent ?? '').toLowerCase();
      const matchesCategory = active === 'all' || category === active;
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesCategory && matchesQuery;
      item.hidden = !show;
      if (!show) item.open = false;
      if (show) visible += 1;
    });

    if (empty) empty.hidden = visible !== 0;

    if (status) {
      const q = search?.value.trim() ?? '';
      const isHi = lang() === 'hi';
      status.textContent = q
        ? isHi
          ? `“${q}” के लिए ${visible} प्रश्न मिले`
          : `${visible} ${visible === 1 ? 'question' : 'questions'} found for “${q}”`
        : isHi
          ? `${visible} प्रश्न दिखाए जा रहे हैं`
          : `Showing ${visible} ${visible === 1 ? 'question' : 'questions'}`;
    }

    if (search) search.placeholder = lang() === 'hi' ? 'प्रश्न खोजें…' : 'Search questions…';
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      active = chip.dataset.faqFilter ?? 'all';
      chips.forEach((item) => item.setAttribute('aria-pressed', String(item === chip)));
      apply();
    });
  });

  search?.addEventListener('input', apply);

  reset?.addEventListener('click', () => {
    active = 'all';
    if (search) search.value = '';
    chips.forEach((chip) =>
      chip.setAttribute('aria-pressed', String(chip.dataset.faqFilter === 'all')),
    );
    apply();
  });

  document.addEventListener('ddarwa:langchange', apply);
  apply();
}
