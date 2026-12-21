import type { BlogPost } from "../lib/blog";
import { canonicalCategory, canonicalTag, postCategories, postTags } from "../lib/blog";

export interface Topic {
  slug: string;
  name: string;
  nameSk: string;
  nameSr: string;
  description: string;
  descriptionSk: string;
  descriptionSr: string;
  categories: string[];
  tags: string[];
}

export const topics: Topic[] = [
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    nameSk: "Kyberbezpečnosť",
    nameSr: "Kibernetička bezbednost",
    description: "Application security, DevSecOps, network defense, and AI security in practice.",
    descriptionSk: "Bezpečnosť aplikácií, DevSecOps, obrana siete a bezpečnosť AI v praxi.",
    descriptionSr: "Bezbednost aplikacija, DevSecOps, odbrana mreže i bezbednost AI u praksi.",
    categories: ["Cybersecurity"],
    tags: [],
  },
  {
    slug: "ai",
    name: "AI",
    nameSk: "AI",
    nameSr: "AI",
    description: "Private AI infrastructure, LLM performance, RAG security, and responsible adoption.",
    descriptionSk: "Súkromná AI infraštruktúra, výkon LLM, bezpečnosť RAG a zodpovedné nasadenie.",
    descriptionSr: "Privatna AI infrastruktura, performanse LLM-a, bezbednost RAG-a i odgovorno uvođenje.",
    categories: ["AI"],
    tags: ["ai-security", "llm", "rag"],
  },
  {
    slug: "legacy-systems",
    name: "Legacy systems",
    nameSk: "Staré systémy",
    nameSr: "Stari sistemi",
    description: "Oracle, PL/SQL, XML, and databases—notes from keeping old systems useful.",
    descriptionSk: "Oracle, PL/SQL, XML a databázy – poznámky o udržaní starých systémov užitočných.",
    descriptionSr: "Oracle, PL/SQL, XML i baze podataka — beleške o održavanju starih sistema korisnim.",
    categories: ["Oracle & PL/SQL", "Database", "XML & XSLT"],
    tags: [],
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    nameSk: "Cloud & DevOps",
    nameSr: "Cloud & DevOps",
    description: "AWS, Terraform, serverless architecture, and operational tooling.",
    descriptionSk: "AWS, Terraform, serverless architektúra a prevádzkové nástroje.",
    descriptionSr: "AWS, Terraform, serverless arhitektura i operativni alati.",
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
