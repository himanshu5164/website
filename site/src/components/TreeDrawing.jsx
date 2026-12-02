import { motion } from 'motion/react';

// The one way a tree is drawn on this site, in the pattern of the DSC lab: round nodes,
// straight edges and a dashed line for every level. link marks a B+ leaf link.
//   nodes [{ id, text, column, depth, state?, badge? }] · edges [{ from, to, on? }]
//   state: is-now | is-rel | is-wait | is-done · onPick(id) turns the nodes into buttons
const GAP = 20;
const ROW = 70;
const Y = (node) => 34 + node.depth * ROW;

export default function TreeDrawing({ nodes, edges, label, onPick, picked }) {
  // a node is a circle, and stretches into a pill for a long value
  const size = Math.max(38, ...nodes.map((n) => String(n.text).length * 9 + 14));
  const step = size + (size > 60 ? GAP / 2 : GAP); // wide B-tree pills sit closer
  const span = Math.max(0, ...nodes.map((n) => n.column)) * step;
  const width = Math.max(320, 66 + span + size + 12);
  const left = (width - span) / 2 + 14; // centred, leaving room for the level names
  const deepest = Math.max(0, ...nodes.map((n) => n.depth));
  const height = 68 + deepest * ROW;
  const X = (node) => left + node.column * step;

  return (
    <div className="tree-scroll">
      <svg className="tree-svg" viewBox={`0 0 ${width} ${height}`} style={{ minWidth: Math.round(width * 0.66) }} role={onPick ? 'group' : 'img'} aria-label={`${label}: ${nodes.map((n) => n.text).join(', ')}`}>
        {Array.from({ length: deepest + 1 }, (_, d) => (
          <g key={d} className="tree-level">
            <line x1="4" x2={width - 4} y1={34 + d * ROW} y2={34 + d * ROW} />
            <text x="4" y={28 + d * ROW}>
              Level {d}
            </text>
          </g>
        ))}
        {edges.map(({ from, to, on, link }) => (
          <line key={`${from.id}>${to.id}`} className={`tree-edge${on ? ' is-on' : ''}${link ? ' is-link' : ''}`} x1={X(from)} y1={Y(from)} x2={X(to)} y2={Y(to)} />
        ))}
        {nodes.map((n) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`tree-node ${n.state ?? ''}${onPick ? ' is-button' : ''}`}
            {...(onPick && {
              role: 'button',
              tabIndex: 0,
              'aria-label': n.text,
              'aria-pressed': picked === n.id,
              onClick: () => onPick(n.id),
              onKeyDown: (e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                e.preventDefault();
                onPick(n.id);
              },
            })}
          >
            <rect x={X(n) - size / 2} y={Y(n) - 19} width={size} height="38" rx="19" />
            <text x={X(n)} y={Y(n) + 5}>
              {n.text}
            </text>
            {n.badge && (
              <text className="tree-badge" x={X(n)} y={Y(n) + 33}>
                {n.badge}
              </text>
            )}
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
