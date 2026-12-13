// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 8.1
// Object làm dictionary: key non-string bị ép thành "[object Object]" -> va nhau,
// không có .size. Map: key kiểu bất kỳ, có .size, duyệt theo insertion order.
// Run:  node es6-features/map-vs-object.js
// Expected:
//   object key collision: { '[object Object]': 'B' }
//   map.get(keyA): A
//   map.get(keyB): B
//   map.size: 2
//   insertion order: [ 'banana', 'apple', 'cherry' ]
//   banana = 1
//   apple = 2
//   cherry = 3

const keyA = { id: 1 };
const keyB = { id: 2 };

// object: hai object key khác nhau nhưng đều stringify thành "[object Object]"
const obj = {};
obj[keyA] = "A";
obj[keyB] = "B"; // ghi đè "A" vì cùng một string key
console.log("object key collision:", obj);

// Map: key giữ nguyên identity, không va nhau
const map = new Map();
map.set(keyA, "A");
map.set(keyB, "B");
console.log("map.get(keyA):", map.get(keyA)); // A
console.log("map.get(keyB):", map.get(keyB)); // B
console.log("map.size:", map.size); // 2 — object phải Object.keys(obj).length

// iteration = insertion order (spec-guaranteed), không tự sort
const order = new Map();
order.set("banana", 1);
order.set("apple", 2);
order.set("cherry", 3);
console.log("insertion order:", [...order.keys()]);

// for...of trên Map trả [key, value] (protocol: xem bài Iterables)
for (const [k, v] of order) {
  console.log(`${k} = ${v}`);
}
