// One linked-list node drawn as its parts: the value, and where the next node is
// (a doubly linked node also shows what its prev link leads to, on the left).
export default function NodeBox({ data, prev, next, lit }) {
  return (
    <span className={`node-box${lit ? ' is-lit' : ''}`}>
      {prev !== undefined && (
        <span className="node-prev">
          <small>prev</small>
          {prev}
        </span>
      )}
      <span className="node-data">
        <small>data</small>
        {data}
      </span>
      <span className="node-next">
        <small>next</small>
        {next}
      </span>
    </span>
  );
}
