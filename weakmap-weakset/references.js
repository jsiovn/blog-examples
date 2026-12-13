// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 2.1
// Gán null bỏ MỘT reference, không "xoá" object: khi còn một reference khác trỏ
// tới, object vẫn reachable và đọc được.
// Run:  node weakmap-weakset/references.js
// Expected:
//   a: null
//   b vẫn đọc được: dark
const config = { theme: "dark", lang: "vi" };

let a = config; // reference thứ nhất
let b = config; // reference thứ hai — cùng trỏ một object

a = null; // bỏ MỘT reference, object không bị xoá

// object vẫn sống vì b còn trỏ tới nó
console.log("a:", a);
console.log("b vẫn đọc được:", b.theme);
