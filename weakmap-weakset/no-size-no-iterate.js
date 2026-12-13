// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 3.3
// WeakMap không có .size, không có Symbol.iterator, không spread được — vì lộ ra
// số phần tử/thứ tự sẽ khiến GC timing quan sát được (chương trình nondeterministic).
// Run:  node weakmap-weakset/no-size-no-iterate.js
// Expected:
//   wm.size: undefined
//   có Symbol.iterator? undefined
//   spread: TypeError: wm is not iterable
const wm = new WeakMap();
wm.set({ id: 1 }, "a");

console.log("wm.size:", wm.size);
console.log("có Symbol.iterator?", typeof wm[Symbol.iterator]);

try {
  [...wm]; // WeakMap không iterate được
} catch (err) {
  console.log("spread:", err.name + ": " + err.message);
}
