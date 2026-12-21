import type { BlogPost } from "../lib/blog";
import { canonicalCategory, canonicalTag, postCategories, postTags } from "../lib/blog";

export interface Topic {
  slug: string;
  name: string;
  nameSk: string;
  description: string;
  descriptionSk: string;
  categories: string[];
  tags: string[];
}

export const topics: Topic[] = [
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    nameSk: "Kyberbezpečnosť",
    description: "Application security, DevSecOps, network defense, and AI security in practice.",
    descriptionSk: "Bezpečnosť aplikácií, DevSecOps, obrana siete a bezpečnosť AI v praxi.",
    categories: ["Cybersecurity"],
    tags: [],
  },
  {
    slug: "ai",
    name: "AI",
    nameSk: "AI",
    description: "Private AI infrastructure, LLM performance, RAG security, and responsible adoption.",
    descriptionSk: "Súkromná AI infraštruktúra, výkon LLM, bezpečnosť RAG a zodpovedné nasadenie.",
    categories: ["AI"],
    tags: ["ai-security", "llm", "rag"],
  },
  {
    slug: "legacy-systems",
    name: "Legacy systems",
    nameSk: "Staré systémy",
    description: "Oracle, PL/SQL, XML, and databases—notes from keeping old systems useful.",
    descriptionSk: "Oracle, PL/SQL, XML a databázy – poznámky o udržaní starých systémov užitočných.",
    categories: ["Oracle & PL/SQL", "Database", "XML & XSLT"],
    tags: [],
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    nameSk: "Cloud & DevOps",
    description: "AWS, Terraform, serverless architecture, and operational tooling.",
    descriptionSk: "AWS, Terraform, serverless architektúra a prevádzkové nástroje.",
    categories: ["Cloud & DevOps"],
    tags: [],
  },
];

export function postsForTopic(posts: BlogPost[], topic: Topic) {
  const categorySlugs = new Set(topic.categories.map((category) => canonicalCategory(category).slug));
  const tagSlugs = new Set(topic.tags.map((tag) => canonicalTag(tag).slug));

  return posts.filter((post) => {
    const postCategorySlugs = postCategories(post.data.categories).map(
      (category) => canonicalCategory(category).slug,
    );
    const postTagSlugs = postTags(post.data.tags).map((tag) => canonicalTag(tag).slug);
    return (
      postCategorySlugs.some((slug) => categorySlugs.has(slug)) ||
      postTagSlugs.some((slug) => tagSlugs.has(slug))
    );
  });
}
