import { useMemo, useRef, useState, type CSSProperties } from "react";
import {
  bandFor,
  exposureWeights,
  scoredProfessions,
  type ScoredProfession,
} from "../data/aiExposure";

const FEATURED = ["predavac", "ucebnik", "programator", "zdravotna-sestra", "uctovnik"];

type SortMode = "title" | "exposure-desc" | "exposure-asc";

const COMPONENTS: {
  key: "textData" | "routine" | "digital" | "physical";
  label: string;
  weight: number;
  color: string;
  note?: string;
}[] = [
  { key: "textData", label: "Práca s textom a dátami", weight: exposureWeights.textData, color: "#1f5e52" },
  { key: "routine", label: "Rutinnosť a opakovateľnosť", weight: exposureWeights.routine, color: "#4d7a70" },
  { key: "digital", label: "Digitálny výstup", weight: exposureWeights.digital, color: "#6b7f95" },
  { key: "physical", label: "Fyzická prítomnosť", weight: exposureWeights.physical, color: "#9aa8a2", note: "znižuje expozíciu" },
];

function normalize(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function percentLabel(weight: number) {
  return `${Math.round(weight * 100)} %`;
}

function DetailPanel({ profession }: { profession: ScoredProfession }) {
  const band = bandFor(profession.exposure);

  return (
    <article className="js-detail" style={{ "--band": band.color } as CSSProperties} aria-live="polite">
      <div className="js-detail-head">
        <p className="js-detail-sector">{profession.sector}</p>
        <h2>{profession.title}</h2>
      </div>

      <div className="js-score">
        <div className="js-score-number">
          <span>{profession.exposure}</span>
          <small>/ 100</small>
        </div>
        <div className="js-score-note">
          <p className="js-score-band">{band.label} expozícia</p>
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
          <p className="js-band-blurb">{band.blurb}</p>
        </div>
      </div>

      <div className="js-detail-section">
        <h3>Prečo tento výsledok</h3>
        <p className="js-why">{profession.why}</p>
        <div className="js-bars">
          {COMPONENTS.map((component) => {
            const value = profession[component.key];
            return (
              <div className="js-bar-row" key={component.key}>
                <div className="js-bar-head">
                  <span>
                    {component.label}
                    <em>váha {percentLabel(component.weight)}{component.note ? ` · ${component.note}` : ""}</em>
                  </span>
                  <strong>{value}</strong>
                </div>
                <div className="js-bar">
                  <i style={{ width: `${value}%`, background: component.color }} />
                </div>
              </div>
            );
          })}
        </div>
        <p className="js-formula">
          0,38 × text a dáta + 0,27 × rutina + 0,20 × digitál + 0,15 × (100 − fyzická práca) ={" "}
          <strong>{profession.exposure}</strong>
        </p>
      </div>

      <div className="js-market">
        <div>
          <span>Priemerná ponúkaná mzda</span>
          <strong>{profession.salary.toLocaleString("sk-SK")} €</strong>
          <small>hrubá / mesiac, orientačne</small>
        </div>
        <div>
          <span>Dopyt na Profesii</span>
          <strong>{profession.demand}</strong>
          <small>orientačne</small>
        </div>
        <div>
          <span>Oblasť</span>
          <strong>{profession.sector}</strong>
          <small>celý trh SR</small>
        </div>
      </div>

      {profession.marketNote && <p className="js-market-note">{profession.marketNote}</p>}

      <p className="js-detail-foot">
        Expozícia hovorí o podiele úloh, ktoré AI zvládne zrýchliť alebo prebrať. Neznamená, že práca
        zmizne. <a href="#metodika">Ako počítame expozíciu</a>
      </p>
    </article>
  );
}

export default function JobSafeCalculator() {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("Všetky");
  const [sort, setSort] = useState<SortMode>("title");
  const [selectedId, setSelectedId] = useState("administrativny-pracovnik");
  const detailRef = useRef<HTMLDivElement>(null);

  const sorted = useMemo(
    () => [...scoredProfessions].sort((left, right) => left.title.localeCompare(right.title, "sk")),
    [],
  );
  const sectors = useMemo(
    () => ["Všetky", ...Array.from(new Set(sorted.map((item) => item.sector))).sort((a, b) => a.localeCompare(b, "sk"))],
    [sorted],
  );

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    const matches = sorted.filter((item) => {
      if (sector !== "Všetky" && item.sector !== sector) return false;
      if (!needle) return true;
      return normalize(`${item.title} ${item.sector}`).includes(needle);
    });
    if (sort === "exposure-desc") {
      return [...matches].sort((left, right) => right.exposure - left.exposure || left.title.localeCompare(right.title, "sk"));
    }
    if (sort === "exposure-asc") {
      return [...matches].sort((left, right) => left.exposure - right.exposure || left.title.localeCompare(right.title, "sk"));
    }
    return matches;
  }, [query, sector, sort, sorted]);

  const selected = filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? null;

  function selectProfession(id: string) {
    setSelectedId(id);
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 900px)").matches) {
      window.setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 40);
    }
  }

  function pickFeatured(id: string) {
    setQuery("");
    setSector("Všetky");
    selectProfession(id);
  }

  const featured = FEATURED.map((id) => sorted.find((item) => item.id === id)).filter(
    (item): item is ScoredProfession => Boolean(item),
  );

  return (
    <section className="js-calculator" aria-label="Kalkulačka expozície práce">
      <div className="js-featured">
        <span className="js-featured-label">Často hľadané</span>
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
        <aside className="js-index" aria-label="Zoznam profesií">
          <div className="js-index-head">
            <label className="js-search">
              <span className="sr-only">Hľadať profesiu</span>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M12.8 12.8 17 17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Hľadať profesiu…"
                autoComplete="off"
              />
            </label>
            <div className="js-filter-row">
              <label className="js-select-wrap">
                <span className="sr-only">Oblasť</span>
                <select value={sector} onChange={(event) => setSector(event.target.value)}>
                  {sectors.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>
              <label className="js-select-wrap">
                <span className="sr-only">Zoradenie</span>
                <select value={sort} onChange={(event) => setSort(event.target.value as SortMode)}>
                  <option value="title">Názov (A–Z)</option>
                  <option value="exposure-desc">Expozícia: od najvyššej</option>
                  <option value="exposure-asc">Expozícia: od najnižšej</option>
                </select>
              </label>
            </div>
            <p className="js-count-row">{filtered.length} z {sorted.length} profesií</p>
          </div>

          <div className="js-list" role="listbox" aria-label="Profesie">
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
              <p className="js-empty">
                Pre zadaný výraz sa nenašla žiadna profesia. Skúste iné slovo alebo zvoľte oblasť „Všetky“.
              </p>
            )}
          </div>
        </aside>

        <div className="js-detail-wrap" ref={detailRef}>
          {selected ? (
            <DetailPanel key={selected.id} profession={selected} />
          ) : (
            <div className="js-detail js-detail-empty">
              <p className="js-detail-sector">Výsledok</p>
              <h2>Zadajte iný výraz</h2>
              <p>
                Pre tento výraz momentálne nemáme profesiu v databáze. Skúste všeobecnejší názov, napríklad
                „učiteľ“, „účtovník“ alebo „vodič“.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
