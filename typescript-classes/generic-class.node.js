// Post: 2026-07-17-class-typescript-private-abstract-implements — mục 6.2 (generic class Repository<T>)
// Node port (types stripped) to confirm console.log(object) quoting — post claims: { id: 'p1', name: 'Bàn phím', price: 500 }
// Run: node typescript-classes/generic-class.node.js
// Expected: { id: 'p1', name: 'Bàn phím', price: 500 }  rồi  Số sản phẩm: 2

class Repository {
  items = new Map();

  add(item) {
    this.items.set(item.id, item);
  }
  get(id) {
    return this.items.get(id);
  }
  all() {
    return [...this.items.values()];
  }
}

const products = new Repository();
products.add({ id: "p1", name: "Bàn phím", price: 500 });
products.add({ id: "p2", name: "Chuột", price: 200 });

console.log(products.get("p1"));
console.log("Số sản phẩm:", products.all().length);
