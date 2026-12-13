// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 7.1
// Optional chaining ?. thay chuỗi && dài; biến thể ?.[] (dynamic key) và ?.()
// (optional method) — thiếu path trả undefined thay vì crash.
// Run:  node es6-features/optional-chaining.js
// Expected:
//   Alice -> Hà Nội
//   Bob -> N/A
//   dynamic có: Hà Nội
//   dynamic thiếu: undefined
//   greet có: hi
//   greet thiếu: undefined

const users = [
  { name: "Alice", address: { city: "Hà Nội" }, greet: () => "hi" },
  { name: "Bob" }, // không có address, không có greet
];

for (const user of users) {
  // thay user && user.address && user.address.city
  console.log(user.name, "->", user.address?.city ?? "N/A");
}

// ?.[] cho key động
const key = "city";
console.log("dynamic có:", users[0].address?.[key]); // Hà Nội
console.log("dynamic thiếu:", users[1].address?.[key]); // undefined

// ?.() cho method có thể không tồn tại
console.log("greet có:", users[0].greet?.()); // hi
console.log("greet thiếu:", users[1].greet?.()); // undefined
