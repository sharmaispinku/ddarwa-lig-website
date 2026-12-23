import { BASE } from '../lib/url';

type Lang = 'en' | 'hi';

interface PagefindResultData {
  url: string;
  excerpt: string;
  meta?: { title?: string; title_hi?: string };
  filters?: Record<string, string[]>;
}

interface PagefindResult {
  id: string;
  data: () => Promise<PagefindResultData>;
}

interface PagefindSearch {
  results: PagefindResult[];
  total?: number;
}

interface PagefindModule {
  init?: () => Promise<void>;
  search: (query: string) => Promise<PagefindSearch>;
  options?: (options: Record<string, unknown>) => Promise<void>;
}

const lang = (): Lang => (document.documentElement.dataset.lang === 'hi' ? 'hi' : 'en');

function withBase(path: string): string {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path)) return path;
  if (BASE === '/') return path.startsWith('/') ? path : `/${path}`;
  if (path.startsWith(BASE)) return path;
  return `${BASE}${path.replace(/^\/+/, '')}`;
}

export function initSearch(): void {
  const root = document.querySelector<HTMLElement>('[data-search-root]');
  if (!root) return;

  const form = root.querySelector<HTMLFormElement>('[data-search-form]');
  const input = root.querySelector<HTMLInputElement>('[data-search-input]');
  const status = root.querySelector<HTMLElement>('[data-search-status]');
  const resultsEl = root.querySelector<HTMLElement>('[data-search-results]');
  const hint = root.querySelector<HTMLElement>('[data-search-hint]');
  const unavailable = root.querySelector<HTMLElement>('[data-search-unavailable]');
  const clearBtn = root.querySelector<HTMLButtonElement>('[data-search-clear]');
  const suggestionButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-search-suggestion]'));

  if (!form || !input || !resultsEl) return;

  let pagefind: PagefindModule | null = null;
  let loadFailed = false;
  let loading: Promise<PagefindModule | null> | null = null;
  let requestId = 0;
  let debounce: number | undefined;
  let lastQuery = '';

  const setStatus = (message: string, state: 'idle' | 'busy' | 'error' | 'done' = 'idle'): void => {
    if (!status) return;
    status.textContent = message;
    status.dataset.state = state;
  };

  const loadPagefind = (): Promise<PagefindModule | null> => {
    if (pagefind) return Promise.resolve(pagefind);
    if (loadFailed) return Promise.resolve(null);
    if (loading) return loading;

    loading = (async () => {
      try {
        const mod = (await import(/* @vite-ignore */ `${BASE}pagefind/pagefind.js`)) as PagefindModule;
        if (typeof mod.init === 'function') await mod.init();
        pagefind = mod;
        return mod;
      } catch {
        loadFailed = true;
        return null;
      }
    })();

    return loading;
  };

  const labels = () => {
    const isHi = lang() === 'hi';
    return {
      isHi,
      searching: isHi ? 'खोजा जा रहा है…' : 'Searching…',
      noResults: (q: string) =>
        isHi
          ? `“${q}” के लिए कोई परिणाम नहीं मिला। कोई दूसरा शब्द आज़माएँ।`
          : `No results found for “${q}”. Try a different word or a shorter phrase.`,
      found: (shown: number, total: number, q: string) =>
        isHi
          ? total > shown
            ? `“${q}” के लिए ${total} में से ${shown} परिणाम दिखाए जा रहे हैं`
            : `“${q}” के लिए ${total} परिणाम मिले`
          : total > shown
            ? `Showing ${shown} of ${total} results for “${q}”`
            : `${total} ${total === 1 ? 'result' : 'results'} found for “${q}”`,
      unavailable: isHi
        ? 'खोज अभी उपलब्ध नहीं है। यह साइट के निर्मित (built) संस्करण पर काम करती है — कृपया बाद में पुनः प्रयास करें।'
        : 'Search is not available right now. It works on the built website — please try again shortly.',
      failed: isHi
        ? 'खोज करते समय कुछ गलत हुआ। कृपया पुनः प्रयास करें।'
        : 'Something went wrong while searching. Please try again.',
      view: isHi ? 'पृष्ठ देखें' : 'View page',
      typeToSearch: isHi
        ? 'एक शब्द या वाक्यांश लिखकर खोजें — जैसे “पानी”, “बैठक” या “लिफ्ट”।'
        : 'Type a word or phrase to search — try “water”, “meeting” or “lift”.',
    };
  };

  const showHint = (show: boolean): void => {
    if (hint) hint.hidden = !show;
  };

  const showUnavailable = (show: boolean): void => {
    if (unavailable) unavailable.hidden = !show;
  };

  const clearResults = (): void => {
    resultsEl.innerHTML = '';
  };

  const renderResults = async (query: string, search: PagefindSearch, id: number): Promise<void> => {
    const text = labels();
    const top = search.results.slice(0, 12);
    const data = await Promise.all(top.map((result) => result.data().catch(() => null)));

    if (id !== requestId) return;

    const items = data.filter((item): item is PagefindResultData => Boolean(item));
    clearResults();

    if (!items.length) {
      setStatus(text.noResults(query), 'done');
      showHint(false);
      return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
      const link = document.createElement('a');
      link.className = 'search-result';
      link.href = withBase(item.url);

      const title = document.createElement('span');
      title.className = 'search-result__title';
      const titleText = text.isHi
        ? item.meta?.title_hi?.trim() || item.meta?.title?.trim()
        : item.meta?.title?.trim() || item.meta?.title_hi?.trim();
      title.textContent = titleText || item.url;

      const excerpt = document.createElement('span');
      excerpt.className = 'search-result__excerpt';
      // Pagefind returns an escaped excerpt with <mark> highlights only.
      excerpt.innerHTML = item.excerpt;

      const more = document.createElement('span');
      more.className = 'search-result__more';
      more.textContent = text.view;
      more.setAttribute('aria-hidden', 'true');

      link.append(title, excerpt, more);
      fragment.append(link);
    });
    resultsEl.append(fragment);

    const total = search.results.length;
    setStatus(text.found(items.length, total, query), 'done');
    showHint(false);
    showUnavailable(false);
  };

  const runSearch = async (rawQuery: string): Promise<void> => {
    const query = rawQuery.trim();
    lastQuery = query;
    const id = ++requestId;
    const text = labels();

    if (!query) {
      clearResults();
      setStatus('', 'idle');
      showHint(true);
      showUnavailable(false);
      return;
    }

    showHint(false);
    setStatus(text.searching, 'busy');

    const mod = await loadPagefind();
    if (id !== requestId) return;

    if (!mod) {
      clearResults();
      setStatus(text.unavailable, 'error');
      showUnavailable(true);
      return;
    }

    try {
      const search = await mod.search(query);
      if (id !== requestId) return;
      await renderResults(query, search, id);
    } catch {
      if (id !== requestId) return;
      clearResults();
      setStatus(text.failed, 'error');
    }
  };

  const syncUrl = (query: string): void => {
    const nextUrl = new URL(window.location.href);
    if (query) nextUrl.searchParams.set('q', query);
    else nextUrl.searchParams.delete('q');
    window.history.replaceState({}, '', nextUrl);
  };

  const setQuery = (query: string, immediate = true): void => {
    input.value = query;
    syncUrl(query.trim());
    window.clearTimeout(debounce);
    if (immediate) void runSearch(query);
    else debounce = window.setTimeout(() => void runSearch(query), 260);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    window.clearTimeout(debounce);
    syncUrl(input.value.trim());
    void runSearch(input.value);
  });

  input.addEventListener('input', () => {
    syncUrl(input.value.trim());
    window.clearTimeout(debounce);
    debounce = window.setTimeout(() => void runSearch(input.value), 260);
  });

  clearBtn?.addEventListener('click', () => {
    setQuery('');
    input.focus();
  });

  suggestionButtons.forEach((button) => {
    button.addEventListener('click', () => {
      setQuery(button.dataset.searchSuggestion ?? '');
      input.focus();
    });
  });

  document.addEventListener('ddarwa:langchange', () => {
    const text = labels();
    if (!lastQuery) {
      setStatus('', 'idle');
      if (!unavailable || unavailable.hidden) showHint(true);
    }
    if (lastQuery) void runSearch(lastQuery);
    else if (status && status.dataset.state === 'error' && loadFailed) setStatus(text.unavailable, 'error');
  });

  // Preload the index early so the first search feels instant (built site only).
  void loadPagefind().then((mod) => {
    if (!mod) {
      showUnavailable(false);
      if (!lastQuery && status) {
        status.textContent = labels().typeToSearch;
      }
    }
  });

  const initial = new URLSearchParams(window.location.search).get('q') ?? '';
  if (initial) {
    input.value = initial;
    showHint(false);
    void runSearch(initial);
  } else {
    showHint(true);
    setStatus(labels().typeToSearch, 'idle');
  }
}
