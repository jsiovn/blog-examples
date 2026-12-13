// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 3.1
// Nối chuỗi bằng + (ES5) vs template literal: interpolation + multiline,
// cho ra chuỗi giống hệt.
// Run:  node es6-features/template-literals.js
// Expected:
//   giống nhau? true
//   Đơn của Alice (Hà Nội)
//   Tạm tính: 250000 VND

const name = "Alice";
const city = "Hà Nội";
const subtotal = 250000;
const currency = "VND";

// ES5: nối chuỗi bằng + và \n
const oldStr =
  "Đơn của " + name + " (" + city + ")\n" +
  "Tạm tính: " + subtotal + " " + currency;

// ES6: template literal — ${} interpolation, xuống dòng thật không cần \n
const newStr = `Đơn của ${name} (${city})
Tạm tính: ${subtotal} ${currency}`;

console.log("giống nhau?", oldStr === newStr); // true
console.log(newStr);
