// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 8.2
// Set: dedup bằng [...new Set(arr)] thay vòng lặp + indexOf; .has() cho membership
// gọn hơn array.includes lặp lại.
// Run:  node es6-features/set-dedup.js
// Expected:
//   dedup thủ công: [ 'js', 'ts', 'css' ]
//   dedup bằng Set: [ 'js', 'ts', 'css' ]
//   has admin: true
//   has guest: false

const tags = ["js", "ts", "js", "css", "ts", "js"];

// ES5: dedup thủ công bằng indexOf
const uniqueOld = [];
for (var i = 0; i < tags.length; i++) {
  if (uniqueOld.indexOf(tags[i]) === -1) uniqueOld.push(tags[i]);
}
console.log("dedup thủ công:", uniqueOld);

// ES6: Set bỏ trùng, spread về lại array
const unique = [...new Set(tags)];
console.log("dedup bằng Set:", unique);

// membership: .has() thay array.includes() gọi lặp lại
const allowed = new Set(["admin", "editor"]);
console.log("has admin:", allowed.has("admin")); // true
console.log("has guest:", allowed.has("guest")); // false
