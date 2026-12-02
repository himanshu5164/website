import { useRef } from 'react';
import { motion, AnimatePresence, useTransform } from 'motion/react';
import { useStage, ease } from './StoryIntro.jsx';
import { useProgress, Frame, seg } from './Scenes.jsx';
import Icon from '../components/Icon.jsx';
import { useStore } from '../lib/store.jsx';
import TreeDrawing from '../components/TreeDrawing.jsx';
import { binaryShape, heapTree, paint } from '../lib/tree.js';

// Data-driven story and scroll scene: a chapter only describes its frames (chapterData.js).
const WAIT = 3500;

function Chips({ items, lit = [], shape }) {
  return (
    <ol className={`chips${shape ? ` is-${shape}` : ''}`}>
      <AnimatePresence initial={false} mode="popLayout">
        {items.map((item, i) => (
          <motion.li
            key={`${item}-${items.slice(0, i).filter((x) => x === item).length}`}
            layout
            className={`chip num${lit.includes(i) ? ' is-lit' : ''}`}
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease }}
          >
            {item}
          </motion.li>
        ))}
      </AnimatePresence>
    </ol>
  );
}

// steps: [{ items, lit, say: { en, hinglish } }]; the code appears with the last step.
export function FrameStory({ data }) {
  const { t, lang } = useStore();
  const count = data.steps.length;
  const { ref, stage, replay } = useStage(count, Array.from({ length: count - 1 }, (_, i) => WAIT * (i + 1)));
  const step = data.steps[Math.min(stage, count - 1)];
  // steps that name a code line show the code from the start and light that line
  const lined = data.steps.some((x) => x.line !== undefined);
  return (
    <figure className="widget story" ref={ref}>
      <p className="widget-title">{t.story}</p>
      <Chips items={step.items} lit={step.lit} shape={data.shape} />
      {lined && (
        <pre className="story-code is-lined">
          <code>
            {data.code.split('\n').map((text, i) => (
              <span key={i} className={`story-line${i === step.line ? ' is-lit' : ''}`}>
                {text}
              </span>
            ))}
          </code>
        </pre>
      )}
      <AnimatePresence>
        {!lined && stage >= count - 1 && (
          <motion.pre key="code" className="story-code" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <code>{data.code}</code>
          </motion.pre>
        )}
      </AnimatePresence>
      <p className="widget-say">{step.say[lang]}</p>
      <button className="btn btn-quiet" onClick={replay}>
        <Icon name="restart" size={16} /> {t.replay}
      </button>
    </figure>
  );
}

// rows: [{ items, lit, note: { en, hinglish } }]; scrolling reveals one row after another.
export function FrameScene({ data }) {
  const { t, lang } = useStore();
  const ref = useRef(null);
  const p = useProgress(ref);
  const each = 0.9 / data.rows.length;
  return (
    <Frame sceneRef={ref} label={t.watchThis} title={data.title[lang]} caption={data.cap[lang]}>
      <ol className="framerows">
        {data.rows.map((row, i) => (
          <Row key={i} row={row} heap={data.heap} title={data.title[lang]} lang={lang} p={seg(p, i * each, i * each + each * 0.8)} />
        ))}
      </ol>
    </Frame>
  );
}

function Row({ row, heap, title, lang, p }) {
  // lit holds item numbers for a heap row, and node values for a tree row
  const tree = heap ? heapTree(row.items) : row.tree;
  const values = heap ? row.lit.map((i) => row.items[i]) : row.lit;
  const y = useTransform(p, [0, 1], [14, 0]);
  return (
    <motion.li className="framerow" style={{ opacity: p, y }}>
      {row.items && <Chips items={row.items} lit={row.lit} />}
      {tree && <TreeDrawing {...paint(binaryShape(tree), (n) => (values.includes(n.text) ? 'is-now' : ''))} label={title} />}
      <span className="mergenote">{row.note[lang]}</span>
    </motion.li>
  );
}
