import { useState, useRef, useEffect } from 'react';
import Icon from './Icon.jsx';
import Markdown from './Markdown.jsx';
import { Editor, Result, CompileErrors, networkMessage } from './CodeRunner.jsx';
import { useStore } from '../lib/store.jsx';
import { practice } from '../lib/content.js';
import { runCpp } from '../lib/runCpp.js';
import { judge } from '../lib/judge.js';

const starter = (comment) => `#include <iostream>
using namespace std;

int main() {
    ${comment}
    return 0;
}
`;

// The exercise ladder for one chapter: write from blank, submit to hidden tests, take hints one level at a time.
export default function PracticeSet({ chapterId, chapterNum }) {
  return (
    <div className="exercises">
      {practice(chapterId).map((p, i) => (
        <Exercise key={p.id} problem={p} number={`${chapterNum}.${i + 1}`} />
      ))}
    </div>
  );
}

function Exercise({ problem: p, number }) {
  const { t, lang, solved, solve } = useStore();
  const [code, setCode] = useState(() => starter(t.starterComment));
  const [hintsShown, setHintsShown] = useState(0);
  const [state, setState] = useState({ status: 'idle' });
  const isSolved = Boolean(solved[p.id]);
  const abort = useRef(null);
  const lastHint = useRef(null);
  // Leaving the page stops the remaining tests instead of sending them to the compiler.
  useEffect(() => () => abort.current?.abort(), []);
  useEffect(() => {
    if (hintsShown) lastHint.current?.focus();
  }, [hintsShown]);

  async function submit() {
    const tests = [...p.examples, ...p.tests];
    abort.current = new AbortController();
    const { signal } = abort.current;
    setState({ status: 'running', at: 1, total: tests.length });
    try {
      const verdict = await judge(code, tests, runCpp, (i) => setState({ status: 'running', at: i + 1, total: tests.length }), signal);
      if (signal.aborted) return;
      if (verdict.verdict === 'accepted') solve(p.id);
      setState({ status: 'done', verdict });
    } catch (e) {
      if (!signal.aborted) setState({ status: 'error', message: networkMessage(e, t) });
    }
  }

  return (
    <article className="box box-exercise" aria-labelledby={`ex-${p.id}`}>
      <header className="exercise-head">
        <p className="box-label">
          {t.exercise} {number}
        </p>
        <span className={`level level-${p.level}`}>{t[p.level]}</span>
        {isSolved && (
          <span className="solved-mark">
            <Icon name="check" size={16} /> {t.solved}
          </span>
        )}
      </header>
      <h3 id={`ex-${p.id}`}>{p.title[lang]}</h3>
      <p>{p.statement[lang]}</p>
      <p className="plain">
        <em>{t.plain}:</em> {p.plain[lang]}
      </p>
      {p.examples.map((ex, i) => (
        <div className="io-pair" key={i}>
          <div>
            <p className="result-label">{t.input}</p>
            <pre className="output">{ex.input}</pre>
          </div>
          <div>
            <p className="result-label">{t.output}</p>
            <pre className="output">{ex.output}</pre>
          </div>
        </div>
      ))}

      <Editor value={code} onChange={setCode} label={`${t.exercise} ${number}`} />
      <div className="runner-actions">
        <button className="btn btn-ink" onClick={submit} disabled={state.status === 'running'}>
          <Icon name="play" size={14} />
          {state.status === 'running' ? t.checkingTests(state.at, state.total) : t.submit}
        </button>
      </div>
      <div aria-live="polite">
        {state.status === 'error' && <p className="notice notice-bad">{state.message}</p>}
        {state.status === 'done' && <Verdict v={state.verdict} t={t} lang={lang} />}
      </div>

      <div className="hints">
        <p className="result-label">{t.hints}</p>
        {p.hints.slice(0, hintsShown).map((h, i) => (
          <div className="hint" key={i} tabIndex={-1} ref={i === hintsShown - 1 ? lastHint : undefined}>
            <p className="hint-level">{t.hintLevels[i]}</p>
            {i === 2 ? <Markdown>{'```cpp\n' + h[lang] + '\n```'}</Markdown> : <p>{h[lang]}</p>}
          </div>
        ))}
        {hintsShown < 3 && (
          <button className="btn btn-turn" onClick={() => setHintsShown(hintsShown + 1)}>
            {t.showHint(t.hintLevels[hintsShown])}
          </button>
        )}
      </div>
    </article>
  );
}

function Verdict({ v, t, lang }) {
  if (v.verdict === 'accepted')
    return (
      <p className="notice notice-good">
        <Icon name="check" size={16} /> {t.accepted}
      </p>
    );
  if (v.verdict === 'compile') return <CompileErrors lines={v.result.compileErrors} t={t} lang={lang} />;
  return (
    <div className="result">
      <p className="notice notice-bad">
        <Icon name="cross" size={16} /> {t.passedSome(v.passed, v.total)} {v.verdict === 'wrong' ? t.wrongAnswer : t.runtimeOn}
      </p>
      <div className="io-pair io-triple">
        <div>
          <p className="result-label">{t.input}</p>
          <pre className="output">{v.test.input}</pre>
        </div>
        <div>
          <p className="result-label">{t.expected}</p>
          <pre className="output">{v.test.output}</pre>
        </div>
        {v.verdict === 'wrong' && (
          <div>
            <p className="result-label">{t.got}</p>
            <pre className="output">{v.result.stdout || t.noOutput}</pre>
          </div>
        )}
      </div>
      {v.verdict === 'runtime' && <Result result={v.result} match={null} t={t} lang={lang} />}
    </div>
  );
}
