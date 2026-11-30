import type { CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export interface BlogTerm {
  slug: string;
  name: string;
  posts: BlogPost[];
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

export function postTags(value: string | string[] | undefined) {
  return splitTerms(value);
}

export function postCategories(value: string | string[] | undefined) {
  return splitTerms(value);
}

export function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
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

function collectTerms(posts: BlogPost[], getValues: (post: BlogPost) => string[]): BlogTerm[] {
  const groups = new Map<string, { names: Map<string, number>; posts: Map<string, BlogPost> }>();

  for (const post of posts) {
    for (const value of getValues(post)) {
      const slug = slugify(value);
      if (!slug) continue;

      let group = groups.get(slug);
      if (!group) {
        group = { names: new Map(), posts: new Map() };
        groups.set(slug, group);
      }

      group.names.set(value, (group.names.get(value) ?? 0) + 1);
      group.posts.set(post.id, post);
    }
  }

  return [...groups.entries()]
    .map(([slug, group]) => {
      const [name] = [...group.names.entries()].sort(
        (left, right) => right[1] - left[1] || left[0].localeCompare(right[0]),
      )[0];
      return { slug, name, posts: [...group.posts.values()] };
    })
    .sort((left, right) => left.name.localeCompare(right.name));
}

export function collectTags(posts: BlogPost[]) {
  return collectTerms(posts, (post) => postTags(post.data.tags));
}

export function collectCategories(posts: BlogPost[]) {
  return collectTerms(posts, (post) => postCategories(post.data.categories));
}
