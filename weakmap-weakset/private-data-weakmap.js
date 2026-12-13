// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 5.3
// Pattern WeakMap-per-class giữ private state trước khi có #field: balance vô hình
// với Object.keys và JSON.stringify vì nó không nằm trên instance.
// Ghi chú: #field là câu trả lời hiện đại (xem bài TS classes); đây là pattern cũ.
// Run:  node weakmap-weakset/private-data-weakmap.js
// Expected:
//   balance qua API: 150
//   Object.keys: []
//   JSON: {}
const privates = new WeakMap();

class BankAccount {
  constructor(balance) {
    privates.set(this, { balance });
  }
  deposit(amount) {
    privates.get(this).balance += amount;
  }
  getBalance() {
    return privates.get(this).balance;
  }
}

const acc = new BankAccount(100);
acc.deposit(50);

console.log("balance qua API:", acc.getBalance());
console.log("Object.keys:", Object.keys(acc));
console.log("JSON:", JSON.stringify(acc));
