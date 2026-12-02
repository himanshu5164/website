import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { fillNote } from '../lib/explain.js';
import Icon from './Icon.jsx';
import NodeBox from './NodeBox.jsx';
import TreeDrawing from './TreeDrawing.jsx';
import { binaryShape } from '../lib/tree.js';
import { useStore } from '../lib/store.jsx';

const PLAY_MS = 750;
const hangStyle = (text) => {
  const indent = text.match(/^ */)[0].length;
  return indent ? { paddingLeft: `${indent}ch`, textIndent: `-${indent}ch` } : undefined;
};
const keepComment = (text) => text.replace('// ', '//\u00a0');


// '{120, 45, 300}' -> ['120', '45', '300'] so arrays draw as little boxes; '"riya"' -> ['r', 'i', 'y', 'a'].
const asList = (v) =>
  /^".*"$/.test(v) ? [...v.slice(1, -1)] : /^\{.*\}$/.test(v) && !v.includes('=') ? (v === '{}' ? [] : v.slice(1, -1).split(', ')) : null;
// '→{10, 20}' (a pointer into a linked list) -> ['10', '20'], drawn as boxes joined by arrows.
const asChain = (v) => (/^→\{.*\}$/.test(v) ? v.slice(2, -1).split(', ') : null);

// A chain ending in '...' (cut), '?' (deleted node) or '↺ 10' (a circle back to the node holding 10)
// shows that in the last next part. A doubly linked node arrives as 'prev¦value'.
function Chain({ nodes }) {
  const { lang } = useStore();
  const last = nodes.at(-1);
  const end = last === '...' || last === '?' || last.startsWith('↺') ? last : null;
  const shown = end ? nodes.slice(0, -1) : nodes;
  const double = shown.some((x) => x.includes('¦'));
  return (
    <span className={`var-chain${double ? ' is-double' : ''}`}>
      {shown.map((x, i) => {
        const [prev, data] = x.includes('¦') ? x.split('¦') : [undefined, x];
        return (
          <span key={i} className="var-node">
            <NodeBox data={data} prev={prev} next={i < shown.length - 1 ? '●' : (end ?? 'nullptr')} />
          </span>
        );
      })}
      {end?.startsWith('↺') && <span className="chain-loop">{lang === 'hinglish' ? `↺ aakhri next wapas us node pe jaata hai jisme ${end.slice(2)} hai` : `↺ the last next goes back to the node holding ${end.slice(2)}`}</span>}
    </span>
  );
}

// 'tree["50",["30",null,null],null]' -> nested [label, left, right] arrays, else null.
const asTree = (v) => {
  if (!v.startsWith('tree[')) return null;
  try {
    return JSON.parse(v.slice(4));
  } catch {
    return null;
  }
};

// '{{0, 1}, {1, 0}}' (a table) -> rows of cells, else null.
const asGrid = (v) => (/^\{\{[^{}]*\}(, \{[^{}]*\})*\}$/.test(v) ? v.slice(2, -2).split('}, {').map((r) => r.split(', ')) : null);

// Plays a real run of the program (recorded with gdb): the current line glows,
// variables change in their boxes, and the output appears as it is printed.
export default function TracePlayer({ source, trace, path, explain, hideOutput }) {
  const { t, lang, award } = useStore();
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const box = useRef(null);
  // The animated example starts by itself the first time it scrolls into view.
  const seen = useInView(box, { once: true, amount: 0.5 });
  useEffect(() => {
    if (seen) setPlaying(true);
  }, [seen]);
  const codeBox = useRef(null);
  const steps = trace.steps;
  const last = steps.length - 1;
  const step = steps[at];
  const prev = steps[at - 1];
  const lines = source.trimEnd().split('\n');

  useEffect(() => {
    if (!playing) return undefined;
    if (at >= last) {
      setPlaying(false);
      return undefined;
    }
    const id = setTimeout(() => setAt((a) => a + 1), PLAY_MS);
    return () => clearTimeout(id);
  }, [playing, at, last]);

  useEffect(() => {
    if (at === last) award(`trace:${path}`, 5, t.xpTrace);
  }, [at, last]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the glowing line in view inside the code box (not the page).
  useEffect(() => {
    const box = codeBox.current;
    const el = box?.querySelector('.is-marked');
    if (!box || !el) return;
    const top = el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2;
    box.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [at]);

  const stack = steps
    .slice(0, at + 1)
    .reduce((s, x) => [...s.slice(0, x.depth), x.fn], [])
    .slice(0, step.depth + 1);
  const newOut = prev ? step.out.slice(prev.out.length) : step.out;
  const oldOut = step.out.slice(0, step.out.length - newOut.length);

  return (
    <div className="trace" ref={box}>
      <div className="trace-head">
        <p className="box-label">{t.watching}</p>
        <p className="trace-stack" aria-label={t.callStack}>
          {stack.map((fn, i) => (
            <span key={i} className={i === stack.length - 1 ? 'is-top' : undefined}>
              {fn}()
            </span>
          ))}
        </p>
      </div>

      <pre className="codelines trace-code" ref={codeBox}>
        {lines.map((text, i) => (
          <span key={i} className={i + 1 === step.line ? 'codeline is-marked' : 'codeline'}>
            <span className="codeline-n">{i + 1}</span>
            <span className="codeline-t" style={hangStyle(text)}>{keepComment(text) || ' '}</span>
          </span>
        ))}
      </pre>

      <div className="narration" aria-live="polite">
        <span className="narration-line num">
          {t.line} {step.line}
        </span>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p key={at} className="narration-text" initial={{ y: '60%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-60%', opacity: 0 }} transition={{ type: 'spring', stiffness: 520, damping: 26 }}>
            {explain?.lines?.[step.line] ? fillNote(explain.lines[step.line][lang], step.vars) : t.lineRuns}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="trace-vars" aria-label={t.variables}>
        {Object.keys(step.vars).length === 0 && <p className="widget-note">{t.noVarsYet}</p>}
        <AnimatePresence initial={false}>
          {Object.entries(step.vars).map(([name, value]) => {
            const changed = prev && prev.fn === step.fn && prev.vars[name] !== undefined && prev.vars[name] !== value;
            const list = asList(value);
            const chain = asChain(value);
            const tree = asTree(value);
            const grid = asGrid(value);
            return (
              <motion.div
                key={`${step.depth}:${name}`}
                className={`var${changed ? ' is-changed' : ''}`}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                layout="position"
              >
                <span className="var-name">{name}</span>
                {grid ? (
                  <span className="var-grid" style={{ '--cols': grid[0].length }}>
                    {grid.flatMap((r, i) => r.map((x, j) => (
                      <span key={`${i},${j}`} className="var-cell">
                        {x}
                      </span>
                    )))}
                  </span>
                ) : tree ? (
                  <TreeDrawing {...binaryShape(tree)} label="tree" />
                ) : chain ? (
                  <Chain nodes={chain} />
                ) : list ? (
                  <span className="var-list">
                    {list.map((x, i) => (
                      <span key={i} className="var-cell">
                        {x}
                      </span>
                    ))}
                  </span>
                ) : (
                  <span className="var-value">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span key={value} initial={{ y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 12, opacity: 0 }} transition={{ duration: 0.22 }}>
                        {value}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <p className="result-label">{t.output}</p>
      <pre className="output trace-out">
        {hideOutput ? <span className="out-hidden">{t.outputHidden}</span> : oldOut}
        {!hideOutput && newOut && (
          <motion.span key={at} className="out-new" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            {newOut}
          </motion.span>
        )}
        <span className="caret" aria-hidden="true" />
      </pre>

      <div className="stepper">
        <button className="btn btn-quiet btn-icon" onClick={() => { setPlaying(false); setAt(Math.max(0, at - 1)); }} disabled={at === 0} aria-label={t.stepBack}>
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
        <button className="btn btn-quiet btn-icon" onClick={() => { setPlaying(false); setAt(Math.min(last, at + 1)); }} disabled={at >= last} aria-label={t.stepForward}>
          <Icon name="forward" />
        </button>
        <span className="stepper-count" aria-live="polite">
          {t.step} {at + 1} {t.of} {steps.length} · {t.line} {step.line}
        </span>
      </div>
      <input
        className="trace-scrub"
        type="range"
        min={0}
        max={last}
        value={at}
        onChange={(e) => {
          setPlaying(false);
          setAt(Number(e.target.value));
        }}
        aria-label={t.scrub}
      />
      {trace.demo && <p className="widget-note">{t.traceDemo(trace.demo)}</p>}
      {trace.truncated && <p className="widget-note">{t.traceTruncated(steps.length)}</p>}
    </div>
  );
}
