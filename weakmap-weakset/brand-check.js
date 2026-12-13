// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 4.1
// Brand check: dùng WeakSet module-level để biết object có THẬT do constructor của
// mình tạo ra không — literal cùng shape vẫn bị nhận diện là giả.
// Run:  node weakmap-weakset/brand-check.js
// Expected:
//   instance thật: true
//   object giả dạng: false
const realInstances = new WeakSet();

class Account {
  constructor(owner) {
    this.owner = owner;
    realInstances.add(this);
  }
}

function isRealAccount(obj) {
  return realInstances.has(obj);
}

const real = new Account("Alice");
const fake = { owner: "Alice" }; // cùng shape nhưng không do constructor tạo

console.log("instance thật:", isRealAccount(real));
console.log("object giả dạng:", isRealAccount(fake));
