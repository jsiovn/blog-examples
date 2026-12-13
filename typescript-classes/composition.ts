// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 7 (composition over inheritance)
// Run: bun typescript-classes/composition.ts
// Expected: [notify] Đơn A123 đã được đặt

class ConsoleNotifier {
  send(msg: string): void {
    console.log(`[notify] ${msg}`);
  }
}

class OrderService {
  // nhận notifier từ ngoài, không kế thừa nó
  constructor(private readonly notifier: ConsoleNotifier) {}

  checkout(orderId: string): void {
    this.notifier.send(`Đơn ${orderId} đã được đặt`);
  }
}

new OrderService(new ConsoleNotifier()).checkout("A123");

export {};
