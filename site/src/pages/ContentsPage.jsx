import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import LangSwitch from '../components/LangSwitch.jsx';
import XpChip from '../components/XpChip.jsx';
import { useStore } from '../lib/store.jsx';
import { chapters, appendixA, practice, chapterMarkdown, parseChapter } from '../lib/content.js';

const titleFor = (c, lang) => (c.written ? parseChapter(chapterMarkdown(c, lang)).title.replace(/^(Chapter \d+|Appendix [A-Z]):\s*/, '') : c.title);

// The book's contents page doubles as the roadmap: order, what to read first, and where you stand.
export default function ContentsPage() {
  const { t, lang, finished, solved, last } = useStore();
  // "You are here": the chapter you last opened, or the first unfinished one.
  const here = last ?? chapters.find((c) => c.written && !finished[c.id])?.id ?? 'ch01';
  return (
    <div className="contents-page">
      <header className="cover">
        <div className="band-bar">
          <span className="cover-mark">DSA · C++</span>
          <div className="band-tools">
            <XpChip />
            <LangSwitch />
          </div>
        </div>
        <h1 className="cover-title">DSA with C++ for Beginners</h1>
        <p className="cover-sub">
          {lang === 'hinglish'
            ? 'Data Structures Aur Algorithms, ek real world example aur interactive website ke saath. Padho, guess karo, run karo, solve karo.'
            : 'Data Structures And Algorithms with one real world example and interactive website. Read it, guess it, run it, solve it.'}
        </p>
      </header>

      <main className="contents">
        <h2 className="contents-title">{t.contents}</h2>
        <ol className="toc">
          {chapters.map((c) => {
            const probs = c.practice ? practice(c.practice) : [];
            const done = probs.filter((p) => solved[p.id]).length;
            const isHere = here === c.id;
            const row = (
              <>
                <span className="toc-num">{c.num}</span>
                <span className="toc-main">
                  <span className="toc-title">{titleFor(c, lang)}</span>
                  <span className="toc-hook">{c.hook[lang]}</span>
                  <span className="toc-meta">
                    {c.needs.length > 0 && (
                      <span>
                        {t.needs}: {c.needs.map((n) => `${n}`).join(', ')}
                      </span>
                    )}
                    {c.written && probs.length > 0 && <span>{t.solvedOf(done, probs.length)}</span>}
                    {!c.written && (
                      <span className="toc-locked">
                        <Icon name="lock" size={14} /> {t.comingSoon}
                      </span>
                    )}
                  </span>
                </span>
                {finished[c.id] && (
                  <span className="toc-done">
                    <Icon name="check" size={16} /> {t.markedDone}
                  </span>
                )}
                {isHere && c.written && <span className="toc-here">{t.youAreHere}</span>}
              </>
            );
            return (
              <li key={c.id} className={`toc-row${c.written ? '' : ' is-locked'}${isHere ? ' is-here' : ''}`} style={{ '--ch': c.color }}>
                {c.written ? (
                  <Link to={`/chapter/${c.id}`} className="toc-link">
                    {row}
                  </Link>
                ) : (
                  <div className="toc-link">{row}</div>
                )}
              </li>
            );
          })}
          <li className="toc-row toc-appendix" style={{ '--ch': appendixA.color }}>
            <Link to="/chapter/setup" className="toc-link">
              <span className="toc-num">A</span>
              <span className="toc-main">
                <span className="toc-title">{titleFor(appendixA, lang)}</span>
              </span>
            </Link>
          </li>
        </ol>
        <p className="contents-foot">
          <Link to="/progress">{t.progress}</Link>
        </p>
      </main>
    </div>
  );
}
