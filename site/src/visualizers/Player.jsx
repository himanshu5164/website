import { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useStore } from '../lib/store.jsx';

const SPEEDS = [2200, 1600, 1200, 800, 450]; // milliseconds per step, slow to fast

const TEXT = {
  en: { player: 'Step player', reset: 'Reset', speed: 'Speed', vars: 'Right now', code: 'Pseudocode', run: 'Dry-run table', happens: 'What happens', state: 'State', empty: 'Rows appear as you step.', keys: 'Tap the animation, then use ← and → to step, Space to play or pause.' },
  hinglish: { player: 'Step player', reset: 'Reset', speed: 'Speed', vars: 'Abhi', code: 'Pseudocode', run: 'Dry-run table', happens: 'Kya hua', state: 'State', empty: 'Step karoge toh rows aayengi.', keys: 'Animation pe tap karo, phir ← → se step, Space se play ya pause.' },
};

// A small lab around a list of frames: canvas, controls, live values, pseudocode with the
// current line lit, and a dry-run table that fills up. Give it a new key to start over.
//   say(frame) caption · code [[text, ...keys]] · panel(frame, index) [[label, value]] · state(frame) text
export default function Player({ frames, say, code, panel, state, children }) {
  const { t, lang } = useStore();
  const L = TEXT[lang];
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(3);
  const table = useRef(null);
  const last = frames.length - 1;
  const now = Math.min(at, last);
  const frame = frames[now];

  useEffect(() => {
    if (!playing) return undefined;
    if (at >= last) {
      setPlaying(false);
      return undefined;
    }
    const id = setTimeout(() => setAt((a) => a + 1), SPEEDS[speed - 1]);
    return () => clearTimeout(id);
  }, [playing, at, last, speed]);

  // keep the newest row of the dry-run table in view without moving the page
  useEffect(() => {
    if (table.current) table.current.scrollTop = table.current.scrollHeight;
  }, [now]);

  const move = (to) => {
    setPlaying(false);
    setAt(Math.max(0, Math.min(last, to)));
  };
  const toggle = () => {
    if (now >= last) setAt(0);
    setPlaying(now >= last || !playing);
  };
  const onKeyDown = (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowLeft') move(now - 1);
    else if (e.key === 'ArrowRight') move(now + 1);
    else if (e.key === ' ' && e.target === e.currentTarget) toggle();
    else return;
    e.preventDefault();
  };

  return (
    <div className="lab" tabIndex={0} role="group" aria-label={L.player} onKeyDown={onKeyDown}>
      <div className="lab-grid">
        <div className="lab-main">
          <div className="lab-canvas">{children(frame)}</div>
          <p className="widget-say say-block lab-say" aria-live="polite">
            {say(frame)}
          </p>
          <div className="stepper">
            <button className="btn btn-quiet btn-icon" onClick={() => move(now - 1)} disabled={now === 0} aria-label={t.stepBack}>
              <Icon name="back" />
            </button>
            <button className="btn btn-ink" onClick={toggle}>
              <Icon name={playing ? 'pause' : 'play'} size={14} />
              {playing ? t.pause : now >= last ? t.restart : t.play}
            </button>
            <button className="btn btn-quiet btn-icon" onClick={() => move(now + 1)} disabled={now >= last} aria-label={t.stepForward}>
              <Icon name="forward" />
            </button>
            <span className="stepper-count">
              {t.step} {now + 1} {t.of} {frames.length}
            </span>
          </div>
          <div className="lab-tools">
            <button className="btn btn-quiet lab-reset" onClick={() => move(0)} disabled={now === 0}>
              {L.reset}
            </button>
            <label className="lab-speed">
              {L.speed}
              <input type="range" min="1" max={SPEEDS.length} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
            </label>
          </div>
        </div>
        <div className="lab-side">
          {panel && (
            <div className="lab-panel">
              <p className="lab-head">{L.vars}</p>
              <dl className="lab-vars">
                {panel(frame, now).map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd className="num">{value === '' ? '—' : value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <div className="lab-panel">
            <p className="lab-head">{L.code}</p>
            <div className="lab-code">
              {code.map(([text, ...keys]) => (
                <div key={text} className={keys.includes(frame.key ?? frame.say[0]) ? 'is-on' : undefined} aria-current={keys.includes(frame.key ?? frame.say[0]) ? 'step' : undefined}>
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="lab-panel">
        <p className="lab-head">{L.run}</p>
        {now === 0 ? (
          <p className="lab-empty">{L.empty}</p>
        ) : (
          <div className="lab-run" ref={table} tabIndex={0} role="region" aria-label={L.run}>
            <table>
              <thead>
                <tr>
                  <th>{t.step}</th>
                  <th>{L.happens}</th>
                  <th>{L.state}</th>
                </tr>
              </thead>
              <tbody>
                {frames.slice(1, now + 1).map((f, i) => (
                  <tr key={i}>
                    <td className="num">{i + 2}</td>
                    <td>{say(f)}</td>
                    <td className="num">{state(f)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <p className="widget-caption">{L.keys}</p>
    </div>
  );
}
