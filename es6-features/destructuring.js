// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 4.1 + 4.2
// Object/array/nested destructuring + rename + default; rồi destructured
// function parameters với default cho nested.
// Run:  node es6-features/destructuring.js
// Expected:
//   Alice 30 user
//   renamed: Alice
//   first/second/rest: 90 85 [ 70, 60 ]
//   city: Hà Nội
//   Alice - Hà Nội
//   Bob - N/A

const user = {
  name: "Alice",
  age: 30,
  address: { city: "Hà Nội", zip: "10000" },
};

// 4.1: object destructuring + default cho field thiếu
const { name, age, role = "user" } = user;
console.log(name, age, role); // Alice 30 user

// rename khi bóc
const { name: userName } = user;
console.log("renamed:", userName); // Alice

// array destructuring + rest (teaser cho mục 5)
const scores = [90, 85, 70, 60];
const [first, second, ...rest] = scores;
console.log("first/second/rest:", first, second, rest); // 90 85 [ 70, 60 ]

// nested
const {
  address: { city },
} = user;
console.log("city:", city); // Hà Nội

// 4.2: destructured params + default cho nested (options của formatOrderSummary)
function formatUser({ name, address: { city } = {} } = {}) {
  return `${name} - ${city ?? "N/A"}`;
}
console.log(formatUser(user)); // Alice - Hà Nội
console.log(formatUser({ name: "Bob" })); // Bob - N/A (address thiếu -> default {})
