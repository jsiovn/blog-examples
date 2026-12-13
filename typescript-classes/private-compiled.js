// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 1 (private chỉ sống ở compile time)
// Run: node typescript-classes/private-compiled.js
// Expected: 1000  rồi  {"balance":1000}
// Đây là JavaScript mà `class BankAccount { constructor(private balance: number) {} }` compile ra —
// từ khoá `private` đã biến mất, `balance` là property thường.

class BankAccount {
  constructor(balance) {
    this.balance = balance;
  }
}

const account = new BankAccount(1000);
console.log(account["balance"]); // 1000 — đọc được, không ai chặn
console.log(JSON.stringify(account)); // {"balance":1000} — lộ cả khi serialize
