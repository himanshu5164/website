import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import hljs from 'highlight.js/lib/core';
import cpp from 'highlight.js/lib/languages/cpp';
import { useStore } from '../lib/store.jsx';

hljs.registerLanguage('cpp', cpp); // only C++: keeps the bundle small for slow connections

const textOf = (node) => (node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join(''));

// Book callouts become textbook feature boxes. The kind comes from the callout's opening words.
const KINDS = [
  [/^(Guess first|Pehle guess karo)/, 'try', 'tryThis'],
  [/^(Easy to miss|Yahan sab phaste hain)/, 'watch', 'watchOut'],
  [/^Pattern:/, 'pattern', 'think'],
  [/^Definition:/, 'define', 'definition'],
];

function Box({ node, children }) {
  const { t } = useStore();
  const text = textOf(node).trim();
  const [, kind, label] = KINDS.find(([re]) => re.test(text)) ?? [null, 'note', 'note'];
  return (
    <aside className={`box box-${kind}`}>
      <p className="box-label">{t[label]}</p>
      {children}
    </aside>
  );
}

function Table({ children }) {
  const { t } = useStore();
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label={t.table}>
      <table>{children}</table>
    </div>
  );
}

// Quiz answers stay folded until the reader asks for them.
function Paragraph({ node, children }) {
  const { t } = useStore();
  if (!textOf(node).startsWith('Answers:')) return <p>{children}</p>;
  return (
    <details className="answers">
      <summary>{t.showAnswers}</summary>
      <p>{children}</p>
    </details>
  );
}

const components = {
  p: Paragraph,
  // hljs escapes the source, so the HTML it returns is safe to insert.
  code: ({ className, children }) =>
    className === 'language-cpp' ? (
      <code className="hljs language-cpp" dangerouslySetInnerHTML={{ __html: hljs.highlight(String(children).replace(/\n$/, ''), { language: 'cpp' }).value }} />
    ) : (
      <code className={className}>{children}</code>
    ),
  blockquote: Box,
  table: Table,
  a: ({ href, children }) => (
    <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      {children}
    </a>
  ),
};

export default function Markdown({ children }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </ReactMarkdown>
  );
}
