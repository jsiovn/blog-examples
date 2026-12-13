// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 2.2
// var được hoist và khởi tạo undefined; let nằm trong Temporal Dead Zone
// tới đúng dòng khai báo -> đọc trước là ReferenceError (caught, log).
// Run:  node es6-features/tdz.js
// Expected:
//   var trước khai báo: undefined
//   let trong TDZ: ReferenceError: Cannot access 'price' before initialization

console.log("var trước khai báo:", hoisted); // undefined — var được hoist
var hoisted = 1;

try {
  console.log(price); // TDZ: price chưa khởi tạo
  let price = 100;
} catch (err) {
  // message V8; Firefox/Safari wording khác
  console.log("let trong TDZ:", err.name + ": " + err.message);
}
