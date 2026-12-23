type Lang = 'en' | 'hi';

interface GalleryData {
  id: string;
  src: string;
  category: string;
  categoryEn: string;
  categoryHi: string;
  captionEn: string;
  captionHi: string;
  altEn: string;
  altHi: string;
}

const lang = (): Lang => (document.documentElement.dataset.lang === 'hi' ? 'hi' : 'en');

export function initGallery(): void {
  const root = document.querySelector<HTMLElement>('[data-gallery]');
  if (!root) return;

  const dataNode = root.querySelector<HTMLScriptElement>('[data-gallery-data]');
  let items: GalleryData[] = [];
  try {
    items = JSON.parse(dataNode?.textContent ?? '[]') as GalleryData[];
  } catch {
    items = [];
  }

  const chips = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-gallery-filter]'));
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-gallery-card]'));
  const clearBtn = root.querySelector<HTMLButtonElement>('[data-gallery-clear]');
  const empty = root.querySelector<HTMLElement>('[data-gallery-empty]');
  const status = root.querySelector<HTMLElement>('[data-gallery-status]');
  const dialog = document.querySelector<HTMLDialogElement>('[data-gallery-dialog]');

  let active = 'all';
  let current = 0;
  let visibleItems: GalleryData[] = items;

  const img = dialog?.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const caption = dialog?.querySelector<HTMLElement>('[data-lightbox-caption]');
  const counter = dialog?.querySelector<HTMLElement>('[data-lightbox-counter]');
  const badge = dialog?.querySelector<HTMLElement>('[data-lightbox-badge]');
  const closeBtn = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  const prevBtn = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const nextBtn = dialog?.querySelector<HTMLButtonElement>('[data-lightbox-next]');

  const applyFilter = (): void => {
    let shown = 0;
    const shownItems: GalleryData[] = [];

    cards.forEach((card) => {
      const category = card.dataset.category ?? '';
      const show = active === 'all' || category === active;
      card.hidden = !show;
      if (show) {
        shown += 1;
        const match = items.find((item) => item.id === card.dataset.galleryId);
        if (match) shownItems.push(match);
      }
    });

    visibleItems = shownItems;
    if (empty) empty.hidden = shown !== 0;

    const isHi = lang() === 'hi';
    if (status) {
      const cat = active === 'all' ? null : items.find((item) => item.category === active);
      const label = cat ? (isHi ? cat.categoryHi : cat.categoryEn) : '';
      status.textContent = isHi
        ? active === 'all'
          ? `${shown} चित्र दिखाए जा रहे हैं`
          : `${label}: ${shown} चित्र दिखाए जा रहे हैं`
        : active === 'all'
          ? `Showing ${shown} ${shown === 1 ? 'illustration' : 'illustrations'}`
          : `${label}: showing ${shown} ${shown === 1 ? 'illustration' : 'illustrations'}`;
    }
  };

  const renderLightbox = (): void => {
    const item = visibleItems[current];
    if (!item || !dialog) return;
    const isHi = lang() === 'hi';

    if (img) {
      img.src = item.src;
      img.alt = isHi ? item.altHi : item.altEn;
    }
    if (caption) caption.textContent = isHi ? item.captionHi : item.captionEn;
    if (counter) counter.textContent = `${current + 1} / ${visibleItems.length}`;
    if (badge) badge.textContent = isHi ? item.categoryHi : item.categoryEn;
    if (prevBtn) prevBtn.disabled = visibleItems.length < 2;
    if (nextBtn) nextBtn.disabled = visibleItems.length < 2;
  };

  const openLightbox = (id: string): void => {
    if (!dialog) return;
    const index = visibleItems.findIndex((item) => item.id === id);
    if (index < 0) return;
    current = index;
    renderLightbox();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    document.documentElement.classList.add('lightbox-open');
    closeBtn?.focus();
  };

  const closeLightbox = (): void => {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) dialog.close();
    else dialog.removeAttribute('open');
  };

  const step = (delta: number): void => {
    if (!visibleItems.length) return;
    current = (current + delta + visibleItems.length) % visibleItems.length;
    renderLightbox();
  };

  cards.forEach((card) => {
    const trigger = card.querySelector<HTMLButtonElement>('[data-gallery-open]');
    trigger?.addEventListener('click', () => openLightbox(card.dataset.galleryId ?? ''));
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      active = chip.dataset.galleryFilter ?? 'all';
      chips.forEach((item) => item.setAttribute('aria-pressed', String(item === chip)));
      applyFilter();
    });
  });

  clearBtn?.addEventListener('click', () => {
    active = 'all';
    chips.forEach((chip) =>
      chip.setAttribute('aria-pressed', String(chip.dataset.galleryFilter === 'all')),
    );
    applyFilter();
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => step(-1));
  nextBtn?.addEventListener('click', () => step(1));

  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) closeLightbox();
  });

  dialog?.addEventListener('close', () => {
    document.documentElement.classList.remove('lightbox-open');
  });

  dialog?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  });

  document.addEventListener('ddarwa:langchange', () => {
    applyFilter();
    if (dialog?.open) renderLightbox();
  });

  applyFilter();
}
