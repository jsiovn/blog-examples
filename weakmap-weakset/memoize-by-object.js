// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 5.1
// Memoize theo object: cache kết quả tính đắt theo chính dataset object. Hai lần gọi
// cùng object → 1 compute + 1 cache hit; object khác → compute lại.
// Run:  node weakmap-weakset/memoize-by-object.js
// Expected:
//   gọi 2 lần cùng object, computeCount: 1
//   object khác, computeCount: 2
const cache = new WeakMap();
let computeCount = 0;

function expensiveStats(dataset) {
  if (cache.has(dataset)) {
    return cache.get(dataset);
  }
  computeCount++;
  const total = dataset.rows.reduce((s, n) => s + n, 0);
  const result = { total, avg: total / dataset.rows.length };
  cache.set(dataset, result);
  return result;
}

const ds = { rows: [10, 20, 30] };
expensiveStats(ds); // compute
expensiveStats(ds); // cache hit
console.log("gọi 2 lần cùng object, computeCount:", computeCount);

const other = { rows: [1, 2, 3] };
expensiveStats(other); // object khác → compute lại
console.log("object khác, computeCount:", computeCount);
