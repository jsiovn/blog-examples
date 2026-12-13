// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 2 (Promise.all giữ thứ tự input)
// Run: node promise-combinators/all-order.js
// Expected:
//   [ 'user', 'posts', 'comments' ]

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function main() {
  const results = await Promise.all([
    delay(300, "user"),
    delay(100, "posts"),
    delay(200, "comments"),
  ]);
  console.log(results); // ["user", "posts", "comments"]
}
main();
