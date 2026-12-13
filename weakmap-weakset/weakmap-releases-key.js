// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 3 (text terminal-output)
// Cùng thí nghiệm của mục 1 nhưng dùng WeakMap: sau khi bỏ strong reference + gc(),
// WeakRef probe 0/3 còn sống và heapUsed trở lại mức nền — WeakMap giữ key WEAK nên
// GC dọn được. Số MB là machine/V8-specific (đo trên máy mình, Node v22).
// Run:  node --expose-gc weakmap-weakset/weakmap-releases-key.js
// Expected:
//   WeakMap: heapUsed 3MB -> 3MB, 0/3 object còn sống
const mb = (bytes) => Math.round(bytes / 1024 / 1024);

function fill(collection) {
  const probes = [];
  for (let i = 0; i < 3; i++) {
    const user = { id: i, blob: new Array(1_000_000).fill(i) };
    collection.set(user, `session-${i}`);
    probes.push(new WeakRef(user));
  }
  return probes;
}

async function main() {
  global.gc();
  const before = mb(process.memoryUsage().heapUsed);

  const cache = new WeakMap();
  const probes = fill(cache);

  await new Promise((r) => setTimeout(r, 0));
  global.gc();
  global.gc();

  const after = mb(process.memoryUsage().heapUsed);
  const alive = probes.filter((p) => p.deref() !== undefined).length;
  console.log(`WeakMap: heapUsed ${before}MB -> ${after}MB, ${alive}/3 object còn sống`);
}

main();
