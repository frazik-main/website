// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// The old Jekyll site split multi-word tags and generated a page per word.
// Redirect those legacy URLs to the closest current tag page.
const legacyTagRedirects = {
  '2d': '2d-game',
  advice: 'career-advice',
  analysis: 'salary-analysis',
  app: 'google-app-engine',
  associative: 'associative-arrays',
  barbara: 'barbara-liskov',
  career: 'career-advice',
  clean: 'clean-code',
  code: 'clean-code',
  computer: 'computer-science',
  craftsmanship: 'software-craftsmanship',
  crawling: 'web-crawling',
  crockford: 'douglas-crockford',
  cunningham: 'ward-cunningham',
  custom: 'custom-data-source',
  design: 'design-patterns',
  distributed: 'distributed-systems',
  douglas: 'douglas-crockford',
  engine: 'google-app-engine',
  engineering: 'software-engineering',
  events: 'custom-events',
  facade: 'facade-pattern',
  forms: 'oracle-forms',
  game: '2d-game',
  google: 'google-app-engine',
  job: 'job-market',
  languages: 'programming-languages',
  learning: 'machine-learning',
  liskov: 'liskov-substitution-principle',
  long: 'long-polling',
  machine: 'machine-learning',
  market: 'job-market',
  nested: 'nested-table',
  niklaus: 'niklaus-wirth',
  observer: 'observer-pattern',
  pattern: 'design-patterns',
  patterns: 'design-patterns',
  polling: 'long-polling',
  principle: 'liskov-substitution-principle',
  program: 'program-verification',
  prompt: 'prompt-engineering',
  push: 'push-technology',
  salary: 'salary-analysis',
  science: 'computer-science',
  session: 'session-facade',
  software: 'software-engineering',
  substitution: 'liskov-substitution-principle',
  systems: 'distributed-systems',
  table: 'nested-table',
  tables: 'nested-tables',
  technology: 'push-technology',
  transfer: 'transfer-learning',
  verification: 'program-verification',
  ward: 'ward-cunningham',
  wirth: 'niklaus-wirth',
};

const redirects = {
  ...Object.fromEntries(
    Object.entries(legacyTagRedirects).map(([from, to]) => [`/blog/tag/${from}`, `/blog/tag/${to}/`]),
  ),
  // The old Jekyll blog paginated the list at /blog/page/N/.
  ...Object.fromEntries(
    Array.from({ length: 18 }, (_, index) => [`/blog/page/${index + 1}`, '/blog/']),
  ),
  // Astro strips the dot from this filename, so the old Jekyll URL needs a redirect.
  '/blog/2012/faces-generator-1.0': '/blog/2012/faces-generator-10/',
  // Exact duplicate post; keep the shorter URL and consolidate the old one.
  '/blog/2010/java-template-method-pattern': '/blog/2010/template-method/',
};

// https://astro.build/config
export default defineConfig({
  site: "https://frazik.com",
  redirects,
  integrations: [react(), sitemap()]
});
