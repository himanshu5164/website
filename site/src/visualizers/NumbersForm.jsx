import { useState } from 'react';
import { useStore } from '../lib/store.jsx';
import { parseNumbers } from '../lib/storyCode.js';

const TEXT = {
  en: { label: 'Your numbers', run: 'Run', error: (max, min) => `Type ${min} to ${max} different whole numbers from 0 to 999, with spaces between.` },
  hinglish: { label: 'Apne numbers', run: 'Chalao', error: (max, min) => `0 se 999 tak ke ${min} se ${max} alag poore numbers likho, beech mein space.` },
};

// Lets the reader run an animation on their own numbers.
export default function NumbersForm({ start, max, min = 2, label, onRun }) {
  const { lang } = useStore();
  const L = TEXT[lang];
  const [text, setText] = useState(start.join(' '));
  const [bad, setBad] = useState(false);
  return (
    <form
      className="lab-numbers"
      onSubmit={(e) => {
        e.preventDefault();
        const values = parseNumbers(text, min, max);
        setBad(!values);
        if (values) onRun(values);
      }}
    >
      <label>
        {label ?? L.label}
        <input type="text" inputMode="numeric" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" spellCheck="false" />
      </label>
      <button className="btn btn-quiet" type="submit">
        {L.run}
      </button>
      {bad && (
        <p className="lab-error" role="alert">
          {L.error(max, min)}
        </p>
      )}
    </form>
  );
}
