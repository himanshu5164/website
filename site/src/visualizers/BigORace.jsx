import { useEffect, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useStore } from '../lib/store.jsx';
import { binaryWorstCase } from '../lib/steps.js';

const SIZES = [10, 100, 1000, 10000, 100000, 1000000];
const LOOKS_PER_SECOND = 8; // slow enough to watch every look
const fmt = (n) => n.toLocaleString('en-IN');
// Axis labels in Indian units: 1K, 10K, 1L (1 lakh = 1,00,000), 10L
const axis = (v) => (v >= 100000 ? `${v / 100000}L` : v >= 1000 ? `${v / 1000}K` : String(v));

function duration(seconds) {
  if (seconds < 90) return `${Math.round(seconds)} s`;
  if (seconds < 5400) return `${Math.round(seconds / 60)} min`;
  if (seconds < 172800) return `${Math.round(seconds / 3600)} h`;
  return `${Math.round(seconds / 86400)} days`;
}

// Both searches do one look per tick. Binary search finishes almost at once; linear barely starts.
// Counts come from the formulas (n and floor(log2 n) + 1), so a million costs nothing to show.
export default function BigORace() {
  const { t } = useStore();
  const [sizeIndex, setSizeIndex] = useState(5);
  const [ticks, setTicks] = useState(0);
  const [running, setRunning] = useState(false);
  const n = SIZES[sizeIndex];
  const b = binaryWorstCase(n);
  const linearLooks = Math.min(ticks, n);
  const binaryLooks = Math.min(ticks, b);

  useEffect(() => {
    if (!running) return undefined;
    if (ticks >= n) {
      setRunning(false);
      return undefined;
    }
    const id = setTimeout(() => setTicks((x) => x + 1), 1000 / LOOKS_PER_SECOND);
    return () => clearTimeout(id);
  }, [running, ticks, n]);

  const reset = (i) => {
    setSizeIndex(i);
    setTicks(0);
    setRunning(false);
  };

  const binaryDone = ticks >= b;
  const linearDone = ticks >= n;
  return (
    <figure className="widget">
      <p className="widget-title">{t.raceTitle}</p>
      <label className="race-size">
        <span>
          {t.arraySize}: <strong className="num">{fmt(n)}</strong>
        </span>
        <input type="range" min={0} max={SIZES.length - 1} step={1} value={sizeIndex} onChange={(e) => reset(Number(e.target.value))} aria-valuetext={fmt(n)} />
      </label>

      <div className="lanes">
        <Lane name={t.linear} looks={linearLooks} total={n} t={t} done={linearDone} />
        <Lane name={t.binary} looks={binaryLooks} total={b} t={t} done={binaryDone} />
      </div>

      <p className="widget-say" aria-live="polite">
        {linearDone ? t.raceBothDone(fmt(b), fmt(n)) : binaryDone ? t.raceBinaryDone(fmt(b), fmt(linearLooks), fmt(n)) : ' '}
        {binaryDone && !linearDone && <> {t.atThisSpeed(duration(n / LOOKS_PER_SECOND))}</>}
      </p>

      <div className="stepper">
        {!running && ticks === 0 && (
          <button className="btn btn-ink" onClick={() => setRunning(true)}>
            <Icon name="play" size={14} /> {t.raceStart}
          </button>
        )}
        {(running || ticks > 0) && !linearDone && (
          <button className="btn btn-quiet" onClick={() => { setTicks(n); setRunning(false); }}>
            <Icon name="forward" /> {t.finishLinear}
          </button>
        )}
        {ticks > 0 && (
          <button className="btn btn-quiet" onClick={() => reset(sizeIndex)}>
            <Icon name="restart" /> {t.raceAgain}
          </button>
        )}
      </div>

      <Graph t={t} n={n} />
    </figure>
  );
}

function Lane({ name, looks, total, t, done }) {
  const pct = total ? (looks / total) * 100 : 0;
  return (
    <div className={`lane${done ? ' is-done' : ''}`}>
      <div className="lane-head">
        <span>{name}</span>
        <span className="num">
          {fmt(looks)} / {fmt(total)} {t.looks}
        </span>
      </div>
      <div className="lane-track" role="progressbar" aria-label={name} aria-valuemin={0} aria-valuemax={total} aria-valuenow={looks}>
        <div className="lane-fill" style={{ width: `${Math.max(pct, looks ? 0.6 : 0)}%` }} />
      </div>
    </div>
  );
}

// Both axes on a log scale: linear search is the rising diagonal, binary search stays near the floor.
function Graph({ t, n }) {
  const W = 320;
  const H = 170;
  const pad = { l: 44, r: 12, t: 10, b: 28 };
  const x = (v) => pad.l + (Math.log10(v) - 1) / 5 * (W - pad.l - pad.r);
  const y = (v) => H - pad.b - Math.log10(Math.max(v, 1)) / 6 * (H - pad.t - pad.b);
  const pts = (f) => SIZES.map((s) => `${x(s)},${y(f(s))}`).join(' ');
  return (
    <figure className="graph">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.graphCaption}>
        {[1, 10, 100, 1000, 10000, 100000, 1000000].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="graph-grid" />
            <text x={pad.l - 6} y={y(v) + 3} className="graph-tick" textAnchor="end">
              {axis(v)}
            </text>
          </g>
        ))}
        {SIZES.map((s) => (
          <text key={s} x={x(s)} y={H - 10} className="graph-tick" textAnchor="middle">
            {axis(s)}
          </text>
        ))}
        <line x1={x(n)} x2={x(n)} y1={pad.t} y2={H - pad.b} className="graph-now" />
        <polyline points={pts((s) => s)} className="graph-line graph-linear" />
        <polyline points={pts(binaryWorstCase)} className="graph-line graph-binary" />
        <text x={x(100000) - 4} y={y(100000) - 8} className="graph-label" textAnchor="end">
          {t.linear}
        </text>
        <text x={W - pad.r} y={y(20) - 8} className="graph-label" textAnchor="end">
          {t.binary}
        </text>
      </svg>
      <figcaption className="widget-caption">{t.graphCaption}</figcaption>
    </figure>
  );
}
