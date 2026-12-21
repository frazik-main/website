import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { bandFor, exposureBands, scoredProfessions, type ExposureBand, type ScoredProfession } from "../data/aiExposure";

type Phase = "intro" | "playing" | "revealed" | "finished";

interface RoundResult {
  id: string;
  title: string;
  sector: string;
  guess: number;
  actual: number;
  points: number;
}

interface ConfettiPiece {
  id: number;
  left: number;
  dx: number;
  rot: number;
  delay: number;
  duration: number;
  color: string;
  width: number;
}

const ROUNDS = 5;
const CONFETTI_COLORS = ["#ff3d9a", "#ff8a4c", "#f6c453", "#4fd1a5", "#6bb8ff", "#ffffff"];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function buildDeck(): ScoredProfession[] {
  const picks = exposureBands.map((band) => {
    const pool = scoredProfessions.filter((profession) => bandFor(profession.exposure).key === band.key);
    return pool[Math.floor(Math.random() * pool.length)];
  });
  return shuffle(picks.filter(Boolean));
}

function pointsForGuess(guess: number, actual: number) {
  return Math.max(0, Math.round(100 - Math.abs(guess - actual) * 2.2));
}

function guessHint(guess: number) {
  if (guess <= 15) return "Myslíš si, že AI sa tejto práce takmer nedotkne.";
  if (guess <= 35) return "Skôr nízka expozícia – AI pomáha len okrajovo.";
  if (guess <= 55) return "Stredná expozícia – časť úloh preberie AI, jadro zostáva.";
  if (guess <= 75) return "Vysoká expozícia – AI výrazne zmení každodennú prácu.";
  if (guess <= 90) return "Veľmi vysoká – väčšina úloh sa dá zrýchliť alebo prebrať.";
  return "Extrémna – myslíš si, že AI zvládne takmer všetko.";
}

function verdictFor(diff: number) {
  if (diff <= 5) return { label: "Trefa do stredy!", tone: "great" };
  if (diff <= 12) return { label: "Veľmi blízko", tone: "good" };
  if (diff <= 25) return { label: "Slušný odhad", tone: "ok" };
  return { label: "Vedľa – ale teraz to už vieš", tone: "off" };
}

function rankFor(average: number) {
  if (average >= 82) return { title: "AI veštec", text: "Vidíš vzorce skôr, než model odpovie." };
  if (average >= 65) return { title: "Taktik trhu", text: "Rozumieš, kde AI zaberie a kde ešte nie." };
  if (average >= 45) return { title: "Hráč v obraze", text: "Máš dobrý prehľad o tom, čo AI mení." };
  return { title: "Odvážny tipujúci", text: "Každý odhad je začiatok rozhovoru o práci." };
}

function makeConfetti(): ConfettiPiece[] {
  return Array.from({ length: 28 }, (_, index) => ({
    id: index,
    left: 4 + Math.random() * 92,
    dx: -120 + Math.random() * 240,
    rot: -320 + Math.random() * 640,
    delay: Math.random() * 0.25,
    duration: 1.5 + Math.random() * 1.1,
    color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
    width: 5 + Math.random() * 6,
  }));
}

function ExposureGauge({ value, band }: { value: number; band: ExposureBand }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }
    let frame = 0;
    const started = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  const radius = 86;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - display / 100);

  return (
    <div className="ag-gauge" style={{ "--band": band.color } as CSSProperties}>
      <svg viewBox="0 0 220 220" role="img" aria-label={`Expozícia AI ${value} percent`}>
        <circle cx="110" cy="110" r="100" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" strokeDasharray="2 7" />
        <circle cx="110" cy="110" r={radius} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="15" />
        <circle
          className="ag-gauge-progress"
          cx="110"
          cy="110"
          r={radius}
          fill="none"
          stroke={band.color}
          strokeWidth="15"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 110 110)"
        />
      </svg>
      <div className="ag-gauge-center">
        <strong>{display}</strong>
        <span>%</span>
      </div>
      <p className="ag-gauge-band" style={{ color: band.color }}>{band.label}</p>
    </div>
  );
}

function StageBackdrop() {
  return (
    <div className="ag-backdrop" aria-hidden="true">
      <span className="ag-orb ag-orb-one" />
      <span className="ag-orb ag-orb-two" />
      <span className="ag-orb ag-orb-three" />
      <div className="ag-grid" />
    </div>
  );
}

export default function AIGame() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [deck, setDeck] = useState<ScoredProfession[]>([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [guess, setGuess] = useState(50);
  const [history, setHistory] = useState<RoundResult[]>([]);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [copied, setCopied] = useState(false);

  const current = deck[roundIndex];
  const total = useMemo(() => history.reduce((sum, round) => sum + round.points, 0), [history]);
  const streak = useMemo(() => {
    let count = 0;
    for (let index = history.length - 1; index >= 0; index -= 1) {
      if (Math.abs(history[index].guess - history[index].actual) <= 10) count += 1;
      else break;
    }
    return count;
  }, [history]);

  useEffect(() => {
    if (phase !== "revealed") return;
    const timer = window.setTimeout(() => setConfetti([]), 3200);
    return () => window.clearTimeout(timer);
  }, [phase, roundIndex]);

  function startGame() {
    setDeck(buildDeck());
    setRoundIndex(0);
    setGuess(50);
    setHistory([]);
    setConfetti([]);
    setCopied(false);
    setPhase("playing");
  }

  function reveal() {
    if (!current) return;
    const points = pointsForGuess(guess, current.exposure);
    const diff = Math.abs(guess - current.exposure);
    setHistory((previous) => [
      ...previous,
      { id: current.id, title: current.title, sector: current.sector, guess, actual: current.exposure, points },
    ]);
    if (diff <= 8) setConfetti(makeConfetti());
    setPhase("revealed");
  }

  function next() {
    if (roundIndex + 1 >= deck.length) {
      setPhase("finished");
      return;
    }
    setRoundIndex((index) => index + 1);
    setGuess(50);
    setConfetti([]);
    setPhase("playing");
  }

  async function share() {
    const average = history.length ? Math.round(total / history.length) : 0;
    const rank = rankFor(average);
    const text = `Zahral som Is my job safe? — calculator for Frazik: ${total} / ${history.length * 100} bodov (${rank.title}). Uhádni, ako veľmi AI zasiahne práce na Slovensku → https://frazik.com/is-my-job-safe/`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.prompt("Skopíruj si svoj výsledok:", text);
    }
  }

  const lastRoundPoints = history[history.length - 1]?.points ?? 0;
  const currentBand = current ? bandFor(current.exposure) : undefined;
  const revealedBand = current ? bandFor(current.exposure) : undefined;

  return (
    <section className="ag-stage" aria-label="Is my job safe? – calculator for Frazik">
      <StageBackdrop />

      {phase !== "intro" && (
        <div className="ag-hud">
          <span className="ag-hud-brand">Is my job safe? <span>calculator for Frazik</span></span>
          <div className="ag-progress" aria-label={`Kolo ${Math.min(roundIndex + 1, ROUNDS)} z ${ROUNDS}`}>
            {Array.from({ length: ROUNDS }, (_, index) => (
              <span
                key={index}
                className={
                  index < history.length
                    ? "ag-progress-dot ag-progress-done"
                    : index === roundIndex && phase !== "finished"
                      ? "ag-progress-dot ag-progress-current"
                      : "ag-progress-dot"
                }
              />
            ))}
          </div>
          <div className="ag-hud-score">
            {streak >= 2 && <span className="ag-streak">Séria {streak}×</span>}
            <span><strong>{total}</strong> bodov</span>
          </div>
        </div>
      )}

      {phase === "intro" && (
        <div className="ag-intro">
          <p className="ag-kicker">Calculator for Frazik · interaktívna hra</p>
          <h2>
            Viete odhadnúť, kde <span className="ag-gradient-text">AI zaberie</span>?
          </h2>
          <p className="ag-intro-lead">
            Päť profesií zo slovenského trhu. Pri každej odhadnite, nakoľko je vystavená umelej inteligencii.
            Odhalenie prinesie skóre, dôvod aj rozklad podľa skutočných úloh práce.
          </p>
          <div className="ag-intro-steps">
            <div>
              <span>01</span>
              <strong>Profesia z trhu</strong>
              <p>Mzda a dopyt podľa verejných dát Profesia.sk.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Váš odhad</strong>
              <p>Posuňte jazdec od 0 do 100 % podľa toho, koľko toho AI zvládne.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Odhalenie a body</strong>
              <p>Čím presnejší odhad, tým viac bodov. Päť kôl, jeden výsledok.</p>
            </div>
          </div>
          <button type="button" className="ag-btn ag-btn-primary ag-btn-large" onClick={startGame}>
            Spustiť výzvu <span aria-hidden="true">→</span>
          </button>
          <p className="ag-small">5 kôl · približne 2 minúty · bez registrácie</p>
        </div>
      )}

      {phase === "playing" && current && (
        <div className="ag-play">
          <div className="ag-profession">
            <div className="ag-profession-top">
              <span className="ag-sector">{current.sector}</span>
              <span className="ag-round-label">Kolo {roundIndex + 1} / {ROUNDS}</span>
            </div>
            <h3 className="ag-job-title">{current.title}</h3>
            <div className="ag-market">
              <div className="ag-market-item">
                <span>Mzda na trhu</span>
                <strong>{current.salary.toLocaleString("sk-SK")} €</strong>
                <small>hrubá / mesiac, orientačne</small>
              </div>
              <div className="ag-market-item">
                <span>Dopyt na Profesii</span>
                <strong>{current.demand}</strong>
                <small>2025</small>
              </div>
            </div>
            {current.marketNote && <p className="ag-market-note">{current.marketNote}</p>}
          </div>

          <div className="ag-guess-panel">
            <p className="ag-label">Aká je expozícia AI?</p>
            <div className="ag-guess-value" aria-live="polite">{guess}<span>%</span></div>
            <p className="ag-guess-hint">{guessHint(guess)}</p>
            <input
              className="ag-slider"
              type="range"
              min={0}
              max={100}
              step={1}
              value={guess}
              onChange={(event) => setGuess(Number(event.target.value))}
              aria-label="Odhad expozície AI v percentách"
              style={{ "--pct": `${guess}%` } as CSSProperties}
            />
            <div className="ag-slider-labels">
              <span>0 % · AI takmer nič</span>
              <span>50 %</span>
              <span>100 % · AI takmer všetko</span>
            </div>
            <button type="button" className="ag-btn ag-btn-primary ag-btn-wide" onClick={reveal}>
              Odhaliť expozíciu <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}

      {phase === "revealed" && current && revealedBand && (
        <div className="ag-reveal" style={{ "--band": revealedBand.color } as CSSProperties}>
          {confetti.length > 0 && (
            <div className="ag-confetti" aria-hidden="true">
              {confetti.map((piece) => (
                <i
                  key={piece.id}
                  style={{
                    left: `${piece.left}%`,
                    width: `${piece.width}px`,
                    height: `${piece.width * 1.7}px`,
                    background: piece.color,
                    animationDelay: `${piece.delay}s`,
                    animationDuration: `${piece.duration}s`,
                    "--dx": `${piece.dx}px`,
                    "--rot": `${piece.rot}deg`,
                  } as CSSProperties}
                />
              ))}
            </div>
          )}

          <div className="ag-reveal-head">
            <div className="ag-reveal-profession">
              <span className="ag-sector">{current.sector}</span>
              <h3>{current.title}</h3>
              <p>
                {current.salary.toLocaleString("sk-SK")} € hrubá / mes. · dopyt: {current.demand}
              </p>
            </div>
            <div className="ag-verdict">
              <span className="ag-verdict-badge">{verdictFor(Math.abs(guess - current.exposure)).label}</span>
              <div className="ag-compare">
                <div>
                  <small>Váš odhad</small>
                  <strong>{guess} %</strong>
                </div>
                <div>
                  <small>Skutočnosť</small>
                  <strong>{current.exposure} %</strong>
                </div>
                <div>
                  <small>Body</small>
                  <strong className="ag-points">+{lastRoundPoints}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="ag-gauge-row">
            <ExposureGauge value={current.exposure} band={revealedBand} />
            <div className="ag-breakdown">
              <p className="ag-label">Prečo tento výsledok?</p>
              <p className="ag-reason">{current.why}</p>
              <div className="ag-bars">
                <div className="ag-bar-row">
                  <div className="ag-bar-top"><span>Práca s textom a dátami</span><em>{current.textData} / 100</em></div>
                  <div className="ag-bar-track"><i style={{ "--value": `${current.textData}%`, background: revealedBand.color } as CSSProperties} /></div>
                </div>
                <div className="ag-bar-row">
                  <div className="ag-bar-top"><span>Rutinnosť a opakovateľnosť</span><em>{current.routine} / 100</em></div>
                  <div className="ag-bar-track"><i style={{ "--value": `${current.routine}%`, background: revealedBand.color } as CSSProperties} /></div>
                </div>
                <div className="ag-bar-row">
                  <div className="ag-bar-top"><span>Digitálny výstup</span><em>{current.digital} / 100</em></div>
                  <div className="ag-bar-track"><i style={{ "--value": `${current.digital}%`, background: revealedBand.color } as CSSProperties} /></div>
                </div>
                <div className="ag-bar-row ag-bar-physical">
                  <div className="ag-bar-top"><span>Fyzická prítomnosť <small>znižuje expozíciu</small></span><em>{current.physical} / 100</em></div>
                  <div className="ag-bar-track"><i style={{ "--value": `${current.physical}%`, background: "#6bb8ff" } as CSSProperties} /></div>
                </div>
              </div>
              <p className="ag-formula">
                0,38 × text a dáta + 0,27 × rutina + 0,20 × digitál + 0,15 × (100 − fyzická práca) = <strong>{current.exposure}</strong>
              </p>
            </div>
          </div>

          {current.marketNote && <p className="ag-market-note ag-reveal-note">{current.marketNote}</p>}
          {currentBand && (
            <p className="ag-band-blurb" style={{ color: revealedBand.color }}>{revealedBand.blurb}</p>
          )}

          <div className="ag-reveal-footer">
            <button type="button" className="ag-btn ag-btn-primary" onClick={next}>
              {roundIndex + 1 >= deck.length ? "Zobraziť výsledok" : "Ďalšia profesia"} <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      )}

      {phase === "finished" && (() => {
        const average = history.length ? Math.round(total / history.length) : 0;
        const rank = rankFor(average);
        const best = history.reduce<RoundResult | null>(
          (top, round) => (!top || Math.abs(round.guess - round.actual) < Math.abs(top.guess - top.actual) ? round : top),
          null,
        );
        const averageError = history.length
          ? Math.round(history.reduce((sum, round) => sum + Math.abs(round.guess - round.actual), 0) / history.length)
          : 0;

        return (
          <div className="ag-result">
            <p className="ag-kicker">Výsledok výzvy</p>
            <h2 className="ag-result-rank">{rank.title}</h2>
            <p className="ag-result-text">{rank.text}</p>
            <div className="ag-result-score">
              <strong>{total}</strong>
              <span>/ {history.length * 100} bodov</span>
            </div>
            <div className="ag-result-stats">
              <div><small>Priemerná odchýlka</small><strong>{averageError} %</strong></div>
              <div><small>Najpresnejší odhad</small><strong>{best ? `${best.title} (${Math.abs(best.guess - best.actual)} %)` : "—"}</strong></div>
              <div><small>Priemerné body</small><strong>{average} / 100</strong></div>
            </div>

            <div className="ag-result-board">
              {history.map((round, index) => (
                <div key={`${round.id}-${index}`} className="ag-result-row">
                  <span className="ag-result-row-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="ag-result-row-title">{round.title}</span>
                  <span className="ag-result-row-nums">{round.guess} % → {round.actual} %</span>
                  <span className="ag-result-row-points">+{round.points}</span>
                </div>
              ))}
            </div>

            <div className="ag-result-actions">
              <button type="button" className="ag-btn ag-btn-primary" onClick={share}>
                {copied ? "Skopírované ✓" : "Zdieľať výsledok"}
              </button>
              <button type="button" className="ag-btn ag-btn-ghost" onClick={startGame}>
                Hrať znova
              </button>
              <a className="ag-btn ag-btn-ghost" href="#profesie">Nájsť svoju profesiu</a>
            </div>

            <div className="ag-promo">
              <div>
                <p className="ag-promo-kicker">Frazik · bezpečná AI pre firmy</p>
                <h3>AI sa nedá len uhádnuť. Dá sa na ňu pripraviť.</h3>
                <p>Pomáham firmám na Slovensku zaviesť AI bezpečne, prakticky a s ľudským dohľadom.</p>
              </div>
              <div className="ag-promo-actions">
                <a className="ag-btn ag-btn-light" href="/services/">Pozrieť služby <span aria-hidden="true">→</span></a>
                <a className="ag-btn ag-btn-ghost" href="/is-my-job-safe/#metodika">Ako sa počíta expozícia</a>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
}
