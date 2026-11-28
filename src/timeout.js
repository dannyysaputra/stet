// A time limit for one model call (slice 4.8). The laptop model can hang on some
// inputs and never answer (seen 2026-11-27); without a limit one stuck call holds
// the queue in src/ai.js and the whole review with it. Pure, so the gate can test it.

/** Resolves or rejects like `promise`, or rejects with a "TimedOut" error after `ms`. */
export function withTimeout(promise, ms, message) {
  let timer;
  const limit = new Promise((_, reject) => {
    timer = setTimeout(() => {
      const e = new Error(message);
      e.name = "TimedOut";
      reject(e);
    }, ms);
  });
  return Promise.race([promise, limit]).finally(() => clearTimeout(timer));
}
