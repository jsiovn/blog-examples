// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 6.2 (generic class Repository<T>)
// Run: bun typescript-classes/generic-class.ts
// Expected: { id: 'p1', name: 'Bàn phím', price: 500 }   rồi   Số sản phẩm: 2

class Repository<T extends { id: string }> {
  private items = new Map<string, T>();

  add(item: T): void {
    this.items.set(item.id, item);
  }
  get(id: string): T | undefined {
    return this.items.get(id);
  }
  all(): T[] {
    return [...this.items.values()];
  }
}

type Product = { id: string; name: string; price: number };

const products = new Repository<Product>();
products.add({ id: "p1", name: "Bàn phím", price: 500 });
products.add({ id: "p2", name: "Chuột", price: 200 });

console.log(products.get("p1"));
console.log("Số sản phẩm:", products.all().length);

export {};
