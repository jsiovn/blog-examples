// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 5.3
// Spread copy chỉ sao chép tầng ngoài (shallow): nested object vẫn chung
// reference, mutate bản copy làm bản gốc đổi theo.
// Run:  node es6-features/shallow-copy.js
// Expected:
//   copy.name: Bob
//   original.name: Alice
//   copy.address.city: Đà Nẵng
//   original.address.city: Đà Nẵng
//   cùng reference? true

const original = {
  name: "Alice",
  address: { city: "Hà Nội" }, // nested object
};

const copy = { ...original }; // shallow copy
copy.name = "Bob"; // đổi primitive tầng ngoài: original an toàn
copy.address.city = "Đà Nẵng"; // đổi nested: original đổi theo!

console.log("copy.name:", copy.name); // Bob
console.log("original.name:", original.name); // Alice
console.log("copy.address.city:", copy.address.city); // Đà Nẵng
console.log("original.address.city:", original.address.city); // Đà Nẵng (leak!)
console.log("cùng reference?", copy.address === original.address); // true
