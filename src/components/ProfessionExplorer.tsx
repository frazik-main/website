import { useMemo, useState, type CSSProperties } from "react";
import { bandFor, exposureBands, scoredProfessions, type ScoredProfession } from "../data/aiExposure";

function normalize(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function MiniRing({ profession }: { profession: ScoredProfession }) {
  const band = bandFor(profession.exposure);
  return (
    <div
      className="agx-ring"
      style={{ "--band": band.color, "--value": `${profession.exposure}%` } as CSSProperties}
      aria-label={`Expozícia ${profession.exposure} percent, ${band.label}`}
    >
      <div className="agx-ring-inner">
        <strong>{profession.exposure}</strong>
        <span>%</span>
      </div>
    </div>
  );
}

export default function ProfessionExplorer() {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("Všetky");
  const [showAll, setShowAll] = useState(false);

  const sorted = useMemo(
    () => [...scoredProfessions].sort((left, right) => right.exposure - left.exposure || left.title.localeCompare(right.title, "sk")),
    [],
  );
  const sectors = useMemo(() => ["Všetky", ...Array.from(new Set(sorted.map((item) => item.sector))).sort((a, b) => a.localeCompare(b, "sk"))], [sorted]);

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    return sorted.filter((item) => {
      if (sector !== "Všetky" && item.sector !== sector) return false;
      if (!needle) return true;
      return normalize(`${item.title} ${item.sector} ${item.why}`).includes(needle);
    });
  }, [query, sector, sorted]);

  const visible = showAll || query.trim() || sector !== "Všetky" ? filtered : filtered.slice(0, 12);

  return (
    <section className="agx" id="profesie" aria-labelledby="profesie-heading">
      <div className="agx-head">
        <p className="eyebrow">Slovník profesií</p>
        <h2 id="profesie-heading">Nájdite svoju profesiu</h2>
        <p>
          Prezrite si expozíciu {sorted.length} profesií na slovenskom trhu. Skóre vychádza z podielu textových,
          rutinných, digitálnych a fyzických úloh – nie z toho, či práca „zmizne“.
        </p>
      </div>

      <div className="agx-controls">
        <label className="agx-search">
          <span className="agx-search-icon" aria-hidden="true">⌕</span>
          <span className="sr-only">Hľadať profesiu</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Napríklad: učiteľ, programátor, účtovník…"
          />
        </label>
        <div className="agx-sectors" role="group" aria-label="Filtrovať podľa oblasti">
          {sectors.map((item) => (
            <button
              key={item}
              type="button"
              className={sector === item ? "agx-chip agx-chip-active" : "agx-chip"}
              onClick={() => setSector(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="agx-legend" aria-label="Legenda expozície">
        {exposureBands.map((band) => (
          <span key={band.key}>
            <i style={{ background: band.color }} /> {band.label}
          </span>
        ))}
      </div>

      <p className="agx-count" aria-live="polite">
        Zobrazených {visible.length} z {filtered.length} profesií
        {sector !== "Všetky" || query.trim() ? " (filtrované)" : ""}
      </p>

      {filtered.length === 0 ? (
        <p className="agx-empty">Pre tento výraz sa nenašla žiadna profesia. Skúste iné slovo alebo oblasť.</p>
      ) : (
        <div className="agx-grid">
          {visible.map((profession) => {
            const band = bandFor(profession.exposure);
            return (
              <article key={profession.id} className="agx-card" style={{ "--band": band.color } as CSSProperties}>
                <div className="agx-card-main">
                  <span className="agx-sector">{profession.sector}</span>
                  <h3>{profession.title}</h3>
                  <p className="agx-why">{profession.why}</p>
                  <div className="agx-meta">
                    <span>{profession.salary.toLocaleString("sk-SK")} € hrubá / mes.</span>
                    <span>·</span>
                    <span>dopyt: {profession.demand}</span>
                  </div>
                  <span className="agx-band-label" style={{ color: "#120b1b", background: band.color }}>{band.label}</span>
                </div>
                <div className="agx-card-side">
                  <MiniRing profession={profession} />
                </div>
              </article>
            );
          })}
        </div>
      )}

      {!showAll && !query.trim() && sector === "Všetky" && filtered.length > 12 && (
        <div className="agx-more">
          <button type="button" className="button" onClick={() => setShowAll(true)}>
            Zobraziť všetkých {filtered.length} profesií
          </button>
        </div>
      )}
    </section>
  );
}
