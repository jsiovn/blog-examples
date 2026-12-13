// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 7 (song song vs tuần tự)
// Run: node promise-combinators/parallel-vs-sequential.js
// Expected (timing tương đối):
//   Tuần tự: ~300ms
//   Song song: ~100ms

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function main() {
  const t1 = performance.now();
  await delay(100, "a");
  await delay(100, "b");
  await delay(100, "c");
  console.log(`Tuần tự: ${Math.round(performance.now() - t1)}ms`);

  const t2 = performance.now();
  await Promise.all([delay(100, "x"), delay(100, "y"), delay(100, "z")]);
  console.log(`Song song: ${Math.round(performance.now() - t2)}ms`);
}
main();
