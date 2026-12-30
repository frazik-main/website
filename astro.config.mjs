// @ts-check
import { defineConfig } from 'astro/config';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { categoryGroups, tagGroups } from './src/data/taxonomy.mjs';

// English posts now live under /en/blog/. Redirect their old root URLs so
// existing links keep working while Slovak translations can use /blog/.
const englishBlogDir = fileURLToPath(new URL('./src/content/blog', import.meta.url));
const legacyBlogPostRedirects = Object.fromEntries(
  readdirSync(englishBlogDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(md|mdx)$/.test(entry.name))
    .flatMap((entry) => {
      const year = entry.name.slice(0, 4);
      if (!/^\d{4}$/.test(year)) return [];
      const slug = entry.name
        .replace(/^\d{4}-\d{2}-\d{2}-?/, '')
        .replace(/\.(md|mdx)$/, '');
      return [[`/blog/${year}/${slug}`, `/en/blog/${year}/${slug}/`]];
    }),
);

/**
 * Build a map of every legacy term slug to its current canonical slug.
 * @param {{ slug: string, name: string, members: readonly string[] }[]} groups
 * @returns {Record<string, string>}
 */
function aliasMap(groups) {
  /** @type {Record<string, string>} */
  const map = {};
  for (const group of groups) {
    map[group.slug] = group.slug;
    for (const member of group.members) {
      if (member !== group.slug) map[member] = group.slug;
    }
  }
  return map;
}

const categoryAlias = aliasMap(categoryGroups);
const tagAlias = aliasMap(tagGroups);

// The old Jekyll site split multi-word tags and generated a page per word.
// Redirect those legacy URLs to the closest current canonical tag page.
/** @type {Record<string, string>} */
const legacySplitTagRedirects = {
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

const tagRedirects = {
  ...Object.fromEntries(
    Object.entries(legacySplitTagRedirects).map(([from, to]) => [from, tagAlias[to] ?? to]),
  ),
  ...Object.fromEntries(
    tagGroups.flatMap((group) =>
      group.members.filter((member) => member !== group.slug).map((member) => [member, group.slug]),
    ),
  ),
};

const redirects = {
  ...legacyBlogPostRedirects,
  // Old English blog URLs now live under /en/blog/.
  ...Object.fromEntries(
    Array.from({ length: 18 }, (_, index) => [`/blog/page/${index + 1}`, '/en/blog/']),
  ),
  // Astro strips the dot from this filename, so the old Jekyll URL needs a redirect.
  '/blog/2012/faces-generator-1.0': '/en/blog/2012/faces-generator-10/',
  // Exact duplicate post; keep the shorter URL and consolidate the old one.
  '/blog/2010/java-template-method-pattern': '/en/blog/2010/template-method/',
  // Old /sk/* routes duplicated the Slovak pages that already live at the root.
  '/sk': '/',
  '/sk/automation': '/automation/',
  '/sk/hardware': '/hardware/',
  '/ai-expozicia': '/ai-calculator/',
  '/is-my-job-safe': '/en/ai-calculator/',
  '/je-moja-praca-v-bezpeci': '/ai-calculator/',
  ...Object.fromEntries(
    Object.entries(categoryAlias)
      .filter(([from, to]) => from !== to)
      .map(([from, to]) => [`/blog/category/${from}`, `/blog/category/${to}/`]),
  ),
  ...Object.fromEntries(
    Object.entries(tagRedirects)
      .filter(([from, to]) => from !== to)
      .map(([from, to]) => [`/blog/tag/${from}`, `/blog/tag/${to}/`]),
  ),
};

// https://astro.build/config
export default defineConfig({
  site: "https://frazik.com",
  redirects,
  integrations: [react(), sitemap()]
});
