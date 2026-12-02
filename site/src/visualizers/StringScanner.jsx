import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import CodeLines from './CodeLines.jsx';
import { useStore } from '../lib/store.jsx';
import { code } from '../lib/content.js';
import { palindromeSteps } from '../lib/steps.js';

// Type any word and watch two fingers check it for a palindrome, one pair at a time.
const clean = (v) => v.toLowerCase().replace(/[^a-z]/g, '').slice(0, 12);

export default function StringScanner() {
  const { t } = useStore();
  const [draft, setDraft] = useState('racecar');
  const [word, setWord] = useState('racecar');
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = useMemo(() => palindromeSteps(word), [word]);
  const last = steps.length - 1;
  const now = Math.min(at, last);
  const s = steps[now];

  useEffect(() => {
    if (!playing) return undefined;
    if (at >= last) {
      setPlaying(false);
      return undefined;
    }
    const id = setTimeout(() => setAt((a) => a + 1), 1100);
    return () => clearTimeout(id);
  }, [playing, at, last]);

  // Pairs that matched in earlier steps stay marked.
  const matched = new Set(steps.slice(0, now).filter((x) => x.kind === 'match').flatMap((x) => [x.i, x.j]));
  const say =
    s.kind === 'start'
      ? t.scanStart(word.length - 1)
      : s.kind === 'match'
        ? t.scanMatch(s.i, s.j, word[s.i])
        : s.kind === 'mismatch'
          ? t.scanMismatch(s.i, s.j, word[s.i], word[s.j])
          : t.scanYes(word);

  return (
    <figure className="widget">
      <p className="widget-title">{t.scanTitle}</p>
      <div className="widget-params">
        <label>
          {t.scanWord}
          <input
            className="text-field"
            value={draft}
            maxLength={12}
            spellCheck={false}
            autoCapitalize="off"
            onChange={(e) => {
              setDraft(e.target.value);
              const w = clean(e.target.value);
              if (w) {
                setWord(w);
                setAt(0);
                setPlaying(false);
              }
            }}
          />
        </label>
        <p className="widget-note">{t.scanNote}</p>
      </div>

      <div className="array-scroll">
        <ol className="array" aria-label={t.scanTitle} style={{ '--n': word.length }}>
          {[...word].map((c, k) => {
            const here = (s.kind === 'match' || s.kind === 'mismatch') && (k === s.i || k === s.j);
            const cls = s.kind === 'yes' || matched.has(k) ? ' is-done' : here && s.kind === 'mismatch' ? ' is-bad' : here ? ' is-lit' : '';
            const marks = s.kind === 'yes' ? [] : [k === s.i && 'i', k === s.j && 'j'].filter(Boolean);
            return (
              <li key={k} className={`cell${cls}`}>
                <span className="cell-value">{c}</span>
                <span className="cell-index">{k}</span>
                <span className="cell-markers is-code">
                  {marks.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="widget-say" aria-live="polite">
        {say}
      </p>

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
          {t.step} {now + 1} {t.of} {steps.length}
        </span>
      </div>

      <CodeLines source={code('ch03/03_palindrome.cpp')} from={7} to={18} mark={s.line} />
    </figure>
  );
}
