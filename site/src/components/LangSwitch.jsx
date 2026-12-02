import { useStore } from '../lib/store.jsx';
import { LANG_NAMES } from '../i18n/strings.js';

export default function LangSwitch() {
  const { lang, setLang, t } = useStore();
  return (
    <div className="lang" role="group" aria-label={t.language}>
      {Object.entries(LANG_NAMES).map(([code, name]) => (
        <button key={code} aria-pressed={lang === code} onClick={() => setLang(code)} lang={code === 'en' ? 'en' : 'hi-Latn'}>
          {name}
        </button>
      ))}
    </div>
  );
}
