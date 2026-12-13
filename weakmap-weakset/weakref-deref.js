// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 7 (text terminal-output)
// WeakRef.deref(): còn object khi mục tiêu còn sống; sau khi mọi strong reference biến
// mất, yield event loop rồi gc() → deref() trả về undefined.
// Keep-alive rule (spec): object vừa deref/tạo WeakRef sống tới hết job hiện tại, nên
// PHẢI await setTimeout(0) trước gc() thì mới "thấy" nó bị dọn.
// Run:  node --expose-gc weakmap-weakset/weakref-deref.js
// Expected:
//   Ngay sau khi tạo, deref(): còn object
//   Sau khi yield event loop + gc(), deref(): undefined
function makeRef() {
  // object chỉ sống bên trong hàm; ra khỏi hàm không còn strong reference nào
  const cache = { url: "/avatar.png", blob: new Array(1_000_000).fill(0) };
  return new WeakRef(cache);
}

async function main() {
  const ref = makeRef();
  console.log("Ngay sau khi tạo, deref():", ref.deref() ? "còn object" : "undefined");

  await new Promise((r) => setTimeout(r, 0));
  global.gc();
  global.gc();

  console.log("Sau khi yield event loop + gc(), deref():", ref.deref());
}

main();
