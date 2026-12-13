// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 3 (tách bằng filter)
// Run: node promise-combinators/allsettled-filter.js
// Expected:
//   Thành công: [ 'email gửi ok', 'push gửi ok' ]
//   Thất bại: [ 'SMS timeout' ]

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

  const sent = results
    .filter((r) => r.status === "fulfilled")
    .map((r) => r.value);
  const failed = results
    .filter((r) => r.status === "rejected")
    .map((r) => r.reason.message);

  console.log("Thành công:", sent);
  console.log("Thất bại:", failed);
}
main();
