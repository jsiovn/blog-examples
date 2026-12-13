// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 3.2
// Key của WeakMap phải là object (hoặc non-registered symbol). Primitive như
// string → TypeError. Message dưới là wording của V8 (Chrome, Node); engine khác
// có thể khác chữ.
// Run:  node weakmap-weakset/primitive-key-throws.js
// Expected:
//   TypeError: Invalid value used as weak map key
//   object key OK: admin
const wm = new WeakMap();

try {
  wm.set("user-1", { role: "admin" }); // string KHÔNG phải object
} catch (err) {
  console.log(err.name + ": " + err.message);
}

// object thì hợp lệ
const key = { id: "user-1" };
wm.set(key, { role: "admin" });
console.log("object key OK:", wm.get(key).role);
