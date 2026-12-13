// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 2 (truy cập #field từ ngoài là SyntaxError)
// Run: node typescript-classes/private-field-syntaxerror.js
// Expected: FAILS TO PARSE — SyntaxError: Private field '#balance' must be declared in an enclosing class
// Đây là lỗi cú pháp (parse-time), KHÔNG phải lỗi runtime try/catch được.

class BankAccount {
  #balance;
  constructor(balance) {
    this.#balance = balance;
  }
}

const account = new BankAccount(1000);
account.#balance;
