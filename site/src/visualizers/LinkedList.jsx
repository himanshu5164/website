import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../lib/store.jsx';
import { listPlan, WHERE } from '../lib/steps.js';
import NodeBox from '../components/NodeBox.jsx';

// Insert and delete on a real list. The walk to the right place is shown node by node,
// then the arrows change; no value ever moves.
const MAX = 6;
const STEP_MS = 900;
const START = [
  { id: 0, value: 10 },
  { id: 1, value: 20 },
  { id: 2, value: 40 },
];
const CODE = {
  add: {
    begin: 'fresh->next = head;\nhead = fresh;',
    end: 'while (curr->next != nullptr) {\n    curr = curr->next;\n}\ncurr->next = fresh;',
    any: 'for (int i = 0; i < pos - 1; i++) {\n    curr = curr->next;\n}\nfresh->next = curr->next;\ncurr->next = fresh;',
  },
  del: {
    begin: 'Node* gone = head;\nhead = head->next;\ndelete gone;',
    end: 'while (curr->next->next != nullptr) {\n    curr = curr->next;\n}\ndelete curr->next;\ncurr->next = nullptr;',
    any: 'for (int i = 0; i < pos - 1; i++) {\n    curr = curr->next;\n}\nNode* gone = curr->next;\ncurr->next = gone->next;\ndelete gone;',
  },
};

export default function LinkedList() {
  const { t } = useStore();
  const [nodes, setNodes] = useState(START);
  const [op, setOp] = useState('add');
  const [where, setWhere] = useState('begin');
  const [text, setText] = useState('30');
  const [posText, setPosText] = useState('1');
  const [nextId, setNextId] = useState(START.length);
  const [job, setJob] = useState(null); // the walk in progress
  const [done, setDone] = useState(null); // { say, code }

  const value = Number(text);
  const lastPos = op === 'add' ? nodes.length : Math.max(0, nodes.length - 1);
  const posOk = where !== 'any' || (/^\d$/.test(posText) && Number(posText) <= lastPos);
  const ready = op === 'add' ? text.trim() !== '' && Number.isInteger(value) && nodes.length < MAX : nodes.length > 0;

  const finish = ({ op: kind, where: place, k, value: v }) => {
    // at position 0 every case is "at the beginning"
    const code = CODE[kind][k === 0 ? 'begin' : place === 'end' ? 'end' : 'any'];
    if (kind === 'add') {
      setNodes([...nodes.slice(0, k), { id: nextId, value: v }, ...nodes.slice(k)]);
      setNextId(nextId + 1);
      const say = k === 0 ? t.listDidFront(v) : k === nodes.length ? t.listDidEnd(v, nodes[k - 1].value) : t.listDidAfter(v, nodes[k - 1].value);
      setDone({ say, code });
    } else {
      const gone = nodes[k].value;
      const say = k === 0 ? t.listDidDeleteHead(gone) : k === nodes.length - 1 ? t.listDidDeleteLast(gone, nodes[k - 1].value) : t.listDidDelete(gone);
      setNodes(nodes.filter((_, i) => i !== k));
      setDone({ say, code });
    }
  };

  useEffect(() => {
    if (!job) return undefined;
    const id = setTimeout(() => {
      if (job.i + 1 < job.path.length) setJob({ ...job, i: job.i + 1 });
      else {
        finish(job);
        setJob(null);
      }
    }, STEP_MS);
    return () => clearTimeout(id);
  }, [job]); // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (set) => (next) => {
    set(next);
    setDone(null);
  };
  const lit = job ? job.path[job.i] : undefined;
  const leaving = job?.op === 'del' && job.i === job.path.length - 1;
  const say = job
    ? lit === undefined
      ? t.listMake(job.value)
      : leaving
        ? t.listLeaving(nodes[lit].value)
        : t.listWalk(nodes[lit].value)
    : done
      ? done.say
      : op === 'add' && nodes.length >= MAX
        ? t.listFull
        : t.listStart;

  return (
    <figure className="widget">
      <p className="widget-title">{t.listTitle}</p>
      <p className="widget-note">{t.listPick}</p>
      <div className="segmented" role="group" aria-label={t.listTitle}>
        {[['add', t.insert], ['del', t.remove]].map(([key, label]) => (
          <button key={key} aria-pressed={op === key} disabled={Boolean(job)} onClick={() => choose(setOp)(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className="segmented is-three linked-where" role="group" aria-label={t.whereLabel}>
        {WHERE.map((key) => (
          <button key={key} aria-pressed={where === key} disabled={Boolean(job)} onClick={() => choose(setWhere)(key)}>
            {t.where[key]}
          </button>
        ))}
      </div>
      <ol className="linked">
        <li className="linked-head">head</li>
        <AnimatePresence initial={false} mode="popLayout">
          {nodes.map((n, i) => (
            <motion.li key={n.id} layout className="linked-node num" initial={{ opacity: 0, y: -26 }} animate={{ opacity: 1, y: lit === i ? -8 : 0 }} exit={{ opacity: 0, y: 26 }} transition={{ duration: 0.45 }}>
              <NodeBox data={n.value} next={i < nodes.length - 1 ? '●' : 'nullptr'} lit={lit === i} />
            </motion.li>
          ))}
        </AnimatePresence>
        {nodes.length === 0 && <li className="linked-null">nullptr</li>}
      </ol>
      <div className="linked-inputs">
        {op === 'add' && (
          <label className="linked-value">
            {t.listValue}
            <input type="number" inputMode="numeric" value={text} onChange={(e) => setText(e.target.value)} />
          </label>
        )}
        {where === 'any' && (
          <label className="linked-value">
            {t.listPos(lastPos)}
            <input type="number" inputMode="numeric" min="0" max={lastPos} value={posText} onChange={(e) => setPosText(e.target.value)} />
          </label>
        )}
      </div>
      <div className="linked-actions">
        <button
          className="btn btn-ink"
          disabled={Boolean(job) || !ready || !posOk}
          onClick={() => {
            setDone(null);
            setJob({ op, where, value, i: 0, ...listPlan(nodes.length, op, where, Number(posText)) });
          }}
        >
          {op === 'add' ? t.insert : t.remove} · {t.where[where]}
        </button>
        <button
          className="btn btn-quiet"
          onClick={() => {
            setNodes(START);
            setJob(null);
            setDone(null);
          }}
        >
          {t.restart}
        </button>
      </div>
      <p className="widget-say" aria-live="polite">
        {say}
      </p>
      {done && !job && (
        <pre className="story-code">
          <code>{done.code}</code>
        </pre>
      )}
    </figure>
  );
}
