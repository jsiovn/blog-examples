// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 9.1 (fire-and-forget + .catch)
// Run: node promise-combinators/unhandled-rejection.js
// Expected:
//   Đã xử lý lỗi nền: gửi log thất bại
//   Main chạy xong bình thường, không bị crash

function failAfter(ms, reason) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(reason)), ms));
}

async function main() {
  failAfter(100, "gửi log thất bại").catch((err) => {
    console.log("Đã xử lý lỗi nền:", err.message);
  });

  await new Promise((r) => setTimeout(r, 200));
  console.log("Main chạy xong bình thường, không bị crash");
}
main();
