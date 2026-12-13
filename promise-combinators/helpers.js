// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 1 (helper)
// Run: node promise-combinators/helpers.js
// Expected:
//   Hai helper đã sẵn sàng cho các ví dụ bên dưới

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function failAfter(ms, reason) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(reason)), ms));
}

console.log("Hai helper đã sẵn sàng cho các ví dụ bên dưới");
