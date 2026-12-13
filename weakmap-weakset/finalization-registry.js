// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 7 (text terminal-output)
// FinalizationRegistry: callback dọn dẹp chạy ở một TURN SAU khi object bị GC thu hồi,
// nhận heldValue đã đăng ký. Callback không bao giờ chạy đồng bộ, và spec KHÔNG đảm bảo
// nó chạy — ta bơm vài turn + gc() để tăng khả năng. Nếu không có --expose-gc, đừng
// mong nó chạy đúng lúc.
// Run:  node --expose-gc weakmap-weakset/finalization-registry.js
// Expected:
//   Đã register conn-42, chờ GC dọn...
//   Cleanup callback chạy, dọn: conn-42
const registry = new FinalizationRegistry((heldValue) => {
  console.log("Cleanup callback chạy, dọn:", heldValue);
  process.exit(0);
});

function register() {
  // conn chỉ sống trong hàm này → sau khi return không còn strong reference
  const conn = { id: "conn-42", buffer: new Array(1_000_000).fill(0) };
  registry.register(conn, "conn-42");
}

register();
console.log("Đã register conn-42, chờ GC dọn...");

let turns = 0;
(function pump() {
  global.gc();
  if (turns++ < 50) {
    setTimeout(pump, 0); // mỗi turn là một job mới → cho GC cơ hội chạy callback
  } else {
    console.log("GC không chạy callback sau 50 turn");
    process.exit(1);
  }
})();
