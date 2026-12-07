import { describe, it, expect, beforeEach, vi } from 'vitest';

async function load() {
  vi.resetModules();
  const analytics = await import('./analytics');
  const forms = await import('./netlifyForms');
  return { analytics, forms };
}

const body = () => Object.fromEntries(new URLSearchParams(fetch.mock.calls[0][1].body));

beforeEach(() => {
  window.sessionStorage.clear();
  window.localStorage.clear();
  delete window.fbq;
  vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true })));
});

describe('submitNetlifyForm attribution', () => {
  it('stamps an upsize ad click, including UTM source, on the valuation form', async () => {
    const { analytics, forms } = await load();
    analytics.initAnalytics({
      location: new URL('https://nicholasliappas.com/upsize?utm_source=hugo&utm_medium=paid&utm_campaign=holiday-upsizer'),
      referrer: 'https://www.facebook.com/',
    });
    await forms.submitNetlifyForm('home-valuation', { address: '1 Oak', zipCode: '11030', name: 'A', email: 'a@b.c', phone: '', 'bot-field': '' });
    expect(body()).toMatchObject({
      'form-name': 'home-valuation',
      address: '1 Oak',
      landing_page: '/upsize',
      source: 'hugo',
      medium: 'paid',
      campaign: 'holiday-upsizer',
    });
  });

  it('spreads the five first-touch fields into every submission', async () => {
    const { analytics, forms } = await load();
    analytics.initAnalytics({
      location: new URL('https://nicholasliappas.com/manhasset?utm_campaign=spring'),
      referrer: 'https://www.instagram.com/',
    });
    await forms.submitNetlifyForm('contact', { name: 'A', email: 'a@b.c', 'bot-field': '' });
    expect(body()).toMatchObject({
      'form-name': 'contact', name: 'A', email: 'a@b.c',
      landing_page: '/manhasset', source: 'instagram', medium: 'social', campaign: 'spring', referrer_url: 'https://www.instagram.com/',
    });
  });

  it('sends empty attribution strings when analytics was never initialised', async () => {
    const { forms } = await load();
    await forms.submitNetlifyForm('contact', { name: 'A', 'bot-field': '' });
    expect(body()).toMatchObject({ landing_page: '', source: '', medium: '', campaign: '', referrer_url: '' });
  });

  it('does not let caller fields overwrite attribution', async () => {
    const { analytics, forms } = await load();
    analytics.initAnalytics({ location: new URL('https://nicholasliappas.com/'), referrer: '' });
    await forms.submitNetlifyForm('contact', { source: 'spoof', 'bot-field': '' });
    expect(body().source).toBe('direct');
  });

  it('still sends nothing when the honeypot is filled', async () => {
    window.fbq = vi.fn();
    const { forms } = await load();
    await forms.submitNetlifyForm('contact', { name: 'bot', 'bot-field': 'x' });
    expect(fetch).not.toHaveBeenCalled();
    expect(window.fbq).not.toHaveBeenCalled();
  });

  it('fires a Meta Lead with the form name only after a successful post', async () => {
    window.fbq = vi.fn();
    const { forms } = await load();
    await forms.submitNetlifyForm('commercial', { name: 'A', 'bot-field': '' });
    expect(window.fbq).toHaveBeenCalledTimes(1);
    expect(window.fbq).toHaveBeenCalledWith('track', 'Lead', { content_name: 'commercial' });

    window.fbq.mockClear();
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 502 })));
    await expect(forms.submitNetlifyForm('buyers-guide', { name: 'A', 'bot-field': '' })).rejects.toThrow(/502/);
    expect(window.fbq).not.toHaveBeenCalled();
  });

  it('does not throw when fbq is missing', async () => {
    const { forms } = await load();
    await expect(forms.submitNetlifyForm('home-valuation', { name: 'A', 'bot-field': '' })).resolves.toBeUndefined();
  });
});
