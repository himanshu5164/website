import { useMemo, useState } from 'react';
import Player from './Player.jsx';
import LabScene from './LabScene.jsx';
import { useStore } from '../lib/store.jsx';
import { DS_LESSONS, readValues, lessonCode } from '../lib/dslab.js';

const TEXT = {
  en: { run: 'Run', start: 'Start again', error: 'Check the input' },
  hinglish: { run: 'Chalao', start: 'Dobara shuru', error: 'Input check karo' },
};

const text = (value, lang) => (value && typeof value === 'object' && 'en' in value ? value[lang === 'hinglish' ? 'hi' : 'en'] : value);

// One lesson of lib/dslab.js: its input boxes on top, then the lab (scene, controls, live values,
// lit pseudocode and the dry-run table).
export default function DsLab({ id, start = {} }) {
  const { lang } = useStore();
  const lesson = DS_LESSONS[id];
  const [draft, setDraft] = useState({ ...lesson.def, ...start });
  const [ran, setRan] = useState({ ...lesson.def, ...start });
  const [error, setError] = useState(null);

  const result = useMemo(() => {
    try {
      const values = readValues(lesson, ran);
      return { values, frames: lesson.gen(values) };
    } catch (e) {
      return { error: e.say ?? { en: e.message, hi: e.message } };
    }
  }, [lesson, ran]);
  const shown = error ?? result.error;
  const fresh = lesson.fields.filter((f) => !f.show || f.show(draft));

  const submit = (e) => {
    e.preventDefault();
    try {
      readValues(lesson, draft);
      lesson.gen(readValues(lesson, draft));
      setError(null);
      setRan(draft);
    } catch (problem) {
      setError(problem.say ?? { en: problem.message, hi: problem.message });
    }
  };
  const change = (f, value) => {
    const next = { ...draft, [f.id]: value };
    setDraft(next);
    // a pick, such as insert or delete, runs at once so the lesson always matches the buttons
    if (f.type === 'pick') {
      try {
        lesson.gen(readValues(lesson, next));
        setError(null);
        setRan(next);
      } catch (problem) {
        setError(problem.say ?? { en: problem.message, hi: problem.message });
      }
    }
  };

  return (
    <figure className="widget">
      <p className="widget-title">{text(lesson.title, lang)}</p>
      <form className="ds-form" onSubmit={submit}>
        {fresh.map((f) => (
          <label key={f.id} className={`ds-field${f.type === 'text' || f.type === 'list' ? ' is-wide' : ''}`}>
            {text(f.label, lang)}
            {f.type === 'pick' ? (
              <select value={draft[f.id]} onChange={(e) => change(f, e.target.value)}>
                {f.options.map(([key, name]) => (
                  <option key={key} value={key}>
                    {text(name, lang)}
                  </option>
                ))}
              </select>
            ) : (
              <input type="text" inputMode={f.type === 'int' ? 'numeric' : 'text'} value={draft[f.id]} onChange={(e) => change(f, e.target.value)} autoComplete="off" spellCheck="false" />
            )}
          </label>
        ))}
        <button className="btn btn-quiet" type="submit">
          {TEXT[lang].run}
        </button>
      </form>
      {shown && (
        <p className="lab-error" role="alert">
          {text(shown, lang)}
        </p>
      )}
      {result.frames && (
        <Player
          key={JSON.stringify(ran)}
          frames={result.frames}
          say={(f) => text(f.say, lang)}
          code={lessonCode(lesson, result.values)}
          panel={(f) => f.rows.map(([label, value]) => [text(label, lang), value])}
          state={(f) => f.state || '—'}
        >
          {(f) => <LabScene scene={f.scene} />}
        </Player>
      )}
    </figure>
  );
}
