import { useMemo, useState } from 'react';
import { intro, profile } from '../data';

// The headline is the demo: pick a word and it lights up the words it attends to.
// Weights are illustrative (hand-set scores, softmax per row), not output from a trained model.
const TOKENS = ['I', 'build', 'and', 'evaluate', 'large', 'language', 'model', 'systems.'];
const SCORES: number[][] = [
  // I    build and  eval large lang model sys
  [1.5, 2.0, 0.0, 2.0, 0.0, 0.0, 0.2, 0.4], // I
  [1.2, 1.0, 0.0, 0.3, 0.2, 0.3, 1.5, 2.5], // build
  [0.3, 2.0, 0.5, 2.0, 0.0, 0.0, 0.0, 0.2], // and
  [0.4, 0.8, 0.1, 0.9, 0.3, 1.2, 2.2, 2.2], // evaluate
  [0.0, 0.1, 0.0, 0.2, 0.8, 2.6, 1.8, 0.4], // large
  [0.0, 0.1, 0.0, 0.3, 2.0, 0.8, 2.6, 0.6], // language
  [0.0, 0.5, 0.0, 0.7, 1.2, 2.4, 0.8, 2.0], // model
  [0.2, 1.6, 0.1, 1.6, 0.3, 0.6, 2.4, 0.8], // systems
];
const softmax = (row: number[]) => {
  const e = row.map((x) => Math.exp(x));
  const s = e.reduce((a, b) => a + b, 0);
  return e.map((x) => x / s);
};
const WEIGHTS = SCORES.map(softmax);

export default function Hero() {
  const [active, setActive] = useState(3); // "evaluate" — shows the effect at rest
  const row = WEIGHTS[active];
  const max = Math.max(...row);
  const top = useMemo(
    () => row.map((w, i) => [w, i] as const).filter(([, i]) => i !== active).sort((a, b) => b[0] - a[0]).slice(0, 2).map(([, i]) => TOKENS[i].replace('.', '')),
    [row, active],
  );

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="hero-kicker">{profile.name}, {profile.role}</p>
          <h1 className="sentence" aria-describedby="attn-caption">
            {TOKENS.map((t, i) => {
              const w = row[i] / max; // scale so the strongest link is fully saturated
              return (
                <button
                  key={t}
                  type="button"
                  className="tok"
                  style={{ ['--w' as string]: (Math.pow(w, 1.7) * 0.9).toFixed(3) }}
                  data-hot={w > 0.6 ? 'true' : 'false'}
                  aria-pressed={i === active}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                >
                  {t}
                </button>
              );
            })}
          </h1>
          <p className="sr-only" aria-live="polite">
            “{TOKENS[active].replace('.', '')}” attends most to “{top[0]}” and “{top[1]}”.
          </p>
          <p className="hero-intro">{intro}</p>
          <div className="hero-actions">
            <a className="btn" href={`${import.meta.env.BASE_URL}${profile.resume}`} download>Download résumé</a>
            <a className="text-link" href={`mailto:${profile.email}`}>Email me</a>
            <a className="text-link" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="text-link" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <figure className="attn" aria-hidden="true">
          <div className="attn-grid">
            <span />
            {TOKENS.map((t) => (
              <span key={t} className="attn-col">{t.replace('.', '')}</span>
            ))}
            {WEIGHTS.map((r, i) => (
              <Row key={i} i={i} r={r} active={active} onPick={setActive} />
            ))}
          </div>
          <figcaption id="attn-caption" className="attn-caption">
            Self-attention over the headline. Pick a word to see where it looks; the same mechanism I built in a transformer from scratch. Weights are illustrative.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Row({ i, r, active, onPick }: { i: number; r: number[]; active: number; onPick: (i: number) => void }) {
  const max = Math.max(...r);
  return (
    <>
      <button type="button" tabIndex={-1} className="attn-row" aria-pressed={i === active} onMouseEnter={() => onPick(i)} onClick={() => onPick(i)}>
        {TOKENS[i].replace('.', '')}
      </button>
      {r.map((w, j) => (
        <span
          key={j}
          className={`cell${i === active ? ' on' : ''}`}
          style={{ ['--w' as string]: ((w / max) * 0.95).toFixed(3), ['--d' as string]: i + j }}
          onMouseEnter={() => onPick(i)}
        />
      ))}
    </>
  );
}
