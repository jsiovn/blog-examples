// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 7.1 (giới hạn concurrency)
// Run: node promise-combinators/plimit.js
// Expected:
//   Kết quả: [ 1, 2, 3, 4, 5, 6 ]
//   Peak song song: 2

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function pLimit(limit) {
  let active = 0;
  const queue = [];
  const next = () => {
    if (active >= limit || queue.length === 0) return;
    active++;
    const { fn, resolve, reject } = queue.shift();
    fn().then(resolve, reject).finally(() => {
      active--;
      next();
    });
  };
  return (fn) =>
    new Promise((resolve, reject) => {
      queue.push({ fn, resolve, reject });
      next();
    });
}

async function main() {
  const limit = pLimit(2);
  let running = 0;
  let peak = 0;
  const task = (id) => async () => {
    running++;
    peak = Math.max(peak, running);
    await delay(100, id);
    running--;
    return id;
  };

  const ids = [1, 2, 3, 4, 5, 6];
  const results = await Promise.all(ids.map((id) => limit(task(id))));
  console.log("Kết quả:", results);
  console.log("Peak song song:", peak);
}
main();
