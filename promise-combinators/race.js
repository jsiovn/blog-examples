// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 4 (race settle đầu tiên)
// Run: node promise-combinators/race.js
// Expected:
//   Race reject: lỗi tới sớm

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function failAfter(ms, reason) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(reason)), ms));
}

async function main() {
  try {
    const winner = await Promise.race([
      delay(300, "chậm nhưng ok"),
      failAfter(100, "lỗi tới sớm"),
    ]);
    console.log("Winner:", winner);
  } catch (err) {
    console.log("Race reject:", err.message);
  }
}
main();
