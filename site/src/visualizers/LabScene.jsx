import TreeDrawing from '../components/TreeDrawing.jsx';
import { useStore } from '../lib/store.jsx';
import { binaryShape, paint } from '../lib/tree.js';

// Draws the parts of one step of a lesson (lib/dslab.js). States: now, rel, wait, done, hi, out.
const say = (text, lang) => (text && typeof text === 'object' ? text[lang === 'hinglish' ? 'hi' : 'en'] : text);
const state = (s) => (s ? ` is-${s}` : '');

function Cells({ part, lang }) {
  return (
    <div className="ds-part">
      {part.cap && <p className="ds-cap">{say(part.cap, lang)}</p>}
      <ol className="ds-cells">
        {part.items.map((c, i) => (
          <li key={i} className={`ds-cell${state(c.s)}`}>
            <span className="ds-tag">{c.tag}</span>
            <span className="ds-box num">{c.v}</span>
            <span className="ds-idx num">{i}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Stack({ part, lang }) {
  const slots = Math.max(part.cap, part.items.length);
  return (
    <div className="ds-part">
      <p className="ds-cap">{part.label ? say(part.label, lang) : 'Stack'}</p>
      <ol className={`ds-stack${part.alarm ? ' is-alarm' : ''}`}>
        {Array.from({ length: slots }, (_, k) => slots - 1 - k).map((i) => {
          const c = part.items[i];
          return (
            <li key={i} className={`ds-box num${c ? state(c.s) : ' is-empty'}`}>
              {c ? c.v : ''}
              {part.cap > 0 && <span className="ds-idx">{i}</span>}
              {c && i === part.items.length - 1 && <span className="ds-top">top</span>}
            </li>
          );
        })}
        {part.items.length === 0 && part.cap === 0 && <li className="ds-box is-empty" />}
      </ol>
    </div>
  );
}

function List({ part }) {
  const { lang } = useStore();
  const double = part.kind === 'double';
  const circular = part.kind === 'circular';
  const last = part.nodes.length - 1;
  return (
    <div className="ds-part">
      <ol className={`ds-list is-${part.kind ?? 'single'}`}>
        <li className="ds-head">head</li>
        {part.nodes.map((c, i) => (
          <li key={i} className={`ds-node${state(c.s)}`}>
            <span className="ds-tag">{c.tag}</span>
            <span className="ds-trio">
              {double && (
                <span className="ds-ptr" title="prev">
                  <small>prev</small>
                  {i > 0 ? part.nodes[i - 1].v : '∅'}
                </span>
              )}
              <span className="ds-box num">{c.v}</span>
              <span className="ds-ptr" title="next">
                <small>next</small>
                {i < last ? part.nodes[i + 1].v : circular ? part.nodes[0].v : '∅'}
              </span>
            </span>
            {i < last && (
              <span className="ds-link" aria-hidden="true">
                {double ? '⇄' : '→'}
              </span>
            )}
          </li>
        ))}
        {part.nodes.length === 0 && <li className="ds-node">∅</li>}
      </ol>
      {circular && part.nodes.length > 0 && (
        <div className="ds-loop">
          {lang === 'hinglish' ? `${part.nodes[last].v} ka next wapas head (${part.nodes[0].v}) pe jaata hai` : `next of ${part.nodes[last].v} goes back to head (${part.nodes[0].v})`}
        </div>
      )}
    </div>
  );
}

function Ring({ part }) {
  const n = part.cells.length;
  const at = (i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    return { x: 120 + 78 * Math.cos(a), y: 100 + 70 * Math.sin(a) };
  };
  return (
    <svg className={`ds-ring${part.alarm ? ' is-alarm' : ''}`} viewBox="0 0 240 200" role="img" aria-label="circular queue">
      <circle cx="120" cy="100" r="78" className="ds-track" />
      {part.cells.map((c, i) => {
        const p = at(i);
        return (
          <g key={i} className={`ds-spot${state(c.s)}`}>
            <rect x={p.x - 19} y={p.y - 15} width="38" height="30" />
            <text x={p.x} y={p.y + 5}>
              {c.v}
            </text>
            <text className="ds-ringidx" x={p.x} y={p.y - 19}>
              {i}
            </text>
            {c.tag && (
              <text className="ds-ringtag" x={120 + (p.x - 120) * 0.5} y={100 + (p.y - 100) * 0.5 + 4}>
                {c.tag}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Grid({ part }) {
  const small = part.cols > 6; // a big grid drops its labels so it still fits a phone
  const done = new Set((part.done ?? []).map(([i, j]) => `${i},${j}`));
  return (
    <div className="ds-part">
      <ol className={`ds-grid${small ? ' is-small' : ''}`} style={{ '--c': part.cols }}>
        {Array.from({ length: part.rows * part.cols }, (_, k) => {
          const [i, j] = [Math.floor(k / part.cols), k % part.cols];
          const mode = part.now[0] === i && part.now[1] === j ? ' is-now' : done.has(`${i},${j}`) ? ' is-done' : part.mark === i ? ' is-wait' : '';
          return (
            <li key={k} className={`ds-box num${mode}`}>
              {small ? '' : `${i},${j}`}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Bars({ part, lang }) {
  return (
    <div className="ds-part">
      <p className="ds-cap">{say(part.cap, lang)}</p>
      <ul className="ds-bars">
        {part.rows.map((r, i) => (
          <li key={i} className={`ds-bar${state(r.s)}`}>
            <span className="ds-barname">{say(r.label, lang)}</span>
            <span className="ds-bartrack">
              <i style={{ width: `${Math.max(1.5, (r.value / part.max) * 100)}%` }} />
            </span>
            <span className="ds-barnum num">{r.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Slots({ part, lang }) {
  return (
    <div className="ds-part">
      <p className="ds-cap">{say(part.cap, lang)}</p>
      <ol className="ds-slots">
        {part.slots.map((s, i) => (
          <li key={i} className={`ds-slot${state(s.s)}`}>
            <span className="ds-idx num">{i}</span>
            <span className="ds-keys num">{s.keys.length ? s.keys.join(' → ') : ''}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Calls({ part }) {
  return (
    <ol className="ds-calls" aria-label="call stack">
      {part.frames.map((f, i) => (
        <li key={i} className={`ds-call${state(f.s)}`}>
          {f.text}
        </li>
      ))}
    </ol>
  );
}

function Tree({ part }) {
  if (!part.tree) return null;
  const marks = part.marks ?? [];
  const shape = paint(binaryShape(part.tree), (n) => (marks.map(String).includes(n.text) ? 'is-now' : ''));
  return <TreeDrawing {...shape} label="tree" />;
}

const PARTS = { cells: Cells, stack: Stack, list: List, ring: Ring, grid: Grid, bars: Bars, slots: Slots, calls: Calls, tree: Tree };

export default function LabScene({ scene }) {
  const { lang } = useStore();
  return (
    <div className="ds-scene">
      {scene.map((part, i) => {
        const Part = PARTS[part.t];
        return Part ? <Part key={i} part={part} lang={lang} /> : null;
      })}
    </div>
  );
}
