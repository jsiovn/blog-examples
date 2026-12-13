// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 2 (#field: đóng gói thật ở runtime)
// Run: node typescript-classes/private-field.js
// Expected: 1000  rồi  []  rồi  {}

class BankAccount {
  #balance;
  constructor(balance) {
    this.#balance = balance;
  }
  getBalance() {
    return this.#balance; // chỉ code bên trong class đọc được
  }
}

const account = new BankAccount(1000);
console.log(account.getBalance()); // 1000 — qua method thì được
console.log(Object.keys(account)); // [] — field ẩn hoàn toàn
console.log(JSON.stringify(account)); // {} — không lộ ra khi serialize
