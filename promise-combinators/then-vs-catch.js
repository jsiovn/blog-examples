// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 9.2 (.then(f1,f2) vs .then().catch())
// Run: node promise-combinators/then-vs-catch.js
// Expected:
//   Chỉ .catch thấy: lỗi trong onFulfilled
//   B bắt được: lỗi trong onFulfilled
// (Dòng "A bắt được" KHÔNG in ra)

async function main() {
  await Promise.resolve("ok")
    .then(
      () => { throw new Error("lỗi trong onFulfilled"); },
      (err) => console.log("A bắt được:", err.message)
    )
    .catch((err) => console.log("Chỉ .catch thấy:", err.message));

  await Promise.resolve("ok")
    .then(() => { throw new Error("lỗi trong onFulfilled"); })
    .catch((err) => console.log("B bắt được:", err.message));
}
main();
