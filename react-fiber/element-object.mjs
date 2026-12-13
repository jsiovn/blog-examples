// Post: 2026-06-05-react-fiber-thuat-toan-diffing-reconciliation — mục 1.1 (block A)
// Element là plain object mô tả UI; createElement (thứ JSX compile ra) trả về nó.
// Chỉ in type / key / props — ba field ổn định giữa React 18 (sandbox) và 19 (đây).
// Run:  node react-fiber/element-object.mjs
// Expected:
//   type: button
//   key: null
//   props: { className: 'cta', children: 'Mua ngay' }
//   key của item có key: todo-1
import React from "react";

const button = React.createElement("button", { className: "cta" }, "Mua ngay");
const listItem = React.createElement("li", { key: "todo-1" }, "Học Fiber");

console.log("type:", button.type);
console.log("key:", button.key);
console.log("props:", button.props);
console.log("key của item có key:", listItem.key);
