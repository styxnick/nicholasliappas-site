import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { sitePaths } from '../../scripts/site-paths.mjs';

describe('sitemap paths', () => {
  it('includes /commercial alongside the town pages', () => {
    expect(sitePaths()).toContain('/commercial');
    expect(sitePaths()).toContain('/manhasset');
    expect(sitePaths()).toContain('/home-valuation');
    expect(sitePaths()).toContain('/upsize');
    expect(sitePaths()).toContain('/market-update');
  });

  it('writes a lastmod for every URL and keeps the existing paths', () => {
    const xml = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8');
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://nicholasliappas.com', '') || '/');
    for (const path of sitePaths()) {
      expect(locs, path).toContain(path === '/' ? '/' : path);
    }
    expect(xml.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)).toHaveLength(sitePaths().length);
  });
});
