// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 3 (allSettled shape)
// Run: node promise-combinators/allsettled-map.js
// Expected:
//   [
//     { status: 'fulfilled', value: 'email gửi ok' },
//     { status: 'rejected', reason: 'SMS timeout' },
//     { status: 'fulfilled', value: 'push gửi ok' }
//   ]

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function failAfter(ms, reason) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(reason)), ms));
}

async function main() {
  const results = await Promise.allSettled([
    delay(100, "email gửi ok"),
    failAfter(150, "SMS timeout"),
    delay(200, "push gửi ok"),
  ]);

  console.log(
    results.map((r) =>
      r.status === "fulfilled"
        ? { status: r.status, value: r.value }
        : { status: r.status, reason: r.reason.message }
    )
  );
}
main();
