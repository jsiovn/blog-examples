// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 4.1 (timeout bằng race)
// Run: node promise-combinators/race-timeout.js
// Expected:
//   Timeout sau 200ms

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function timeout(ms) {
  return new Promise((_, reject) =>
    setTimeout(() => reject(new Error(`Timeout sau ${ms}ms`)), ms)
  );
}

async function main() {
  try {
    const data = await Promise.race([
      delay(500, "dữ liệu"),
      timeout(200),
    ]);
    console.log("Nhận được:", data);
  } catch (err) {
    console.log(err.message);
  }
}
main();
