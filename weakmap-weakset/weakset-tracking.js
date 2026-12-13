// Post: 2026-06-07-weakmap-weakset-memory-leak-javascript — mục 4
// WeakSet đánh dấu object "đã xử lý": lượt 2 nhận diện đúng object cũ và bỏ qua;
// add/has/delete và dedup theo identity của object.
// Run:  node weakmap-weakset/weakset-tracking.js
// Expected:
//   a: xử lý lần đầu
//   b: xử lý lần đầu
//   c: xử lý lần đầu
//   a: đã xử lý, bỏ qua
//   b: đã xử lý, bỏ qua
//   c: đã xử lý, bỏ qua
//   thêm lại object cũ, has: true
//   sau delete, has: false
const processed = new WeakSet();
const jobs = [{ id: "a" }, { id: "b" }, { id: "c" }];

function handle(job) {
  if (processed.has(job)) {
    console.log(`${job.id}: đã xử lý, bỏ qua`);
    return;
  }
  processed.add(job);
  console.log(`${job.id}: xử lý lần đầu`);
}

jobs.forEach(handle); // lượt 1
jobs.forEach(handle); // lượt 2 — cùng object → bỏ qua

// dedup: cùng một object chỉ nằm một lần trong WeakSet
const j = jobs[0];
processed.add(j);
console.log("thêm lại object cũ, has:", processed.has(j));
processed.delete(j);
console.log("sau delete, has:", processed.has(j));
