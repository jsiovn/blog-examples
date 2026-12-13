// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 8.1 (kiểu cũ let resolve)
// Run: node promise-combinators/with-resolvers-old.js
// Expected:
//   resolve đã lọt ra ngoài: function

let resolveOld;
const oldPromise = new Promise((resolve) => {
  resolveOld = resolve;
});
console.log("resolve đã lọt ra ngoài:", typeof resolveOld);
