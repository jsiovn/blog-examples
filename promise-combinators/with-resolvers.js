// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 8.1 (Promise.withResolvers)
// Run: node promise-combinators/with-resolvers.js
// Expected:
//   socket connected

function createDeferred() {
  const { promise, resolve, reject } = Promise.withResolvers();
  return { promise, open: resolve, fail: reject };
}

async function main() {
  const gate = createDeferred();
  setTimeout(() => gate.open("socket connected"), 100);

  const result = await gate.promise;
  console.log(result);
}
main();
