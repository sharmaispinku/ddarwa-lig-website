type Lang = 'en' | 'hi';

const lang = (): Lang => (document.documentElement.dataset.lang === 'hi' ? 'hi' : 'en');

export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;

  const endpoint = form.getAttribute('action')?.trim() ?? '';
  if (!endpoint) return;

  const status = form.querySelector<HTMLElement>('[data-contact-status]');
  const submit = form.querySelector<HTMLButtonElement>('[data-contact-submit]');
  const success = document.querySelector<HTMLElement>('[data-contact-success]');

  const setStatus = (kind: 'error' | 'sending' | '', message: string): void => {
    if (!status) return;
    status.textContent = message;
    status.dataset.state = kind;
    status.hidden = !message;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const isHi = lang() === 'hi';

    if (submit) {
      submit.disabled = true;
      submit.setAttribute('aria-busy', 'true');
    }
    setStatus(
      'sending',
      isHi ? 'आपका संदेश भेजा जा रहा है…' : 'Sending your message…',
    );

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      form.hidden = true;
      if (success) {
        success.hidden = false;
        success.focus();
      }
      setStatus('', '');
    } catch {
      setStatus(
        'error',
        isHi
          ? 'क्षमा करें, संदेश नहीं भेजा जा सका। कृपया कुछ देर बाद पुनः प्रयास करें या आरडब्ल्यूए कार्यालय से संपर्क करें।'
          : 'Sorry, your message could not be sent. Please try again shortly or reach the RWA office directly.',
      );
      if (submit) {
        submit.disabled = false;
        submit.removeAttribute('aria-busy');
      }
    }
  });
}
