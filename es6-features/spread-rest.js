// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 5.1 + 5.2
// Rest parameters thay arguments (array thật, .reduce chạy);
// spread thay concat / Math.max.apply / Object.assign.
// Run:  node es6-features/spread-rest.js
// Expected:
//   sumOld: 6
//   sumNew: 6
//   concat: [ 1, 2, 3, 4 ]
//   Math.max: 9
//   merge: { currency: 'USD', taxRate: 0.2 }

// 5.1: arguments (array-like) -> rest (...nums là array thật)
function sumOld() {
  var total = 0;
  for (var i = 0; i < arguments.length; i++) total += arguments[i];
  return total;
}
function sumNew(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log("sumOld:", sumOld(1, 2, 3)); // 6
console.log("sumNew:", sumNew(1, 2, 3)); // 6

// 5.2: spread cho array (ES2015)
const a = [1, 2];
const b = [3, 4];
console.log("concat:", [...a, ...b]); // [ 1, 2, 3, 4 ]

const nums = [5, 1, 9, 3];
console.log("Math.max:", Math.max(...nums)); // 9 — thay Math.max.apply(null, nums)

// spread cho object (ES2018) — thay Object.assign({}, defaults, options)
const defaults = { currency: "USD", taxRate: 0.1 };
const options = { taxRate: 0.2 };
console.log("merge:", { ...defaults, ...options }); // { currency: 'USD', taxRate: 0.2 }
