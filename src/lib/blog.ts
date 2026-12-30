import type { CollectionEntry } from "astro:content";
import type { Locale } from "../content/site";
import { categoryGroups, tagGroups } from "../data/taxonomy.mjs";

export type BlogPost = CollectionEntry<"blog">;
const blogLocales: Locale[] = ["sk", "en", "sr"];

export function postLang(post: BlogPost): Locale {
  return post.data.lang ?? "en";
}

export function postSlug(post: BlogPost) {
  return post.id
    .replace(/^(sk|en|sr)\//, "")
    .replace(/^\d{4}-\d{2}-\d{2}-?/, "")
    .replace(/\.(md|mdx)$/, "");
}

export function postTranslationKey(post: BlogPost) {
  return post.data.translationKey ?? postSlug(post);
}

export interface BlogTerm {
  slug: string;
  name: string;
  posts: BlogPost[];
}

interface CanonicalTerm {
  slug: string;
  name: string;
}

interface TaxonomyGroup {
  slug: string;
  name: string;
  members: readonly string[];
}

export function postYear(post: BlogPost) {
  return (post.data.date ?? new Date()).getFullYear().toString();
}

function splitTerms(value: string | string[] | undefined) {
  if (!value) return [];
  return (Array.isArray(value) ? value : value.split(","))
    .map((term) => term.trim())
    .filter(Boolean);
}

export function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildTermMap(groups: readonly TaxonomyGroup[]) {
  const map = new Map<string, CanonicalTerm>();
  for (const group of groups) {
    const term = { slug: group.slug, name: group.name };
    map.set(group.slug, term);
    map.set(slugify(group.name), term);
    for (const member of group.members) {
      map.set(member, term);
    }
  }
  return map;
}

const categoryMap = buildTermMap(categoryGroups);
const tagMap = buildTermMap(tagGroups);

export function canonicalCategory(value: string) {
  const slug = slugify(value);
  return categoryMap.get(slug) ?? { slug, name: value };
}

export function canonicalTag(value: string) {
  const slug = slugify(value);
  return tagMap.get(slug) ?? { slug, name: value };
}

function uniqueCanonicalTerms(
  value: string | string[] | undefined,
  canonical: (term: string) => CanonicalTerm,
) {
  const seen = new Set<string>();
  const terms: CanonicalTerm[] = [];
  for (const raw of splitTerms(value)) {
    const term = canonical(raw);
    if (!term.slug || seen.has(term.slug)) continue;
    seen.add(term.slug);
    terms.push(term);
  }
  return terms;
}

export function postTags(value: string | string[] | undefined) {
  return uniqueCanonicalTerms(value, canonicalTag).map((term) => term.name);
}

export function postCategories(value: string | string[] | undefined) {
  return uniqueCanonicalTerms(value, canonicalCategory).map((term) => term.name);
}

function blogPrefix(locale: Locale) {
  return locale === "sk" ? "/blog/" : locale === "en" ? "/en/blog/" : "/sr/blog/";
}

export function postPath(post: BlogPost) {
  return `${blogPrefix(postLang(post))}${postYear(post)}/${postSlug(post)}/`;
}

export function tagPath(slug: string, locale: Locale = "sk") {
  return `${blogPrefix(locale)}tag/${slug}/`;
}

export function categoryPath(slug: string, locale: Locale = "sk") {
  return `${blogPrefix(locale)}category/${slug}/`;
}

export function yearPath(year: string, locale: Locale = "sk") {
  return `${blogPrefix(locale)}${year}/`;
}

export function sortPosts(posts: BlogPost[]) {
  return [...posts].sort(
    (left, right) => (right.data.date?.getTime() ?? 0) - (left.data.date?.getTime() ?? 0),
  );
}

export function translationGroup(posts: BlogPost[], key: string) {
  const group: Partial<Record<Locale, BlogPost>> = {};
  for (const post of posts) {
    if (postTranslationKey(post) !== key) continue;
    const locale = postLang(post);
    if (!group[locale]) group[locale] = post;
  }
  return group;
}

/**
 * Pick one post per translation group for a locale: the locale's own version
 * when it exists, otherwise the English original.
 */
export function localizedPosts(posts: BlogPost[], locale: Locale) {
  const groups = new Map<string, BlogPost[]>();
  for (const post of posts) {
    const key = postTranslationKey(post);
    const group = groups.get(key);
    if (group) group.push(post);
    else groups.set(key, [post]);
  }

  const selected: BlogPost[] = [];
  for (const group of groups.values()) {
    const preferred =
      group.find((post) => postLang(post) === locale) ??
      group.find((post) => postLang(post) === "en") ??
      group[0];
    if (preferred) selected.push(preferred);
  }
  return sortPosts(selected);
}

export function postsInLocale(posts: BlogPost[], locale: Locale) {
  return sortPosts(posts.filter((post) => postLang(post) === locale));
}

export function postAlternatePaths(post: BlogPost, allPosts: BlogPost[]) {
  const group = translationGroup(allPosts, postTranslationKey(post));
  const paths: Partial<Record<Locale, string>> = {};
  for (const locale of blogLocales) {
    const translated = group[locale];
    if (translated) paths[locale] = postPath(translated);
  }
  return paths;
}

function collectCanonicalTerms(
  posts: BlogPost[],
  getValues: (post: BlogPost) => string[],
  canonical: (term: string) => CanonicalTerm,
): BlogTerm[] {
  const groups = new Map<string, { name: string; posts: Map<string, BlogPost> }>();

  for (const post of posts) {
    for (const value of getValues(post)) {
      const term = canonical(value);
      if (!term.slug) continue;
      let group = groups.get(term.slug);
      if (!group) {
        group = { name: term.name, posts: new Map() };
        groups.set(term.slug, group);
      }
      group.posts.set(post.id, post);
    }
  }

  return [...groups.entries()]
    .map(([slug, group]) => ({ slug, name: group.name, posts: [...group.posts.values()] }))
    .sort((left, right) => left.name.localeCompare(right.name));
}

export function collectTags(posts: BlogPost[]) {
  return collectCanonicalTerms(posts, (post) => splitTerms(post.data.tags), canonicalTag);
}

export function collectCategories(posts: BlogPost[]) {
  return collectCanonicalTerms(posts, (post) => splitTerms(post.data.categories), canonicalCategory);
}
