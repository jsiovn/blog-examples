// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 5.1 (AggregateError)
// Run: node promise-combinators/any-aggregate-error.js
// Expected:
//   Là AggregateError: true
//   message: All promises were rejected
//   - endpoint A chết
//   - endpoint B chết
//   - endpoint C chết

function failAfter(ms, reason) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(reason)), ms));
}

async function main() {
  try {
    await Promise.any([
      failAfter(100, "endpoint A chết"),
      failAfter(150, "endpoint B chết"),
      failAfter(200, "endpoint C chết"),
    ]);
  } catch (err) {
    console.log("Là AggregateError:", err instanceof AggregateError);
    console.log("message:", err.message);
    for (const e of err.errors) {
      console.log("-", e.message);
    }
  }
}
main();
