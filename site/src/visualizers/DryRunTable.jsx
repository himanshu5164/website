import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import CodeLines from './CodeLines.jsx';
import { useStore } from '../lib/store.jsx';
import { code } from '../lib/content.js';
import { binarySearchSteps } from '../lib/steps.js';

const PRICES = [5, 12, 18, 23, 37, 41, 59, 64, 78, 90];
const NUM_FIELDS = ['low', 'high', 'mid', 'value'];

// The reader fills the dry-run table for binary search; each cell is checked as they type.
// The row they are on is highlighted as "your turn", and the code line of their last
// correct decision is marked in the program beside it.
export default function DryRunTable({ arr = PRICES, target = 18 }) {
  const { t, award } = useStore();
  const steps = useMemo(() => binarySearchSteps(arr, target).filter((s) => s.decision !== 'missing'), [arr, target]);
  const [cells, setCells] = useState({});

  const key = (r, f) => `${r}.${f}`;
  const verdict = (r, f) => {
    const v = cells[key(r, f)];
    if (v === undefined || v === '') return null;
    return String(steps[r][f]) === String(v).trim();
  };
  const rowDone = (r) => [...NUM_FIELDS, 'decision'].every((f) => verdict(r, f) === true);
  const current = steps.findIndex((_, r) => !rowDone(r));
  const allDone = current === -1;
  const lastDone = allDone ? steps.length - 1 : current - 1;
  useEffect(() => {
    if (allDone) award(`dryrun:${target}:${arr.join(',')}`, 20, t.xpDryRun);
  }, [allDone]); // eslint-disable-line react-hooks/exhaustive-deps
  const set = (r, f) => (e) => setCells({ ...cells, [key(r, f)]: e.target.value });

  return (
    <figure className="widget">
      <p className="widget-title">{t.dryRunTitle(target)}</p>
      <p className="widget-note">
        <code>{arr.join(' ')}</code>
      </p>
      <p className="widget-note">{t.dryRunHelp}</p>
      <div className="table-wrap" tabIndex={0} role="region" aria-label={t.dryRunTitle(target)}>
        <table className="dryrun">
          <thead>
            <tr>
              <th scope="col">{t.step}</th>
              <th scope="col">low</th>
              <th scope="col">high</th>
              <th scope="col">mid</th>
              <th scope="col">a[mid]</th>
              <th scope="col">{t.decision}</th>
            </tr>
          </thead>
          <tbody>
            {steps.map((s, r) => (
              <tr key={r} className={r === current ? 'is-turn' : undefined}>
                <th scope="row">{r + 1}</th>
                {NUM_FIELDS.map((f) => (
                  <td key={f}>
                    <Cell ok={verdict(r, f)} t={t}>
                      <input aria-label={`${t.step} ${r + 1} ${f === "value" ? "a[mid]" : f}`} inputMode="numeric" autoComplete="off" value={cells[key(r, f)] ?? ''} onChange={set(r, f)} />
                    </Cell>
                  </td>
                ))}
                <td>
                  <Cell ok={verdict(r, 'decision')} t={t}>
                    <select aria-label={`${t.step} ${r + 1} ${t.decision}`} value={cells[key(r, 'decision')] ?? ''} onChange={set(r, 'decision')}>
                      <option value="">{t.choose}</option>
                      <option value="left">{t.left}</option>
                      <option value="right">{t.right}</option>
                      <option value="found">{t.foundOpt}</option>
                    </select>
                  </Cell>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="widget-say" aria-live="polite">
        {allDone && (
          <>
            <Icon name="check" size={16} /> {t.dryRunDone}
          </>
        )}
      </p>
      <CodeLines source={code('ch02/04_binary_search.cpp')} from={7} to={21} mark={lastDone >= 0 ? steps[lastDone].line : 11} />
    </figure>
  );
}

function Cell({ ok, t, children }) {
  return (
    <span className={`cell-input${ok === true ? ' is-right' : ok === false ? ' is-wrong' : ''}`}>
      {children}
      {ok === true && <Icon name="check" size={14} label={t.correct} />}
      {ok === false && <Icon name="cross" size={14} label={t.wrong} />}
    </span>
  );
}
