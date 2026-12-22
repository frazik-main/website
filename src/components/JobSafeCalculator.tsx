import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "../content/site";
import { calculatorPath } from "../content/site";
import { getCalculatorCopy } from "../content/calculatorCopy";
import { getResilienceAdvice } from "../content/resilienceAdvice";
import { bandFor, exposureWeights, professionSlug, type ScoredProfession } from "../data/aiExposure";
import { getProfessions } from "../data/localizeProfessions";

const FEATURED = ["predavac", "ucebnik", "programator", "zdravotna-sestra", "uctovnik"];

type SortMode = "title" | "exposure-desc" | "exposure-asc";

const COMPONENT_COLORS = {
  textData: "#1f5e52",
  routine: "#4d7a70",
  digital: "#6b7f95",
  physical: "#9aa8a2",
} as const;

const COMPONENT_KEYS = ["textData", "routine", "digital", "physical"] as const;

function normalize(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function percentLabel(weight: number) {
  return `${Math.round(weight * 100)} %`;
}

function intlLocale(locale: Locale) {
  if (locale === "sk") return "sk-SK";
  if (locale === "sr") return "sr-RS";
  return "en-US";
}

function sortQuery(sort: SortMode) {
  return sort === "title" ? "" : `?sort=${sort}`;
}

function professionUrl(locale: Locale, id: string, sort: SortMode) {
  const path = `${calculatorPath[locale]}${professionSlug(id)}/${sortQuery(sort)}`;
  if (typeof window === "undefined") return path;
  return `${window.location.origin}${path}`;
}

function isSortMode(value: string | null): value is SortMode {
  return value === "title" || value === "exposure-desc" || value === "exposure-asc";
}

interface DetailProps {
  profession: ScoredProfession;
  locale: Locale;
  sort: SortMode;
}

function DetailPanel({ profession, locale, sort }: DetailProps) {
  const copy = getCalculatorCopy(locale);
  const ui = copy.ui;
  const band = bandFor(profession.exposure);
  const bandCopy = copy.bands[band.key];
  const demandKey = profession.demand as keyof typeof ui.demandLabels;
  const demandLabel = ui.demandLabels[demandKey] ?? profession.demand;
  const advice = getResilienceAdvice(locale, profession.id, profession.exposure);
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const url = professionUrl(locale, profession.id, sort);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt(ui.copyLink, url);
    }
  }

  return (
    <article className="js-detail" style={{ "--band": band.color } as CSSProperties} aria-live="polite">
      <div className="js-detail-head">
        <div className="js-detail-top">
          <p className="js-detail-sector">{profession.sector}</p>
          <button type="button" className="js-copy-btn" onClick={copyLink}>
            {copied ? ui.copiedLink : ui.copyLink}
          </button>
        </div>
        <h2>{profession.title}</h2>
      </div>

      <div className="js-score">
        <div className="js-score-number">
          <span>{profession.exposure}</span>
          <small>{ui.scoreSuffix}</small>
        </div>
        <div className="js-score-note">
          <p className="js-score-band">{ui.scoreBand(bandCopy.label)}</p>
          <div className="js-scale" aria-hidden="true">
            <div className="js-scale-track">
              <span className="js-scale-marker" style={{ left: `${profession.exposure}%` }} />
            </div>
            <div className="js-scale-ticks">
              <span>0</span>
              <span>20</span>
              <span>40</span>
              <span>60</span>
              <span>80</span>
              <span>100</span>
            </div>
          </div>
          <p className="js-band-blurb">{bandCopy.blurb}</p>
        </div>
      </div>

      {advice && (
        <section className="js-resilience" aria-labelledby={`resilience-${profession.id}`}>
          <p className="js-resilience-kicker">{advice.kicker}</p>
          <h3 id={`resilience-${profession.id}`}>{advice.title}</h3>
          <div className="js-resilience-grid">
            <div>
              <span>{advice.focus}</span>
              <p>{advice.profile.focus}</p>
            </div>
            <div>
              <span>{advice.training}</span>
              <p>{advice.profile.training}</p>
            </div>
            <div className="js-resilience-key">
              <span>{advice.leverage}</span>
              <p>{advice.profile.leverage}</p>
            </div>
            <div className="js-resilience-pivot">
              <span>{advice.pivot}</span>
              <p>{advice.profile.pivot}</p>
            </div>
          </div>
        </section>
      )}

      <div className="js-detail-section">
        <h3>{ui.whyTitle}</h3>
        <p className="js-why">{profession.why}</p>
        <div className="js-bars">
          {COMPONENT_KEYS.map((key) => {
            const value = profession[key];
            const component = ui.components[key];
            const weight = exposureWeights[key];
            return (
              <div className="js-bar-row" key={key}>
                <div className="js-bar-head">
                  <span>
                    {component.label}
                    <em>
                      {ui.weightLabel} {percentLabel(weight)}
                      {component.note ? ` · ${component.note}` : ""}
                    </em>
                  </span>
                  <strong>{value}</strong>
                </div>
                <div className="js-bar">
                  <i style={{ width: `${value}%`, background: COMPONENT_COLORS[key] }} />
                </div>
              </div>
            );
          })}
        </div>
        <p className="js-formula">
          {ui.formula} = <strong>{profession.exposure}</strong>
        </p>
      </div>

      <div className="js-market">
        <div>
          <span>{ui.salaryLabel}</span>
          <strong>{profession.salary.toLocaleString(intlLocale(locale))} €</strong>
          <small>{ui.salaryNote}</small>
        </div>
        <div>
          <span>{ui.demandLabel}</span>
          <strong>{demandLabel}</strong>
          <small>{ui.demandNote}</small>
        </div>
        <div>
          <span>{ui.sectorLabel}</span>
          <strong>{profession.sector}</strong>
          <small>{ui.sectorNote}</small>
        </div>
      </div>

      {profession.marketNote && <p className="js-market-note">{profession.marketNote}</p>}

      <p className="js-detail-foot">
        {ui.foot} <a href="#metodika">{ui.footLink}</a>
      </p>
    </article>
  );
}

export default function JobSafeCalculator({ locale = "sk", initialProfession }: { locale?: Locale; initialProfession?: string }) {
  const copy = getCalculatorCopy(locale);
  const ui = copy.ui;
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("all");
  const [sort, setSort] = useState<SortMode>("title");
  const [selectedId, setSelectedId] = useState(initialProfession ?? "administrativny-pracovnik");
  const detailRef = useRef<HTMLDivElement>(null);
  const compareLocale = locale === "sr" ? "sr" : locale === "sk" ? "sk" : "en";

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("sort");
    if (isSortMode(value) && value !== "title") setSort(value);
  }, []);

  const sorted = useMemo(
    () => [...getProfessions(locale)].sort((left, right) => left.title.localeCompare(right.title, compareLocale)),
    [locale, compareLocale],
  );
  const sectors = useMemo(
    () => Array.from(new Set(sorted.map((item) => item.sector))).sort((a, b) => a.localeCompare(b, compareLocale)),
    [sorted, compareLocale],
  );

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    const matches = sorted.filter((item) => {
      if (sector !== "all" && item.sector !== sector) return false;
      if (!needle) return true;
      return normalize(`${item.title} ${item.sector}`).includes(needle);
    });
    if (sort === "exposure-desc") {
      return [...matches].sort((left, right) => right.exposure - left.exposure || left.title.localeCompare(right.title, compareLocale));
    }
    if (sort === "exposure-asc") {
      return [...matches].sort((left, right) => left.exposure - right.exposure || left.title.localeCompare(right.title, compareLocale));
    }
    return matches;
  }, [query, sector, sort, sorted, compareLocale]);

  const selected = filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? null;

  function updateUrl(pathname: string, nextSort: SortMode) {
    if (typeof window === "undefined") return;
    const nextUrl = `${pathname}${sortQuery(nextSort)}`;
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (currentUrl !== nextUrl) {
      window.history.replaceState({}, "", nextUrl);
    }
  }

  function handleSortChange(nextSort: SortMode) {
    setSort(nextSort);
    updateUrl(window.location.pathname, nextSort);
  }

  function selectProfession(id: string) {
    setSelectedId(id);
    if (typeof window !== "undefined") {
      updateUrl(`${calculatorPath[locale]}${professionSlug(id)}/`, sort);
      if (window.matchMedia("(max-width: 900px)").matches) {
        window.setTimeout(() => {
          detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 40);
      }
    }
  }

  function pickFeatured(id: string) {
    setQuery("");
    setSector("all");
    selectProfession(id);
  }

  const featured = FEATURED.map((id) => sorted.find((item) => item.id === id)).filter(
    (item): item is ScoredProfession => Boolean(item),
  );

  return (
    <section className="js-calculator" aria-label={ui.sectionLabel}>
      <div className="js-featured">
        <span className="js-featured-label">{ui.featuredLabel}</span>
        <div className="js-featured-list">
          {featured.map((item) => (
            <button
              key={item.id}
              type="button"
              className={selected?.id === item.id ? "js-featured-btn is-active" : "js-featured-btn"}
              onClick={() => pickFeatured(item.id)}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      <div className="js-workspace">
        <aside className="js-index" aria-label={ui.listLabel}>
          <div className="js-index-head">
            <label className="js-search">
              <span className="sr-only">{ui.searchLabel}</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M12.8 12.8 17 17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={ui.searchPlaceholder}
                autoComplete="off"
              />
            </label>
            <div className="js-filter-row">
              <label className="js-select-wrap">
                <span className="sr-only">{ui.areaLabel}</span>
                <select value={sector} onChange={(event) => setSector(event.target.value)}>
                  <option value="all">{ui.allSectors}</option>
                  {sectors.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="js-select-wrap">
                <span className="sr-only">{ui.sortLabel}</span>
                <select value={sort} onChange={(event) => handleSortChange(event.target.value as SortMode)}>
                  <option value="title">{ui.sortTitle}</option>
                  <option value="exposure-desc">{ui.sortExposureDesc}</option>
                  <option value="exposure-asc">{ui.sortExposureAsc}</option>
                </select>
              </label>
            </div>
            <p className="js-count-row">{ui.countLabel(filtered.length, sorted.length)}</p>
          </div>

          <div className="js-list" role="listbox" aria-label={ui.listLabel}>
            {filtered.length > 0 ? (
              filtered.map((item) => {
                const band = bandFor(item.exposure);
                const active = selected?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={active}
                    className={active ? "js-row is-active" : "js-row"}
                    onClick={() => selectProfession(item.id)}
                  >
                    <span className="js-row-main">
                      <strong>{item.title}</strong>
                      <small>{item.sector}</small>
                    </span>
                    <span className="js-row-score">
                      <i style={{ background: band.color }} />
                      {item.exposure}
                    </span>
                  </button>
                );
              })
            ) : (
              <p className="js-empty">{ui.emptyList}</p>
            )}
          </div>
        </aside>

        <div className="js-detail-wrap" ref={detailRef}>
          {selected ? (
            <DetailPanel key={selected.id} profession={selected} locale={locale} sort={sort} />

          ) : (
            <div className="js-detail js-detail-empty">
              <p className="js-detail-sector">{ui.resultSector}</p>
              <h2>{ui.emptyTitle}</h2>
              <p>{ui.emptyText}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
