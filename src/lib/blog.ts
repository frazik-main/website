import type { CollectionEntry } from "astro:content";
import { categoryGroups, tagGroups } from "../data/taxonomy.mjs";

export type BlogPost = CollectionEntry<"blog">;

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

export function postSlug(post: BlogPost) {
  return post.id.replace(/^\d{4}-\d{2}-\d{2}-?/, "").replace(/\.(md|mdx)$/, "");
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

export function postPath(post: BlogPost) {
  return `/blog/${postYear(post)}/${postSlug(post)}/`;
}

export function tagPath(slug: string) {
  return `/blog/tag/${slug}/`;
}

export function categoryPath(slug: string) {
  return `/blog/category/${slug}/`;
}

export function yearPath(year: string) {
  return `/blog/${year}/`;
}

export function sortPosts(posts: BlogPost[]) {
  return [...posts].sort(
    (left, right) => (right.data.date?.getTime() ?? 0) - (left.data.date?.getTime() ?? 0),
  );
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
