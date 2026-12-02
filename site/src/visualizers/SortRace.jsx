import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useStore } from '../lib/store.jsx';
import { sortSteps } from '../lib/steps.js';

// Three sorts get the same numbers; every tick each one makes one comparison.
const KINDS = ['bubble', 'insertion', 'merge'];
const PRESETS = {
  mixed: [38, 27, 43, 3, 9, 82, 51, 16],
  sorted: [3, 9, 16, 27, 38, 43, 51, 82],
  reversed: [82, 51, 43, 38, 27, 16, 9, 3],
};

export default function SortRace() {
  const { t } = useStore();
  const [preset, setPreset] = useState('mixed');
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const runs = useMemo(() => KINDS.map((k) => sortSteps(k, PRESETS[preset])), [preset]);
  const last = Math.max(...runs.map((r) => r.length)) - 1;
  const now = Math.min(at, last);
  const top = Math.max(...PRESETS[preset]);

  useEffect(() => {
    if (!playing) return undefined;
    if (at >= last) {
      setPlaying(false);
      return undefined;
    }
    const id = setTimeout(() => setAt((a) => a + 1), 450);
    return () => clearTimeout(id);
  }, [playing, at, last]);

  return (
    <figure className="widget">
      <p className="widget-title">{t.sortRaceTitle}</p>
      <div className="segmented is-three" role="group" aria-label={t.raceInput}>
        {Object.keys(PRESETS).map((p) => (
          <button
            key={p}
            aria-pressed={preset === p}
            onClick={() => {
              setPreset(p);
              setAt(0);
              setPlaying(false);
            }}
          >
            {t.racePresets[p]}
          </button>
        ))}
      </div>

      {KINDS.map((kind, k) => {
        const frames = runs[k];
        const frame = frames[Math.min(now, frames.length - 1)];
        const done = now >= frames.length - 1;
        return (
          <div key={kind} className={`race-row${done ? ' is-done' : ''}`}>
            <p className="race-name">
              <span>{t.raceNames[kind]}</span>
              <span className="num">
                {t.raceCount(frame.comparisons)}
                {done ? ` · ${t.raceDone}` : ''}
              </span>
            </p>
            <ol className="bars" aria-label={`${t.raceNames[kind]}: ${frame.a.join(', ')}`}>
              {frame.a.map((v, i) => (
                <li key={v} className={!done && frame.pair.includes(i) ? 'is-lit' : undefined}>
                  <span className="bar" style={{ height: `${8 + (v / top) * 52}px` }} />
                  <span className="bar-value num">{v}</span>
                </li>
              ))}
            </ol>
          </div>
        );
      })}

      <div className="stepper">
        <button className="btn btn-quiet btn-icon" onClick={() => setAt(Math.max(0, now - 1))} disabled={now === 0} aria-label={t.stepBack}>
          <Icon name="back" />
        </button>
        <button
          className="btn btn-ink"
          onClick={() => {
            if (at >= last) {
              setAt(0);
              setPlaying(true);
            } else setPlaying(!playing);
          }}
        >
          <Icon name={playing ? 'pause' : 'play'} size={14} />
          {playing ? t.pause : at >= last ? t.restart : t.play}
        </button>
        <button className="btn btn-quiet btn-icon" onClick={() => setAt(Math.min(last, now + 1))} disabled={now >= last} aria-label={t.stepForward}>
          <Icon name="forward" />
        </button>
        <span className="stepper-count">
          {t.step} {now + 1} {t.of} {last + 1}
        </span>
      </div>
    </figure>
  );
}
