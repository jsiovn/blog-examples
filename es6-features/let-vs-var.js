// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 2.1 + 2.3
// var rò rỉ scope + redeclare im lặng; let không leak (ReferenceError, caught);
// const mutate object OK nhưng reassign ném TypeError (caught).
// Run:  node es6-features/let-vs-var.js
// Expected:
//   var i sau loop: 3
//   redeclare var: 2
//   let j sau loop: ReferenceError
//   mutate const object: { retries: 5 }
//   reassign const: TypeError: Assignment to constant variable.

// --- 2.1: var leak + redeclare im lặng ---
for (var i = 0; i < 3; i++) {
  // ...
}
console.log("var i sau loop:", i); // 3 — i lộ ra ngoài for

var count = 1;
var count = 2; // redeclare cùng tên: không lỗi
console.log("redeclare var:", count); // 2

// let block-scoped: đọc sau loop -> ReferenceError
for (let j = 0; j < 3; j++) {
  // ...
}
try {
  console.log(j);
} catch (err) {
  console.log("let j sau loop:", err.name); // ReferenceError
}

// --- 2.3: const không phải immutable ---
const config = { retries: 3 };
config.retries = 5; // mutate thuộc tính: OK
console.log("mutate const object:", config); // { retries: 5 }

try {
  const PI = 3.14;
  PI = 3.14159; // reassign binding -> TypeError (message tùy engine)
} catch (err) {
  console.log("reassign const:", err.name + ": " + err.message);
}
