// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 4.2 (AbortSignal.timeout)
// Run: node promise-combinators/abort-timeout.js
// Expected:
//   Hủy vì: TimeoutError

function slowTask(signal) {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => resolve("dữ liệu"), 500);
    signal.addEventListener("abort", () => {
      clearTimeout(id);
      reject(signal.reason);
    });
  });
}

async function main() {
  const signal = AbortSignal.timeout(200);
  try {
    const data = await slowTask(signal);
    console.log("Nhận được:", data);
  } catch (err) {
    console.log("Hủy vì:", err.name);
  }
}
main();
