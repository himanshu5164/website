// Compiles and runs C++ on Compiler Explorer (godbolt.org). Free, no key, CORS enabled.
// Response shape checked against the live API: buildResult.code != 0 means a compile error,
// exit code 139 = segfault, 134 = abort, timedOut = time limit.
const COMPILER = 'g153'; // x86-64 gcc 15.3
const URL = `https://godbolt.org/api/compiler/${COMPILER}/compile`;
const TIMEOUT_MS = 30000;

// message: 'offline' | 'timeout' | 'busy' | 'service' (see networkMessage in CodeRunner.jsx)
export class NetworkError extends Error {}

const lines = (list) => (list ?? []).map((l) => l.text);

export async function runCpp(source, stdin = '', signal) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const stop = () => controller.abort();
  signal?.addEventListener('abort', stop);
  try {
    let res;
    try {
      res = await fetch(URL, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          source,
          options: {
            userArguments: '-std=c++17 -O2',
            executeParameters: { args: [], stdin },
            compilerOptions: { executorRequest: true },
            filters: { execute: true },
            tools: [],
            libraries: [],
          },
          lang: 'c++',
          allowStoreCodeDebug: false,
        }),
      });
    } catch (e) {
      throw new NetworkError(e.name === 'AbortError' ? 'timeout' : 'offline');
    }
    if (res.status === 429) throw new NetworkError('busy');
    if (!res.ok) throw new NetworkError('service');

    let j;
    try {
      j = await res.json(); // still under the timeout: a stalled body aborts too
    } catch {
      throw new NetworkError('service');
    }

    if (j.buildResult && j.buildResult.code !== 0) {
      return { compileErrors: lines(j.buildResult.stderr), stdout: '', stderr: [], exitCode: null, timedOut: false };
    }
    if (typeof j.code !== 'number') throw new NetworkError('service');
    const out = lines(j.stdout);
    return {
      compileErrors: null,
      stdout: out.length ? out.join('\n') + '\n' : '',
      stderr: lines(j.stderr),
      exitCode: j.code,
      timedOut: Boolean(j.timedOut),
    };
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', stop);
  }
}
