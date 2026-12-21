import type { Locale } from "../content/site";
import { scoredProfessions, type ScoredProfession } from "./aiExposure";
import { professionsEn, sectorEn, marketNoteEn } from "./professionsEn";
import { professionsSr, sectorSr, marketNoteSr } from "./professionsSr";

export function getProfessions(locale: Locale): ScoredProfession[] {
  if (locale === "sk") return scoredProfessions;

  const professionMap = locale === "en" ? professionsEn : professionsSr;
  const sectorMap = locale === "en" ? sectorEn : sectorSr;
  const noteMap = locale === "en" ? marketNoteEn : marketNoteSr;

  return scoredProfessions.map((profession) => ({
    ...profession,
    title: professionMap[profession.id]?.title ?? profession.title,
    why: professionMap[profession.id]?.why ?? profession.why,
    sector: sectorMap[profession.sector] ?? profession.sector,
    marketNote: profession.marketNote ? noteMap[profession.id] ?? profession.marketNote : undefined,
  }));
}
