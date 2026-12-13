// Post: 2026-06-05-react-fiber-thuat-toan-diffing-reconciliation — mục 6 (block H)
// Work loop hợp tác: xử lý một fiber mỗi đơn vị, giữa các đơn vị hỏi shouldYield().
// Budget đếm bằng UNIT (không phải ms) để output tất định — không Date.now(), không random.
// Run:  node react-fiber/work-loop.js
// Expected:
//   xử lý fiber App (unit 1/7)
//   xử lý fiber section (unit 2/7)
//   xử lý fiber h1 (unit 3/7)
//   xử lý fiber ul (unit 4/7)
//   ⏸ yield — nhường main thread cho update gấp hơn
//   ... xử lý update gấp, xong ...
//   tiếp tục từ fiber đã lưu: li
//   xử lý fiber li (unit 5/7)
//   xử lý fiber button (unit 6/7)
//   xử lý fiber span (unit 7/7)
//   ✓ commit: ghi toàn bộ cây xuống DOM một lần
const work = ["App", "section", "h1", "ul", "li", "button", "span"];
const total = work.length;
let cursor = 0;

// Update gấp hơn "đến" ngay sau đơn vị thứ 4 — mô phỏng tất định, đếm bằng unit.
const urgentArrivesAt = 4;
function shouldYield(unitsDone) {
  return unitsDone === urgentArrivesAt;
}

function workLoop() {
  while (cursor < total) {
    console.log(`xử lý fiber ${work[cursor]} (unit ${cursor + 1}/${total})`);
    cursor++;
    if (shouldYield(cursor) && cursor < total) {
      console.log("⏸ yield — nhường main thread cho update gấp hơn");
      return false; // chưa xong: cursor được giữ nguyên để resume
    }
  }
  return true;
}

workLoop(); // slice 1: chạy tới khi yield
console.log("... xử lý update gấp, xong ...");
console.log("tiếp tục từ fiber đã lưu:", work[cursor]);
const done = workLoop(); // slice 2: resume từ cursor đã lưu
console.log(done ? "✓ commit: ghi toàn bộ cây xuống DOM một lần" : "chưa xong");
