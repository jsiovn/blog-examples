// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 5 (any: fulfilled đầu tiên)
// Run: node promise-combinators/any.js
// Expected:
//   Dùng: mirror-2 trả dữ liệu

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function failAfter(ms, reason) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(reason)), ms));
}

async function main() {
  const fastest = await Promise.any([
    failAfter(100, "mirror-1 sập"),
    delay(200, "mirror-2 trả dữ liệu"),
    delay(400, "mirror-3 trả dữ liệu"),
  ]);
  console.log("Dùng:", fastest);
}
main();
