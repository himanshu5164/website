const hangStyle = (text) => {
  const indent = text.match(/^ */)[0].length;
  return indent ? { paddingLeft: `${indent}ch`, textIndent: `-${indent}ch` } : undefined;
};
const keepComment = (text) => text.replace('// ', '//\u00a0');

// A program with line numbers; the line the visualizer is on gets a marker in the margin.
export default function CodeLines({ source, mark, from = 1, to }) {
  const lines = source.trimEnd().split('\n');
  const last = to ?? lines.length;
  return (
    <pre className="codelines" aria-label="code">
      {lines.slice(from - 1, last).map((text, i) => {
        const n = from + i;
        return (
          <span key={n} className={n === mark ? 'codeline is-marked' : 'codeline'} aria-current={n === mark ? 'step' : undefined}>
            <span className="codeline-n">{n}</span>
            <span className="codeline-t" style={hangStyle(text)}>{keepComment(text) || ' '}</span>
          </span>
        );
      })}
    </pre>
  );
}
