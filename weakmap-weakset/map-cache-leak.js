// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 1 (block A)
// Map cache giữ strong reference tới key object: null mọi ref bên ngoài xong,
// Map VẪN tham chiếu cả 3 → size=3, key vẫn đọc được. Chứng minh Map giữ key,
// KHÔNG claim quan sát GC (bằng chứng GC dọn/không dọn nằm ở file --expose-gc).
// Run:  node weakmap-weakset/map-cache-leak.js
// Expected:
//   cache.size: 3
//   các key vẫn đọc được: [ 'Alice', 'Bob', 'Carol' ]
const cache = new Map();

function makeUser(id, name) {
  return { id, name };
}

let alice = makeUser(1, "Alice");
let bob = makeUser(2, "Bob");
let carol = makeUser(3, "Carol");

cache.set(alice, "session-1");
cache.set(bob, "session-2");
cache.set(carol, "session-3");

// User logout: bỏ mọi reference bên ngoài
alice = null;
bob = null;
carol = null;

// Map vẫn tham chiếu cả 3 object → chúng không thể bị GC dọn
console.log("cache.size:", cache.size);
console.log("các key vẫn đọc được:", [...cache.keys()].map((u) => u.name));
