// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 3.4
// ES2023: symbol làm key của WeakMap — nhưng chỉ NON-REGISTERED symbol.
// Symbol("id") và well-known symbol (Symbol.iterator) hợp lệ; Symbol.for() (registered)
// bị từ chối vì nó chia sẻ toàn cục và tái tạo được. Cần Node 20+.
// Run:  node weakmap-weakset/symbol-keys.js
// Expected:
//   non-registered symbol: dữ liệu theo symbol
//   Symbol.iterator: ok
//   TypeError: Invalid value used as weak map key
const wm = new WeakMap();

// Non-registered symbol: hợp lệ (ES2023)
const id = Symbol("id");
wm.set(id, "dữ liệu theo symbol");
console.log("non-registered symbol:", wm.get(id));

// Well-known symbol cũng là non-registered → hợp lệ
wm.set(Symbol.iterator, "ok");
console.log("Symbol.iterator:", wm.get(Symbol.iterator));

// Registered symbol từ Symbol.for(): bị từ chối
try {
  wm.set(Symbol.for("app"), "x");
} catch (err) {
  console.log(err.name + ": " + err.message);
}
