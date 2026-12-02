import { useState, useRef, useId, useMemo, Fragment } from 'react';
import Markdown from './Markdown.jsx';
import TracePlayer from './TracePlayer.jsx';
import { trace as traceFor, flowsFor } from '../lib/content.js';
import { chartNodes } from '../../../book/flowgen.mjs';
import { cppFlow, toPseudocode } from '../lib/cppFlow.js';
import { instrument, parseTrace } from '../lib/instrument.js';
import { explainFor, algorithmFor } from '../lib/explain.js';
import Icon from './Icon.jsx';
import { useStore } from '../lib/store.jsx';
import { runCpp, NetworkError } from '../lib/runCpp.js';
import { translateCompile, translateRuntime } from '../lib/errorTranslator.js';
import { sameOutput } from '../lib/judge.js';

// Shows a program like the book does; "Edit" turns it into an editor. With `predict`,
// the reader writes a guess before running and the runner compares the two.
export default function CodeRunner({ source, path, stdin: initialStdin = '', predict = false, startEditing = false }) {
  const { t, lang, predicted } = useStore();
  const [code, setCode] = useState(source);
  const [editing, setEditing] = useState(startEditing);
  const [stdin, setStdin] = useState(initialStdin);
  const [guess, setGuess] = useState('');
  const [state, setState] = useState({ status: 'idle' });
  const [live, setLive] = useState(null); // animation recorded from the learner's own code
  const recorded = path ? traceFor(path) : null;
  const ex = path ? explainFor(path) : null;
  // Unchanged program: its hand-written pseudocode and charts. Edited program: both are made from
  // the learner's code, updating as they type. Half-typed code that cannot be read yet shows a note instead.
  const edited = code !== source;
  const { algorithm, charts, names } = useMemo(() => {
    if (!edited) return { algorithm: path ? algorithmFor(path) : null, charts: path ? flowsFor(path) : [], names: [] };
    try {
      const functions = cppFlow(code);
      const id = (path ?? 'code').replace(/\W/g, '-');
      return {
        algorithm: toPseudocode(functions),
        charts: functions.map((f, i) => chartNodes(`edit-${id}-${i}`, `Flowchart: ${f.name}`, f.nodes)),
        names: functions.map((f) => `${f.name}()`),
      };
    } catch {
      return { algorithm: null, charts: null, names: [] };
    }
  }, [edited, code, path]);
  // The animated example is the default view; plain code is one tap away.
  const [watching, setWatching] = useState(Boolean(recorded));
  const scored = useRef(null); // the guess already counted in progress, so re-running does not inflate it

  async function run() {
    setState({ status: 'running' });
    try {
      const result = await runCpp(code, stdin);
      const match = predict && !result.compileErrors && guess.trim() ? sameOutput(guess, result.stdout) : null;
      const key = guess + '\u0000' + code;
      if (match !== null && scored.current !== key) {
        scored.current = key;
        predicted(match, path ?? key);
      }
      setState({ status: 'done', result, match });
    } catch (e) {
      setState({ status: 'error', message: networkMessage(e, t) });
    }
  }

  // Record the edited program on the online compiler, then play it like the book's own animations.
  async function animate() {
    const mine = { code, stdin, id: Date.now() };
    const cannot = () => setLive({ ...mine, status: 'cannot' });
    setState({ status: 'idle' });
    setLive({ ...mine, status: 'running' });
    let wired;
    try {
      wired = instrument(code);
    } catch {
      cannot();
      return;
    }
    try {
      let result = await runCpp(wired.code, stdin);
      if (result.compileErrors) {
        // Show the learner's own errors. If their code compiles, the recorder is what failed.
        result = await runCpp(code, stdin);
        if (!result.compileErrors) return cannot();
        setLive(null);
        setState({ status: 'done', result, match: null });
        return;
      }
      const trace = parseTrace(result.stdout);
      if (!trace.steps.length) return cannot();
      setLive({ ...mine, status: 'done', trace, notes: wired.notes });
      // a crash or time limit still gets its plain-words explanation
      if (result.exitCode !== 0 || result.timedOut) setState({ status: 'done', result: { ...result, stdout: trace.output }, match: null });
    } catch (e) {
      setLive(null);
      setState({ status: 'error', message: networkMessage(e, t) });
    }
  }
  const current = live && live.code === code && live.stdin === stdin ? live : null; // editing again drops the old recording

  const needsGuess = predict && !guess.trim();
  return (
    <div className="runner">
      {ex && (
        <div className="idea">
          <p className="idea-title">{t.theIdea}</p>
          <ol>
            {ex.idea[lang].map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </div>
      )}
      {(algorithm || edited) && (
        <div className="algo">
          <p className="idea-title">{edited ? t.algorithmOfYourCode : t.algorithm}</p>
          {algorithm ? (
            <pre tabIndex={0} aria-label={t.algorithm}>
              {algorithm.join('\n')}
            </pre>
          ) : (
            <p className="widget-note">{t.algorithmCannot}</p>
          )}
        </div>
      )}
      {(charts === null || charts.length > 0) && (
        <details className="flow-more" open>
          <summary>{edited ? t.flowOfYourCode : t.showFlow}</summary>
          {charts === null && <p className="widget-note">{t.flowCannot}</p>}
          {charts?.map((markup, i) => (
            <Fragment key={i}>
              {names[i] && <p className="flow-name">{names[i]}</p>}
              {/* Drawn by our own code with all text escaped. Wide charts scroll sideways. */}
              <figure className="flowchart is-wide" tabIndex={0} aria-label={t.flowchart} dangerouslySetInnerHTML={{ __html: markup }} />
            </Fragment>
          ))}
        </details>
      )}
      {watching && recorded ? (
        <TracePlayer source={source} trace={recorded} path={path} explain={ex} hideOutput={predict && state.status !== 'done'} />
      ) : editing ? (
        <Editor value={code} onChange={setCode} label={t.edit} />
      ) : (
        <Markdown>{'```cpp\n' + code.trimEnd() + '\n```'}</Markdown>
      )}

      <div className="runner-io">
        {(initialStdin || editing) && (
          <label className="field">
            <span>{t.input}</span>
            <textarea className="mono" rows={Math.max(2, stdin.split('\n').length)} value={stdin} onChange={(e) => setStdin(e.target.value)} spellCheck={false} />
          </label>
        )}
        {predict && (
          <label className="field field-turn">
            <span>{t.yourGuess}</span>
            <textarea className="mono" rows={3} value={guess} onChange={(e) => setGuess(e.target.value)} spellCheck={false} />
          </label>
        )}
      </div>

      <div className="runner-actions">
        <button className="btn btn-ink" onClick={run} disabled={state.status === 'running' || needsGuess}>
          <Icon name="play" size={14} />
          {state.status === 'running' ? t.running : t.run}
        </button>
        {edited && (
          <button className="btn btn-quiet" onClick={animate} disabled={current?.status === 'running' || needsGuess}>
            <Icon name="eye" size={16} />
            {current?.status === 'running' ? t.recording : t.animate}
          </button>
        )}
        {recorded && !editing && (
          <button className="btn btn-quiet" onClick={() => setWatching(!watching)} aria-pressed={watching}>
            <Icon name="eye" size={16} />
            {watching ? t.plainCode : t.watch}
          </button>
        )}
        {!editing ? (
          <button className="btn btn-quiet" onClick={() => { setWatching(false); setEditing(true); }}>
            <Icon name="edit" size={16} />
            {t.edit}
          </button>
        ) : (
          code !== source && (
            <button className="btn btn-quiet" onClick={() => setCode(source)}>
              <Icon name="restart" size={16} />
              {t.reset}
            </button>
          )
        )}
        {needsGuess && <span className="hint-text">{t.guessFirst}</span>}
      </div>

      {current?.status === 'done' && <TracePlayer key={current.id} source={current.code} trace={current.trace} path={`mine:${path}`} explain={{ lines: current.notes }} />}

      <div aria-live="polite">
        {current?.status === 'cannot' && <p className="notice notice-bad">{t.animateCannot}</p>}
        {state.status === 'error' && <p className="notice notice-bad">{state.message}</p>}
        {state.status === 'done' && <Result result={state.result} match={state.match} t={t} lang={lang} />}
      </div>
    </div>
  );
}

export function networkMessage(e, t) {
  if (!(e instanceof NetworkError)) return t.service;
  return { busy: t.busy, timeout: t.timeout, service: t.service }[e.message] ?? t.offline;
}

export function Result({ result, match, t, lang }) {
  if (result.compileErrors) return <CompileErrors lines={result.compileErrors} t={t} lang={lang} />;
  const runtime = translateRuntime(result, lang);
  return (
    <div className="result">
      <p className="result-label">{t.output}</p>
      <pre className="output">{result.stdout || t.noOutput}</pre>
      {match === true && (
        <p className="notice notice-good">
          <Icon name="check" size={16} /> {t.guessRight}
        </p>
      )}
      {match === false && (
        <p className="notice notice-bad">
          <Icon name="cross" size={16} /> {t.guessWrong}
        </p>
      )}
      {runtime && <Explained title={runtime.title} fix={runtime.fix} raw={result.stderr.filter(Boolean).join('\n') || t.exitCode(result.exitCode)} t={t} />}
    </div>
  );
}

export function CompileErrors({ lines, t, lang }) {
  const errors = translateCompile(lines, lang);
  return (
    <div className="result">
      <p className="notice notice-bad">{t.compileFailed}</p>
      {errors.map((e, i) => (
        <Explained key={i} title={(e.line ? `${t.line} ${e.line}: ` : '') + e.title} fix={e.fix} raw={e.message} t={t} />
      ))}
    </div>
  );
}

function Explained({ title, fix, raw, t }) {
  return (
    <div className="explain">
      <p className="explain-title">{title}</p>
      <p>{fix}</p>
      <p className="explain-raw">
        <span>{t.compilerSays}:</span> <code>{raw}</code>
      </p>
    </div>
  );
}

// A textarea with line numbers, so "line 7" in an error is easy to find.
// Tab inserts 4 spaces; Esc then Tab (or Shift+Tab) leaves, and the help line says so (WCAG 2.1.2).
export function Editor({ value, onChange, label }) {
  const { t } = useStore();
  const gutter = useRef(null);
  const escaped = useRef(false);
  const helpId = useId();
  const lines = value.split('\n').length;
  return (
    <>
    <div className="editor">
      <pre className="editor-gutter" ref={gutter} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => i + 1).join('\n')}
      </pre>
      <textarea
        aria-label={label}
        aria-describedby={helpId}
        className="editor-text mono"
        value={value}
        rows={Math.min(Math.max(lines, 6), 28)}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        onScroll={(e) => (gutter.current.scrollTop = e.target.scrollTop)}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            escaped.current = true;
            return;
          }
          if (e.key !== 'Tab' || e.shiftKey || escaped.current) {
            escaped.current = false;
            return; // let the browser move focus
          }
          e.preventDefault();
          const { selectionStart: s, selectionEnd: end } = e.target;
          onChange(value.slice(0, s) + '    ' + value.slice(end));
          requestAnimationFrame(() => e.target.setSelectionRange(s + 4, s + 4));
        }}
      />
    </div>
    <p id={helpId} className="editor-help">{t.tabHelp}</p>
    </>
  );
}
