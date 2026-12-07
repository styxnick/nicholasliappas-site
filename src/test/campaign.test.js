import { describe, it, expect } from 'vitest';
import { render } from '../entry-server.jsx';
import { marketUpdate } from '../data/marketUpdate';

const html = (path) => render(path).html;

describe('campaign landing pages', () => {
  it('renders the upsizer page with the shared valuation form and the seven towns', () => {
    const page = html('/upsize');
    expect(page).toContain('You’ve outgrown the house, not the neighborhood.');
    expect(page).toContain('8 years of North Shore expertise');
    expect(page).toContain('name="home-valuation"');
    expect(page).toContain('name="address"');
    expect(page).toContain('name="zipCode"');
    expect(page).toContain('Compass is a licensed real estate broker. Equal Housing Opportunity.');
    for (const town of ['Manhasset', 'Port Washington', 'Roslyn', 'Sands Point', 'East Hills', 'Glen Head', 'Sea Cliff']) {
      expect(page).toContain(town);
    }
    expect(page).toContain('href="/manhasset"');
    expect(page).toContain('href="/port-washington"');
    expect(page).toContain('href="/roslyn"');
    expect(page).toContain('href="/east-hills"');
    expect(page).toContain('href="/glen-head"');
    expect(page).not.toContain('href="/sands-point"');
    expect(page).not.toContain('href="/sea-cliff"');
    expect(page).not.toMatch(/\$\d/);
  });

  it('renders the market note with a cited figure and no form', () => {
    const page = html('/market-update');
    expect(page).toContain('Built Different, Sold Better.');
    expect(page).toContain('Things to do this winter on the North Shore');
    expect(page).toContain('href="/home-valuation"');
    expect(page).not.toContain('<form');
    expect(page).toContain('Compass is a licensed real estate broker. Equal Housing Opportunity.');
    const money = /\$\d{1,3}(?:,\d{3})+/g;
    const dollars = page.match(money);
    const allowed = marketUpdate.snapshot.stats.flatMap((s) => s.detail.match(money).concat(s.value));
    expect(dollars).toEqual(expect.arrayContaining(allowed));
    expect(new Set(dollars)).toEqual(new Set(allowed));
    for (const source of marketUpdate.snapshot.sources) expect(page).toContain(source.href);
  });

  it('keeps UTM query strings on the ad landing routes', () => {
    const routes = [
      ['/upsize?utm_source=hugo&utm_medium=paid&utm_campaign=holiday', 'You’ve outgrown the house'],
      ['/market-update?utm_source=sphere&utm_medium=email', 'Built Different, Sold Better.'],
      ['/home-valuation?utm_source=hugo&utm_medium=cpc', 'What’s Your Home Worth?'],
      ['/moving-to-long-island?utm_source=hugo&utm_campaign=nyc', 'Moving'],
      ['/manhasset/buyers-guide?utm_source=meta&utm_medium=paid', 'Manhasset Buyer'],
      ['/port-washington/buyers-guide?utm_content=ad', 'Port Washington'],
      ['/roslyn/buyers-guide?utm_source=hugo', 'Roslyn'],
    ];
    for (const [path, needle] of routes) {
      const page = html(path);
      expect(page, path).toContain(needle);
      expect(page, path).not.toContain('Page Not Found');
    }
  });
});
