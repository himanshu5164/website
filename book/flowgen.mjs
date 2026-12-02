// Flowchart drawing: shapes, and an automatic layout for the book's pseudocode.
// Pure functions (no files, no browser): used by flowcharts.mjs and tested from the site.
const INK = '#0e3a2e';
const PAPER = '#fbf9f3';
const YELLOW = '#ffd200';
export const H = 38; // height of a one-line box
const CH = 7.9; // width of one 13px monospace character
const GAP = 26; // length of an arrow between two shapes
const FONT = 'font-family="JetBrains Mono, Consolas, monospace" font-size="13" font-weight="600"';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const text = (x, y, s, anchor = 'middle', fill = INK) => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${fill}" ${FONT}>${esc(s)}</text>`;
const centred = (x, y, label, fill) => {
  const all = [label].flat();
  return all.map((s, i) => text(x, y + 4.5 + (i - (all.length - 1) / 2) * 15, s, 'middle', fill)).join('');
};
const style = (fill) => `fill="${fill}" stroke="${INK}" stroke-width="2"`;
const boxHeight = (label) => Math.max(H, [label].flat().length * 17 + 14);

// Shapes are centred on (x, y).
export const terminal = (x, y, label, w = 110) => {
  const h = boxHeight(label);
  return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${H / 2}" ${style(INK)}/>` + centred(x, y, label, YELLOW);
};
export const io = (x, y, label, w = 150) => {
  const h = boxHeight(label);
  return `<polygon points="${x - w / 2 + 14},${y - h / 2} ${x + w / 2},${y - h / 2} ${x + w / 2 - 14},${y + h / 2} ${x - w / 2},${y + h / 2}" ${style(PAPER)}/>` + centred(x, y, label);
};
export const box = (x, y, label, w = 160) => {
  const h = boxHeight(label);
  return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" ${style(PAPER)}/>` + centred(x, y, label);
};
export const diamond = (x, y, label, w = 130, h = 62) => `<polygon points="${x},${y - h / 2} ${x + w / 2},${y} ${x},${y + h / 2} ${x - w / 2},${y}" ${style(YELLOW)}/>` + centred(x, y, label);

// Flow lines through the given points; arrow() ends in a head. svg() names the marker per drawing.
export const line = (...pts) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${INK}" stroke-width="2"/>`;
export const arrow = (...pts) => line(...pts).replace('/>', ' marker-end="url(#TIP)"/>');
export const svg = (name, width, height, title, parts) => {
  const tip = `tip-${name}`; // a page holds many charts: a shared id would break the hidden ones
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(title)}">` +
    `<defs><marker id="${tip}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${INK}"/></marker></defs>` +
    parts.join('').replaceAll('url(#TIP)', `url(#${tip})`) +
    '</svg>'
  );
};

/* ---------- Pseudocode -> statements ---------- */
export function wrap(s, max = 24) {
  const out = [];
  for (const word of s.split(/\s+/)) {
    const last = out[out.length - 1];
    if (last !== undefined && `${last} ${word}`.length <= max) out[out.length - 1] = `${last} ${word}`;
    else out.push(word);
  }
  return out;
}

export function parse(lines) {
  const rows = lines
    .map((l) => l.replace(/\s{2,}\(.*\)$/, '').trim()) // drop side notes like "(base case)"
    .filter((l) => l && !/^(ALGORITHM\b|START$|STOP$)/.test(l));
  let i = 0;
  // A missing or stray END would silently draw a wrong chart, so it is an error.
  const close = (word) => {
    if (rows[i] !== `END ${word}`) throw new Error(`Pseudocode: expected "END ${word}", found "${rows[i] ?? 'the end'}"`);
    i++;
  };
  const block = () => {
    const out = [];
    while (i < rows.length && !/^(END |ELSE)/.test(rows[i])) {
      const row = rows[i++];
      let m;
      if ((m = row.match(/^IF (.*)$/))) out.push(ifChain(m[1]));
      else if ((m = row.match(/^WHILE (.*)$/))) {
        out.push({ type: 'loop', cond: m[1], body: block() });
        close('WHILE');
      } else if ((m = row.match(/^FOR EACH (.*)$/))) {
        out.push({ type: 'loop', cond: `another ${m[1]}`, body: block() });
        close('FOR');
      } else if ((m = row.match(/^FOR (\w+) ← (.*?) (DOWN TO|TO) (.*)$/))) {
        // A FOR loop is drawn as: set the counter, test it, run the body, step it.
        const [, v, from, dir, to] = m;
        const down = dir === 'DOWN TO';
        out.push({ type: 'process', text: `${v} ← ${from}` });
        const body = block();
        close('FOR');
        body.push({ type: 'process', text: `${v} ← ${v} ${down ? '-' : '+'} 1` });
        out.push({ type: 'loop', cond: `${v} ${down ? '≥' : '≤'} ${to}`, body });
      } else if (/^RETURN\b/.test(row)) out.push({ type: 'return', text: `Return${row.slice(6)}` });
      else if (/^(PRINT|INPUT)\b/.test(row)) out.push({ type: 'io', text: row[0] + row.slice(1, 5).toLowerCase() + row.slice(5) });
      else out.push({ type: 'process', text: row });
    }
    return out;
  };
  const ifChain = (cond) => {
    const node = { type: 'if', cond, yes: block(), no: [] };
    const row = rows[i] ?? '';
    if (row.startsWith('ELSE IF ')) {
      i++;
      node.no = [ifChain(row.slice(8))]; // the inner call consumes END IF
    } else {
      if (row === 'ELSE') {
        i++;
        node.no = block();
      }
      close('IF');
    }
    return node;
  };
  const all = block();
  if (i < rows.length) throw new Error(`Pseudocode: "${rows[i]}" has nothing to close`);
  return all;
}

/* ---------- Layout ----------
   Every piece sits on a vertical spine: { left, right, height, ends, draw(x, y) }.
   `ends` means every path returns, so nothing flows out of the bottom. */
const widest = (label) => Math.max(...label.map((s) => s.length)) * CH;

function shape(kind, label) {
  const w = Math.round(Math.max(120, widest(label) + (kind === 'io' ? 48 : 28)));
  const h = boxHeight(label);
  const draw = kind === 'io' ? io : kind === 'return' ? terminal : box;
  return { left: w / 2, right: w / 2, height: h, ends: kind === 'return', draw: (x, y) => draw(x, y + h / 2, label, w) };
}

function diamondSize(cond) {
  const label = wrap(cond, 20);
  label[label.length - 1] += ' ?'; // never leave the question mark alone on a line
  const th = label.length * 15 + 4;
  const h = Math.max(56, th * 2 + 14);
  const w = Math.round(Math.max(120, widest(label) / (1 - th / h) + 16));
  return { label, w, h };
}

function sequence(nodes) {
  // neighbouring process lines share one box
  const merged = [];
  for (const n of nodes) {
    const last = merged[merged.length - 1];
    if (n.type !== 'process') merged.push(n);
    else if (last?.type === 'process' && last.lines.length < 4) last.lines.push(...wrap(n.text));
    else merged.push({ type: 'process', lines: wrap(n.text) });
  }
  const pieces = merged.map(piece);
  const height = pieces.reduce((s, p) => s + p.height, 0) + GAP * Math.max(0, pieces.length - 1);
  return {
    left: Math.max(0, ...pieces.map((p) => p.left)),
    right: Math.max(0, ...pieces.map((p) => p.right)),
    height,
    ends: pieces.some((p) => p.ends),
    empty: pieces.length === 0,
    draw: (x, y) => {
      let at = y;
      return pieces
        .map((p, k) => {
          let out = '';
          if (k) {
            out += arrow([x, at], [x, at + GAP]);
            at += GAP;
          }
          out += p.draw(x, at);
          at += p.height;
          return out;
        })
        .join('');
    },
  };
}

function piece(n) {
  if (n.type === 'process') return shape('box', n.lines);
  if (n.type === 'io') return shape('io', wrap(n.text));
  if (n.type === 'return') return shape('return', wrap(n.text));
  const d = diamondSize(n.cond);
  const head = (x, y) => diamond(x, y + d.h / 2, d.label, d.w, d.h);
  const below = d.h + GAP;
  if (n.type === 'loop') {
    const body = sequence(n.body);
    const left = Math.max(body.left, d.w / 2) + 22;
    const right = Math.max(body.right, d.w / 2) + 22;
    const bodyEnd = below + body.height;
    const height = bodyEnd + 44;
    return {
      left,
      right: right + 8,
      height,
      ends: false,
      draw: (x, y) =>
        head(x, y) +
        arrow([x, y + d.h], [x, y + below]) +
        text(x + 8, y + d.h + 17, 'Yes', 'start') +
        body.draw(x, y + below) +
        (body.ends ? '' : arrow([x, y + bodyEnd], [x, y + bodyEnd + 14], [x - left, y + bodyEnd + 14], [x - left, y + d.h / 2], [x - d.w / 2, y + d.h / 2])) +
        text(x + d.w / 2 + 3, y + d.h / 2 - 6, 'No', 'start') +
        line([x + d.w / 2, y + d.h / 2], [x + right, y + d.h / 2], [x + right, y + bodyEnd + 30], [x, y + bodyEnd + 30]) +
        line([x, y + bodyEnd + 30], [x, y + height]),
    };
  }
  // if: "Yes" runs down the spine, "No" goes through a column on the right
  const yes = sequence(n.yes);
  const no = sequence(n.no);
  const offset = Math.max(yes.right, d.w / 2) + 24 + Math.max(no.left, 4);
  const height = below + Math.max(yes.height, no.height) + GAP;
  const ends = yes.ends && no.ends;
  return {
    left: Math.max(yes.left, d.w / 2),
    right: offset + Math.max(no.right, 12),
    height,
    ends,
    draw: (x, y) => {
      const mid = y + d.h / 2;
      const merge = y + height - 12;
      const nx = x + offset;
      let out = head(x, y) + arrow([x, y + d.h], [x, y + below]) + text(x + 8, y + d.h + 17, 'Yes', 'start') + yes.draw(x, y + below);
      out += text(x + d.w / 2 + 3, mid - 6, 'No', 'start');
      if (!yes.ends) out += line([x, y + below + yes.height], [x, merge]);
      if (no.empty) out += line([x + d.w / 2, mid], [nx, mid], [nx, merge]);
      else {
        out += arrow([x + d.w / 2, mid], [nx, mid], [nx, y + below]) + no.draw(nx, y + below);
        if (!no.ends) out += line([nx, y + below + no.height], [nx, merge]);
      }
      if (!no.ends) out += arrow([nx, merge], [x + 1, merge]);
      if (!ends) out += line([x, merge], [x, y + height]);
      return out;
    },
  };
}

// One drawing for one algorithm written in the book's pseudocode.
export const chart = (name, title, lines) => chartNodes(name, title, parse(lines));

// The same drawing from ready-made steps (the site builds these from edited C++).
export function chartNodes(name, title, nodes) {
  const body = sequence(nodes);
  const pad = 14;
  const x = Math.round(pad + Math.max(body.left, 60));
  const width = Math.round(x + Math.max(body.right, 60) + pad);
  const top = pad + H + GAP;
  const stopAt = top + body.height + GAP;
  const height = Math.round(body.ends ? top + body.height + pad : stopAt + H + pad);
  return svg(name, width, height, title, [
    terminal(x, pad + H / 2, 'Start'),
    arrow([x, pad + H], [x, top]),
    body.draw(x, top),
    body.ends ? '' : arrow([x, top + body.height], [x, stopAt]) + terminal(x, stopAt + H / 2, 'Stop'),
  ]);
}

// A pseudocode listing may hold several algorithms, separated by a blank line.
export const split = (lines) => lines.join('\n').split(/\n\s*\n/).map((part) => part.split('\n'));

// Chapters 2-4 get flowcharts; the growth listing is a summary of loops, not one algorithm.
export const hasFlowchart = (path) => /^ch0[2-9]|^ch1/.test(path) && path !== 'ch02/06_growth.cpp';
export const flowName = (path, k) => `${path.replace('/', '-').replace('.cpp', '')}${k ? `-${k + 1}` : ''}`;
