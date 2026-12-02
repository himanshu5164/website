import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import LangSwitch from '../components/LangSwitch.jsx';
import XpChip from '../components/XpChip.jsx';
import { useStore } from '../lib/store.jsx';
import { chapters, practice } from '../lib/content.js';
import { liveStreak, today } from '../lib/xp.js';

export default function ProgressPage() {
  const { t, lang, finished, solved, predictions, reset, xp, streak } = useStore();
  const written = chapters.filter((c) => c.written);
  const problems = written.flatMap((c) => (c.practice ? practice(c.practice) : []).map((p, i) => ({ ...p, num: `${c.num}.${i + 1}`, color: c.color })));
  const solvedCount = problems.filter((p) => solved[p.id]).length;
  const nothing = !Object.keys(finished).length && !solvedCount && !predictions.total;

  return (
    <div className="contents-page">
      <header className="cover cover-small">
        <div className="band-bar">
          <Link to="/" className="band-home">
            {t.contents}
          </Link>
          <div className="band-tools">
            <XpChip />
            <LangSwitch />
          </div>
        </div>
        <h1 className="cover-title">{t.progress}</h1>
        <p className="cover-sub">{t.progressIntro}</p>
      </header>
      <main className="contents">
        {nothing && <p className="notice">{t.nothingYet}</p>}
        <p className="widget-note">{t.streakHelp}</p>
        <dl className="tally">
          <div>
            <dt>{t.xpTotal}</dt>
            <dd className="num">{xp} XP</dd>
          </div>
          <div>
            <dt>{t.streakLabel}</dt>
            <dd className="num">{t.streakDays(liveStreak(streak, today()))}</dd>
          </div>
          <div>
            <dt>{t.chaptersFinished}</dt>
            <dd className="num">
              {written.filter((c) => finished[c.id]).length} / {written.length}
            </dd>
          </div>
          <div>
            <dt>{t.exercisesSolved}</dt>
            <dd className="num">
              {solvedCount} / {problems.length}
            </dd>
          </div>
          <div>
            <dt>{t.predictionsRight}</dt>
            <dd className="num">
              {predictions.right} / {predictions.total}
            </dd>
          </div>
        </dl>
        <ol className="ladder">
          {problems.map((p) => (
            <li key={p.id} className={solved[p.id] ? 'is-solved' : undefined} style={{ '--ch': p.color }}>
              <span className="secnum">{t.exercise} {p.num}</span>
              <span>{p.title[lang]}</span>
              <span className={`level level-${p.level}`}>{t[p.level]}</span>
              {solved[p.id] && (
                <span className="solved-word">
                  <Icon name="check" size={16} /> {t.solved}
                </span>
              )}
            </li>
          ))}
        </ol>
        {!nothing && (
          <button className="btn btn-quiet" onClick={() => window.confirm(`${t.resetProgress}?`) && reset()}>
            <Icon name="restart" size={16} /> {t.resetProgress}
          </button>
        )}
      </main>
    </div>
  );
}
