import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { useStore } from '../lib/store.jsx';
import { liveStreak, today } from '../lib/xp.js';

// XP and daily streak, shown in every page header; links to the progress page.
export default function XpChip() {
  const { xp, streak, t } = useStore();
  const days = liveStreak(streak, today());
  return (
    <Link to="/progress" className="xp-chip" aria-label={`${xp} XP, ${t.streakDays(days)}. ${t.progress}`}>
      <Icon name="bolt" size={15} />
      <span className="num">{xp}</span>
      <span className="xp-sep" aria-hidden="true" />
      <Icon name="flame" size={15} />
      <span className="num">{days}</span>
    </Link>
  );
}
