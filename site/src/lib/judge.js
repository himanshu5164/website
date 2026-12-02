// Runs a learner's program on the practice tests, one at a time, and stops at the first failure.

// Same rule as code/check.mjs: ignore CRLF and trailing spaces at line ends and at the end.
export const normalizeOutput = (s) =>
  s.replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trimEnd();

export const sameOutput = (a, b) => normalizeOutput(a) === normalizeOutput(b);

// run(source, stdin) -> result from runCpp. Tests run in order so the first failure is the easiest one.
// signal: AbortSignal; aborting stops before the next test (e.g. the learner left the page).
export async function judge(source, tests, run, onProgress = () => {}, signal) {
  for (let i = 0; i < tests.length; i++) {
    if (signal?.aborted) return { verdict: 'cancelled' };
    onProgress(i);
    const r = await run(source, tests[i].input, signal);
    if (r.compileErrors) return { verdict: 'compile', result: r, passed: 0, total: tests.length };
    if (r.timedOut || r.exitCode !== 0) return { verdict: 'runtime', result: r, test: tests[i], index: i, passed: i, total: tests.length };
    if (!sameOutput(r.stdout, tests[i].output)) return { verdict: 'wrong', result: r, test: tests[i], index: i, passed: i, total: tests.length };
  }
  return { verdict: 'accepted', passed: tests.length, total: tests.length };
}
