// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 4 (abstract class, template method)
// Run: bun typescript-classes/abstract-class.ts
// Expected: Thanh toán 50000đ qua Momo — tổng 50000đ

abstract class PaymentMethod {
  abstract pay(amount: number): string; // con phải tự viết

  // logic chung — mọi phương thức thanh toán đều in hoá đơn giống nhau
  receipt(amount: number): string {
    return `${this.pay(amount)} — tổng ${amount}đ`;
  }
}

class MomoPayment extends PaymentMethod {
  pay(amount: number) {
    return `Thanh toán ${amount}đ qua Momo`;
  }
}

console.log(new MomoPayment().receipt(50000));

export {};
