import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import Markdown from '../components/Markdown.jsx';
import CodeRunner from '../components/CodeRunner.jsx';
import PracticeSet from '../components/PracticeSet.jsx';
import ArrayViz from '../visualizers/ArrayViz.jsx';
import BigORace from '../visualizers/BigORace.jsx';
import DryRunTable from '../visualizers/DryRunTable.jsx';
import ComplexityLadder from '../visualizers/ComplexityLadder.jsx';
import CaseBounds from '../visualizers/CaseBounds.jsx';
import StringScanner from '../visualizers/StringScanner.jsx';
import CallStack from '../visualizers/CallStack.jsx';
import SortRace from '../visualizers/SortRace.jsx';
import TreeExplorer from '../visualizers/TreeExplorer.jsx';
import LinkedList from '../visualizers/LinkedList.jsx';
import StackQueue from '../visualizers/StackQueue.jsx';
import StlFinder from '../visualizers/StlFinder.jsx';
import DpTable from '../visualizers/DpTable.jsx';
import CoinPicker from '../visualizers/CoinPicker.jsx';
import GraphLab from '../visualizers/GraphLab.jsx';
import AvlLab from '../visualizers/AvlLab.jsx';
import RbLab from '../visualizers/RbLab.jsx';
import DsLab from '../visualizers/DsLab.jsx';
import { DS_LESSONS } from '../lib/dslab.js';
import BTreeLab from '../visualizers/BTreeLab.jsx';
import { GRAPH_KINDS } from '../lib/graphlab.js';
import HeapWidget from '../visualizers/HeapWidget.jsx';
import BstWidget from '../visualizers/BstWidget.jsx';
import SortSteps from '../visualizers/SortSteps.jsx';
import TreeWalk, { TreeDelete } from '../visualizers/TreeWalk.jsx';
import { SORTS } from '../lib/stories.js';
import HashBuckets from '../visualizers/HashBuckets.jsx';
import { FrameScene, FrameStory } from '../visualizers/Frames.jsx';
import { FRAME_SCENES, FRAME_STORIES } from '../visualizers/chapterData.js';
import { SCENES } from '../visualizers/Scenes.jsx';
import StoryIntro from '../visualizers/StoryIntro.jsx';
import DestinationBoard, { CurrentWindow } from '../components/DestinationBoard.jsx';
import Icon from '../components/Icon.jsx';
import { useStore } from '../lib/store.jsx';
import { findChapter, chapterMarkdown, parseChapter, code, flow, sampleInput, chapters, appendixA } from '../lib/content.js';

const WIDGETS = { 'array-viz': ArrayViz, 'bigo-race': BigORace, 'dry-run': DryRunTable, 'complexity-ladder': ComplexityLadder, 'case-bounds': CaseBounds, 'string-scan': StringScanner, 'call-stack': CallStack, 'sort-race': SortRace, 'linked-list': LinkedList, 'stack-queue': StackQueue, 'stl-finder': StlFinder, 'dp-table': DpTable, 'coin-picker': CoinPicker, 'heap': HeapWidget, 'bst': BstWidget, 'hash-buckets': HashBuckets };
// step-by-step stories: placed with anim markers, so the printed book leaves them out
const STORIES = {
  ...Object.fromEntries(SORTS.map((kind) => [`sort-${kind}`, () => <SortSteps kind={kind} />])),
  ...Object.fromEntries(GRAPH_KINDS.map((kind) => [`graphlab-${kind}`, () => <GraphLab kind={kind} />])),
  ...Object.fromEntries(Object.keys(DS_LESSONS).map((id) => [`ds-${id}`, () => <DsLab id={id} />])),
  'ds-list-search': () => <DsLab id="list" start={{ op: 'search', value: 30 }} />,
  'ds-list-double': () => <DsLab id="list" start={{ kind: 'double' }} />,
  'ds-list-circular': () => <DsLab id="list" start={{ kind: 'circular' }} />,
  'ds-cqueue': () => <DsLab id="queue" start={{ kind: 'circular' }} />,
  'story-search': () => <FrameStory data={FRAME_STORIES.ch02search} />,
  'story-queue': () => <FrameStory data={FRAME_STORIES.ch07queue} />,
  'avl-lab': AvlLab,
  'rb-lab': RbLab,
  'btree-lab': BTreeLab,
  'bplus-lab': () => <BTreeLab plus />,
  'tree-explorer': TreeExplorer,
};
// "Where you see this" sections become the textbook's "Do you know?" box.
const KNOW = /^(Where you see this|Yeh kahan dikhta hai)$/;
const stripPrefix = (title) => title.replace(/^(Chapter \d+|Appendix [A-Z]):\s*/, '');

const readable = [...chapters.filter((c) => c.written), appendixA];
const routeTitle = (c, lang) => (c.written ? stripPrefix(parseChapter(chapterMarkdown(c, lang)).title) : c.title);

export default function ChapterPage() {
  const { id } = useParams();
  const { t, lang, visit, finish, finished } = useStore();
  const chapter = findChapter(id);
  const doc = useMemo(() => (chapter?.written ? parseChapter(chapterMarkdown(chapter, lang)) : null), [chapter, lang]);

  const [current, setCurrent] = useState(0);
  const [railOpen, setRailOpen] = useState(false);

  useEffect(() => {
    if (chapter?.written) visit(chapter.id);
    window.scrollTo(0, 0);
  }, [chapter?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll-spy: the rail marks the section whose top most recently passed the upper third of the screen.
  useEffect(() => {
    const sections = [...document.querySelectorAll('.column > section')];
    if (!sections.length) return undefined;
    const pick = () => {
      const line = window.innerHeight / 3;
      let idx = 0;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= line) idx = i;
      });
      setCurrent(idx);
    };
    pick();
    window.addEventListener('scroll', pick, { passive: true });
    return () => window.removeEventListener('scroll', pick);
  }, [doc]);

  if (!doc) return <Navigate to="/" replace />;

  const pos = readable.indexOf(chapter);
  const prev = readable[pos - 1];
  const next = readable[pos + 1];
  const num = (i) => `${chapter.num}.${i + 1}`;
  // The route: chapters in order (written or not) are the stops on the board.
  const routePrev = typeof chapter.num === 'number' ? chapters.find((c) => c.num === chapter.num - 1) : null;
  const routeNext = typeof chapter.num === 'number' ? chapters.find((c) => c.num === chapter.num + 1) : null;

  return (
    <div className="chapter" style={{ '--ch': chapter.color }}>
      <DestinationBoard
        num={chapter.num}
        label={doc.title.split(':')[0]}
        title={stripPrefix(doc.title)}
        prev={routePrev ? `${routePrev.num}  ${routeTitle(routePrev, lang)}` : null}
        next={routeNext ? `${routeNext.num}  ${routeTitle(routeNext, lang)}` : null}
      />
      {doc.sections[current] && (
        <CurrentWindow
          route={chapter.num}
          number={num(current)}
          heading={KNOW.test(doc.sections[current].heading) ? t.doYouKnow : doc.sections[current].heading}
        />
      )}

      <div className="chapter-body">
        <nav className={`rail${railOpen ? ' is-open' : ''}`} aria-label={t.inThisChapter}>
          <button className="rail-toggle" aria-expanded={railOpen} onClick={() => setRailOpen(!railOpen)}>
            {t.inThisChapter} <span className="num">({doc.sections.length})</span>
            <Icon name={railOpen ? "minus" : "plus"} size={20} />
          </button>
          <p className="rail-title">{t.inThisChapter}</p>
          <ol>
            {doc.sections.map((s, i) => (
              <li key={i}>
                <a href={`#s${i + 1}`} onClick={(e) => { setRailOpen(false); jump(e, `s${i + 1}`); }} aria-current={i === current ? 'location' : undefined}>
                  <span className="secnum">{num(i)}</span> {KNOW.test(s.heading) ? t.doYouKnow : s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="column">
          <StoryIntro chapterId={chapter.id} />
          <Blocks blocks={doc.intro} chapter={chapter} />
          {doc.sections.map((s, i) => {
            const body = <Blocks blocks={s.blocks} chapter={chapter} />;
            const heading = (
              <h2 id={`h${i + 1}`} tabIndex={-1} className={KNOW.test(s.heading) ? 'box-heading' : undefined}>
                <span className="secnum">{num(i)}</span> {KNOW.test(s.heading) ? t.doYouKnow : s.heading}
              </h2>
            );
            return (
              <section key={i} id={`s${i + 1}`} aria-labelledby={`h${i + 1}`}>
                {KNOW.test(s.heading) ? (
                  <aside className="box box-know">
                    {heading}
                    {body}
                  </aside>
                ) : (
                  <>
                    {heading}
                    {body}
                  </>
                )}
              </section>
            );
          })}

          <footer className="chapter-end">
            {chapter.id !== 'setup' && (
              <button
                className={`btn ${finished[chapter.id] ? 'btn-quiet' : 'btn-ink'}`}
                onClick={() => finish(chapter.id)}
                aria-disabled={finished[chapter.id] || undefined /* stays focusable after the click */}
              >
                <Icon name="check" size={16} />
                {finished[chapter.id] ? t.markedDone : t.markDone}
              </button>
            )}
            <nav className="pager" aria-label={`${t.prev} / ${t.next}`}>
              {prev ? (
                <Link to={`/chapter/${prev.id}`} className="pager-link">
                  <span>{t.prev}</span>
                  {prev.num}. {stripPrefix(parseChapter(chapterMarkdown(prev, lang)).title)}
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link to={`/chapter/${next.id}`} className="pager-link pager-next">
                  <span>{t.next}</span>
                  {next.num}. {stripPrefix(parseChapter(chapterMarkdown(next, lang)).title)}
                </Link>
              )}
            </nav>
          </footer>
        </article>
      </div>
    </div>
  );
}

// Scroll to a section without putting the anchor into the hash router's URL.
function jump(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  el.querySelector('h2')?.focus({ preventScroll: true });
}

function Blocks({ blocks, chapter }) {
  return blocks.map((b, i) => {
    if (b.type === 'md') return <Markdown key={i}>{b.text}</Markdown>;
    if (b.type === 'code') return <CodeRunner key={`${i}-${b.value}`} path={b.value} source={code(b.value)} stdin={sampleInput(b.value)} predict={b.predict} />;
    if (b.type === 'practice') return <PracticeSet key={i} chapterId={b.value} chapterNum={chapter.num} />;
    // Our own SVG files, so inserting the markup is safe.
    if (b.type === 'flow') return <figure key={i} className="flowchart" dangerouslySetInnerHTML={{ __html: flow(b.value) }} />;
    if (b.type === 'anim') {
      const Scene = SCENES[b.value];
      if (Scene) return <Scene key={i} />;
      const Story = STORIES[b.value];
      if (Story) return <Story key={i} />;
    return FRAME_SCENES[b.value] ? <FrameScene key={i} data={FRAME_SCENES[b.value]} /> : null;
    }
    const Widget = WIDGETS[b.value];
    return Widget ? <Widget key={i} /> : null;
  });
}
