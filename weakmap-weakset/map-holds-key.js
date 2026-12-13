// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 1 (text terminal-output)
// Bằng chứng Map giữ key sống: cấp phát 3 object lớn làm KEY của Map, bỏ mọi strong
// reference bên ngoài, yield event loop rồi global.gc() — WeakRef probe vẫn 3/3 sống
// và heapUsed vẫn cao. Map tham chiếu mạnh tới key nên GC không dọn được.
// Số MB là machine/V8-specific (đo trên máy mình, Node v22).
// Run:  node --expose-gc weakmap-weakset/map-holds-key.js
// Expected:
//   Map: heapUsed 3MB -> 26MB, 3/3 object còn sống
const mb = (bytes) => Math.round(bytes / 1024 / 1024);

// Cấp phát trong hàm riêng để KHÔNG biến nào bên ngoài giữ object lại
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

  const cache = new Map();
  const probes = fill(cache);

  // Keep-alive rule: object vừa tạo sống tới hết job hiện tại → phải yield trước gc()
  await new Promise((r) => setTimeout(r, 0));
  global.gc();
  global.gc();

  const after = mb(process.memoryUsage().heapUsed);
  const alive = probes.filter((p) => p.deref() !== undefined).length;
  console.log(`Map: heapUsed ${before}MB -> ${after}MB, ${alive}/3 object còn sống`);
}

main();
