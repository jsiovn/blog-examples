// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 3.1
// WeakMap CRUD: set / get / has / delete trên object key.
// Run:  node weakmap-weakset/basics.js
// Expected:
//   has: true
//   get: { role: 'admin', lastSeen: 1717761000000 }
//   sau delete, has: false
//   get sau delete: undefined
const metadata = new WeakMap();
const user = { name: "Alice" };

metadata.set(user, { role: "admin", lastSeen: 1717761000000 });

console.log("has:", metadata.has(user));
console.log("get:", metadata.get(user));

metadata.delete(user);

console.log("sau delete, has:", metadata.has(user));
console.log("get sau delete:", metadata.get(user));
