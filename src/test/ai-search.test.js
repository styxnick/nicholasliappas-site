import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render } from '../entry-server.jsx';
import { sitePaths } from '../../scripts/site-paths.mjs';
import {
  entityGraph, homeFaqs, llmsTxt, llmsFullTxt, PERSON_SAME_AS, GOOGLE_BUSINESS_URL, GBP_NAME,
  ONEKEY_URL, COMPASS_AGENT_URL, INSTAGRAM_URL, LINKEDIN_URL, OFFICE_LAT, OFFICE_LNG, LICENSE,
} from '../data/entity.js';

const AI_BOTS = ['OAI-SearchBot', 'GPTBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Applebot-Extended', 'Google-Extended'];

describe('AI crawler access', () => {
  const robots = readFileSync(resolve(process.cwd(), 'public/robots.txt'), 'utf8');

  it('allows the major answer-engine crawlers and publishes a sitemap', () => {
    for (const bot of AI_BOTS) expect(robots).toContain(`User-agent: ${bot}`);
    expect(robots).toContain('Allow: /');
    expect(robots).not.toMatch(/Disallow:\s+\//);
    expect(robots).toContain('Sitemap: https://nicholasliappas.com/sitemap.xml');
    expect(robots).toContain('https://nicholasliappas.com/llms.txt');
  });
});

describe('entity graph', () => {
  const graph = entityGraph();
  const person = graph.find((node) => node['@id'].endsWith('#person'));
  const business = graph.find((node) => node['@id'].endsWith('#business'));
  const website = graph.find((node) => node['@id'].endsWith('#website'));
  const serialized = JSON.stringify(graph);

  it('connects the person, the team, and the website by stable ids', () => {
    expect(website.publisher).toEqual({ '@id': 'https://nicholasliappas.com/#business' });
    expect(website.about).toEqual({ '@id': 'https://nicholasliappas.com/#person' });
    expect(person.worksFor).toEqual({ '@id': 'https://nicholasliappas.com/#business' });
    expect(business.employee).toEqual({ '@id': 'https://nicholasliappas.com/#person' });
  });

  it('links Compass, OneKey, LinkedIn, and Instagram on the person, and not X', () => {
    expect(person.sameAs).toEqual(PERSON_SAME_AS);
    expect(person.sameAs).toEqual(expect.arrayContaining([INSTAGRAM_URL, LINKEDIN_URL, COMPASS_AGENT_URL, ONEKEY_URL]));
    expect(serialized).not.toContain('x.com');
    expect(serialized).not.toContain('facebook.com/nickliappas');
    expect(serialized).not.toContain('twitter.com');
  });

  it('uses the verified Google Business Profile name, map, and office pin, with no review rating', () => {
    expect(business.alternateName).toContain(GBP_NAME);
    expect(business.hasMap).toBe(GOOGLE_BUSINESS_URL);
    expect(business.sameAs).toContain(GOOGLE_BUSINESS_URL);
    expect(business.geo.latitude).toBe(OFFICE_LAT);
    expect(business.geo.longitude).toBe(OFFICE_LNG);
    expect(person.hasCredential.identifier).toBe(LICENSE);
    expect(serialized).not.toContain('AggregateRating');
    expect(serialized).not.toContain('ratingValue');
  });

  it('gives seller representation and buyer representation equal billing', () => {
    const names = person.hasOfferCatalog.itemListElement.map((offer) => offer.itemOffered.name);
    expect(names).toEqual(['Seller representation', 'Buyer representation']);
    const seller = homeFaqs.find((f) => f.q.startsWith('Why hire Nicholas Liappas to sell'));
    const buyer = homeFaqs.find((f) => f.q.startsWith('Why hire Nicholas Liappas to buy'));
    expect(seller.a).toMatch(/Compass/);
    expect(seller.a).toMatch(/team figures/);
    expect(buyer.a).toMatch(/New York City/);
    expect(buyer.a).toMatch(/all-in cost/);
    const costAnswers = homeFaqs.filter((f) => /construction cost/i.test(f.a));
    expect(costAnswers.length).toBeGreaterThan(0);
    for (const faq of costAnswers) {
      expect(faq.a.toLowerCase()).not.toMatch(/costs vary/);
      expect(faq.a).toMatch(/similar|not show up as a different construction cost/i);
    }
  });
});

describe('llms.txt', () => {
  const short = llmsTxt();
  const full = llmsFullTxt(sitePaths());

  it('states sellers and buyers, the license, and the profile links, without X or a star rating', () => {
    expect(short).toContain('## For sellers');
    expect(short).toContain('## For buyers');
    expect(short.indexOf('## For sellers')).toBeLessThan(short.indexOf('## For buyers'));
    expect(short).toContain(LICENSE);
    expect(short).toContain(GOOGLE_BUSINESS_URL);
    expect(short).toContain(GBP_NAME);
    expect(short).toContain(ONEKEY_URL);
    expect(short).toContain(COMPASS_AGENT_URL);
    expect(short).toContain(INSTAGRAM_URL);
    expect(short).toContain(LINKEDIN_URL);
    expect(short).toContain('$150M+');
    expect(short).toContain('200+ transactions');
    expect(short).toContain('Those figures describe the team');
    expect(short).not.toContain('x.com');
    expect(short).not.toContain('nickliappas');
    expect(short.toLowerCase()).not.toContain('5.0');
    expect(full).toContain(short.trim());
    for (const path of sitePaths()) expect(full).toContain(path === '/' ? 'https://nicholasliappas.com/' : `https://nicholasliappas.com${path}`);
  });

  it('matches the files written for the site root', () => {
    const root = resolve(process.cwd(), 'public');
    expect(readFileSync(resolve(root, 'llms.txt'), 'utf8')).toBe(llmsTxt());
    expect(readFileSync(resolve(root, 'llms-full.txt'), 'utf8')).toBe(llmsFullTxt(sitePaths()));
  });
});

describe('prerendered homepage is readable without JavaScript', () => {
  const { html } = render('/');

  it('includes the seller and buyer answers and the Google Business Profile link', () => {
    expect(html).toContain('Why hire Nicholas Liappas to sell');
    expect(html).toContain('Why hire Nicholas Liappas to buy');
    expect(html).toContain('8 years of real estate experience');
    expect(html).toContain('Team Sales Volume');
    expect(html).toContain('Team Transactions');
    expect(html).toContain('15+');
    expect(html).toContain('Google Business Profile');
    expect(html).toContain(GOOGLE_BUSINESS_URL.replace(/&/g, '&amp;'));
    expect(html).not.toContain('x.com/nickliappas');
    expect(html).not.toContain('<video');
  });
});
