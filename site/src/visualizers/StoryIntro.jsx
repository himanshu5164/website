import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion, animate } from 'motion/react';
import Icon from '../components/Icon.jsx';
import NodeBox from '../components/NodeBox.jsx';
import { FrameStory } from './Frames.jsx';
import { FRAME_STORIES } from './chapterData.js';
import { useStore } from '../lib/store.jsx';

// A short scene at the top of a chapter: the real-world example turns into the data structure.
// Plays once when it scrolls into view; Replay runs it again. Reduced motion shows the last frame.
export function useStage(count, timings) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(reduce ? count - 1 : 0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (reduce || !inView) return undefined;
    setStage(0);
    const ids = timings.map((ms, i) => setTimeout(() => setStage(i + 1), ms));
    return () => ids.forEach(clearTimeout);
  }, [inView, run, reduce]); // eslint-disable-line react-hooks/exhaustive-deps
  return { ref, stage, replay: () => setRun((r) => r + 1), reduce };
}

export const ease = [0.16, 1, 0.3, 1];

/* ---------- Chapter 1: a shopping cart becomes a vector ---------- */
const ITEMS = [
  { en: 'Notebook', hinglish: 'Notebook', price: 120 },
  { en: 'Pen', hinglish: 'Pen', price: 45 },
  { en: 'Bag', hinglish: 'Bag', price: 300 },
];
function CartStory() {
  const { t, lang } = useStore();
  const { ref, stage, replay } = useStage(6, [1800, 4800, 7800, 11000, 14500]);
  const inCart = Math.min(stage, 3);
  const total = ITEMS.slice(0, inCart).reduce((s, x) => s + x.price, 0);
  const shown = useCount(total);
  return (
    <figure className="widget story" ref={ref}>
      <p className="widget-title">{t.story}</p>
      <div className="cart-scene">
        <div className="cart-shelf">
          {ITEMS.map((it, i) => (
            <motion.span
              key={i}
              className="cart-item"
              animate={i < inCart ? { y: 74, opacity: 0, scale: 0.6 } : { y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease }}
            >
              {it[lang]} <span className="num">₹{it.price}</span>
            </motion.span>
          ))}
        </div>
        <div className="cart-bin">
          <span className="cart-label">{lang === 'hinglish' ? 'Cart' : 'Cart'}</span>
          <span className="cart-total num">₹{shown}</span>
        </div>
      </div>
      <AnimatePresence>
        {stage >= 4 && (
          <motion.pre key="code" className="story-code" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <code>{'vector<int> cart = {120, 45, 300};'}</code>
            {stage >= 5 && (
              <motion.code initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
                {'\nint total = 0;\nfor (int i = 0; i < 3; i++) {\n    total = total + cart[i];\n}\n// total is 465'}
              </motion.code>
            )}
          </motion.pre>
        )}
      </AnimatePresence>
      <p className="widget-say">{t.cartSteps[Math.min(stage, t.cartSteps.length - 1)]}</p>
      <button className="btn btn-quiet" onClick={replay}>
        <Icon name="restart" size={16} /> {t.replay}
      </button>
    </figure>
  );
}

// Counts a number up to its new value (₹0 → ₹465) instead of jumping.
function useCount(target) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const controls = animate(from.current, target, { duration: 1.5, ease, onUpdate: (x) => setV(Math.round(x)) });
    from.current = target;
    return () => controls.stop();
  }, [target]);
  return v;
}

/* ---------- Chapter 2: train seats become array indexes ---------- */
function TrainStory() {
  const { t } = useStore();
  const { ref, stage, replay } = useStage(4, [4500, 9500, 12500]);
  const ticket = true; // the first frame already matches its caption
  const zeroBased = stage >= 1;
  const boxes = stage >= 2;
  return (
    <figure className="widget story" ref={ref}>
      <p className="widget-title">{t.story}</p>
      <div className="train">
        <AnimatePresence>
          {ticket && (
            <motion.span key="ticket" className="ticket num" initial={{ x: -40, opacity: 0, rotate: -6 }} animate={{ x: 0, opacity: 1, rotate: -3 }} transition={{ duration: 1, ease }}>
              {zeroBased ? 'a[3]' : 'Seat 4'}
            </motion.span>
          )}
        </AnimatePresence>
        <ol className={`coach${boxes ? ' is-array' : ''}`}>
          {[42, 7, 19, 88, 3, 56].map((v, i) => (
            <motion.li key={i} className={`seat${ticket && i === 3 ? ' is-lit' : ''}`} layout transition={{ duration: 1, ease }}>
              <span className="seat-value num">{boxes ? v : ''}</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={zeroBased ? 'z' : 'o'} className="seat-num num" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.25 }}>
                  {zeroBased ? i : i + 1}
                </motion.span>
              </AnimatePresence>
            </motion.li>
          ))}
        </ol>
      </div>
      <p className="widget-say">{stage < 1 ? t.trainStory1 : stage < 2 ? t.trainStory2 : t.trainStory3}</p>
      <button className="btn btn-quiet" onClick={replay}>
        <Icon name="restart" size={16} /> {t.replay}
      </button>
    </figure>
  );
}

/* ---------- Chapter 3: a palindrome name becomes a string ---------- */
const NAME = 'NITIN';
function NameStory() {
  const { t } = useStore();
  const { ref, stage, replay } = useStage(5, [3500, 6500, 9500, 12500]);
  // Stage 1 lights the outer pair, stage 2 the next pair, stage 3 the middle letter; stage 4 shows the code.
  const pairOf = (k) => Math.min(k, NAME.length - 1 - k);
  return (
    <figure className="widget story" ref={ref}>
      <p className="widget-title">{t.story}</p>
      <ol className="array name-card" style={{ '--n': NAME.length }}>
        {[...NAME].map((c, k) => {
          const lit = stage === pairOf(k) + 1;
          const done = stage > pairOf(k) + 1;
          return (
            <motion.li key={k} className={`cell${lit ? ' is-lit' : done ? ' is-done' : ''}`} animate={{ y: lit ? -6 : 0 }} transition={{ duration: 0.6, ease }}>
              <span className="cell-value">{c}</span>
              <span className="cell-index">{stage >= 4 ? k : ''}</span>
            </motion.li>
          );
        })}
      </ol>
      <AnimatePresence>
        {stage >= 4 && (
          <motion.pre key="code" className="story-code" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <code>{'string name = "NITIN";\n// name[0] == name[4]\n// name[1] == name[3]'}</code>
          </motion.pre>
        )}
      </AnimatePresence>
      <p className="widget-say">{t.nameSteps[Math.min(stage, t.nameSteps.length - 1)]}</p>
      <button className="btn btn-quiet" onClick={replay}>
        <Icon name="restart" size={16} /> {t.replay}
      </button>
    </figure>
  );
}

/* ---------- Chapter 4: dolls inside dolls become a function that calls itself ---------- */
function Doll({ size, stage }) {
  // A doll appears once the doll around it has been opened; size 1 does not open.
  return (
    <div className={`doll${size === 1 && stage >= 3 ? ' is-base' : ''}`}>
      <span className="doll-name num">{size}</span>
      <AnimatePresence initial={false}>
        {size > 1 && stage >= 5 - size && (
          <motion.div key="inner" className="doll-inner" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease }}>
            <Doll size={size - 1} stage={stage} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
function DollStory() {
  const { t } = useStore();
  const { ref, stage, replay } = useStage(5, [3500, 6500, 9500, 13000]);
  return (
    <figure className="widget story" ref={ref}>
      <p className="widget-title">{t.story}</p>
      <div className="dolls">
        <Doll size={4} stage={stage} />
      </div>
      <AnimatePresence>
        {stage >= 4 && (
          <motion.pre key="code" className="story-code" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <code>{'void open(int doll) {\n    // base case\n    if (doll == 1) return;\n    open(doll - 1);\n}'}</code>
          </motion.pre>
        )}
      </AnimatePresence>
      <p className="widget-say">{t.dollSteps[Math.min(stage, t.dollSteps.length - 1)]}</p>
      <button className="btn btn-quiet" onClick={replay}>
        <Icon name="restart" size={16} /> {t.replay}
      </button>
    </figure>
  );
}

/* ---------- Chapter 5: cards arrive one by one and take their place ---------- */
const DEAL = [7, 3, 9, 2, 5];
function CardStory() {
  const { t } = useStore();
  const { ref, stage, replay } = useStage(6, [2500, 5000, 7500, 10000, 13000]);
  const dealt = Math.min(stage + 1, DEAL.length);
  const hand = DEAL.slice(0, dealt).sort((x, y) => x - y);
  const newest = DEAL[dealt - 1];
  return (
    <figure className="widget story" ref={ref}>
      <p className="widget-title">{t.story}</p>
      <ol className="hand">
        {hand.map((v) => (
          <motion.li key={v} layout className={`playcard num${stage < 5 && v === newest ? ' is-new' : ''}`} initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>
            {v}
          </motion.li>
        ))}
      </ol>
      <AnimatePresence>
        {stage >= 5 && (
          <motion.pre key="code" className="story-code" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <code>{'int hand[5] = {7, 3, 9, 2, 5};\nsort(hand, hand + 5);\n// 2 3 5 7 9'}</code>
          </motion.pre>
        )}
      </AnimatePresence>
      <p className="widget-say">{t.cardSteps[Math.min(stage, t.cardSteps.length - 1)]}</p>
      <button className="btn btn-quiet" onClick={replay}>
        <Icon name="restart" size={16} /> {t.replay}
      </button>
    </figure>
  );
}

/* ---------- Chapter 6: a playlist where each song points to the next ---------- */
function PlaylistStory() {
  const { t } = useStore();
  const { ref, stage, replay } = useStage(5, [3500, 6500, 9500, 13500]);
  // Stages 0 to 2 build the chain; stage 3 slips a new song into the middle.
  const songs = ['Kesariya', 'Believer', 'Levitating'].slice(0, stage + 1);
  if (stage >= 3) songs.splice(1, 0, 'Perfect');
  return (
    <figure className="widget story" ref={ref}>
      <p className="widget-title">{t.story}</p>
      <ol className="linked playlist">
        {songs.map((song, i) => (
          <motion.li key={song} layout initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>
            <NodeBox data={song} next={i < songs.length - 1 ? '●' : 'nullptr'} lit={stage === 3 && song === 'Perfect'} />
          </motion.li>
        ))}
      </ol>
      <AnimatePresence>
        {stage >= 4 && (
          <motion.pre key="code" className="story-code" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            <code>{'struct Node {\n    string song;\n    Node* next;\n};'}</code>
          </motion.pre>
        )}
      </AnimatePresence>
      <p className="widget-say">{t.songSteps[Math.min(stage, t.songSteps.length - 1)]}</p>
      <button className="btn btn-quiet" onClick={replay}>
        <Icon name="restart" size={16} /> {t.replay}
      </button>
    </figure>
  );
}

const STORIES = { ch01: CartStory, ch02: TrainStory, ch03: NameStory, ch04: DollStory, ch05: CardStory, ch06: PlaylistStory };

export default function StoryIntro({ chapterId }) {
  const Story = STORIES[chapterId];
  if (Story) return <Story />;
  return FRAME_STORIES[chapterId] ? <FrameStory data={FRAME_STORIES[chapterId]} /> : null;
}
