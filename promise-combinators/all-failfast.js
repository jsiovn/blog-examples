// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 2.1 (fail-fast không hủy)
// Run: node promise-combinators/all-failfast.js
// Expected (thứ tự theo mốc thời gian):
//   ✓ A xong           (100ms)
//   ✗ B lỗi            (200ms)
//   Promise.all reject: B sập
//   ✓ C xong           (500ms)
//   C vẫn chạy tới cùng dù all đã bỏ cuộc từ mốc 200ms   (600ms)

function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function failAfter(ms, reason) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(reason)), ms));
}

async function main() {
  const track = (name, p) =>
    p.then(
      (v) => { console.log(`✓ ${name} xong`); return v; },
      (e) => { console.log(`✗ ${name} lỗi`); throw e; }
    );

  try {
    await Promise.all([
      track("A", delay(100, "A")),
      track("B", failAfter(200, "B sập")),
      track("C", delay(500, "C")),
    ]);
  } catch (err) {
    console.log("Promise.all reject:", err.message);
  }

  await delay(600);
  console.log("C vẫn chạy tới cùng dù all đã bỏ cuộc từ mốc 200ms");
}
main();
