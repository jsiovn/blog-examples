// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 1 (nền tảng)
// Run: node promise-combinators/basics.js
// Expected:
//   fulfilled: 42
//   rejected: x
//   giống promise

const ok = Promise.resolve(42);
const bad = Promise.reject(new Error("x"));

ok.then((v) => console.log("fulfilled:", v));
bad.catch((e) => console.log("rejected:", e.message));

const thenable = { then: (resolve) => resolve("giống promise") };
Promise.resolve(thenable).then((v) => console.log(v));
