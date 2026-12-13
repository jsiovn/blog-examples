// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 5.2
// WeakMap gắn metadata cho DOM node mà không đụng vào chính node. Trong bài, block
// chạy trong sandbox iframe (đã có sẵn `document`); ở Node ta shim `document` bằng
// jsdom (devDependency). Hai dòng shim đầu file là KHÁC BIỆT duy nhất so với block trong bài.
// Run:  node weakmap-weakset/dom-metadata.js
// Expected:
//   trackingId: cta-hero
//   clicks: 1
const { JSDOM } = require("jsdom");
global.document = new JSDOM().window.document;

const nodeMeta = new WeakMap();

const button = document.createElement("button");
button.textContent = "Mua ngay";

// Gắn metadata cho DOM node qua WeakMap, không thêm property lên chính node
nodeMeta.set(button, { clicks: 0, trackingId: "cta-hero" });

nodeMeta.get(button).clicks++;
console.log("trackingId:", nodeMeta.get(button).trackingId);
console.log("clicks:", nodeMeta.get(button).clicks);
