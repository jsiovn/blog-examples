// Post: 2026-06-05-react-fiber-thuat-toan-diffing-reconciliation — mục 5.2 (block G)
// Cây fiber = linked list qua 3 con trỏ child / sibling / return. Duyệt depth-first
// bằng VÒNG LẶP (không đệ quy) nên tạm dừng và tiếp tục từ con trỏ đã lưu được.
// Run:  node react-fiber/fiber-traversal.js
// Expected:
//   xử lý fiber: App
//   xử lý fiber: div
//   ⏸ tạm dừng — con trỏ lưu tại: h1
//   tiếp tục fiber: h1
//   tiếp tục fiber: button
//   ✓ duyệt xong toàn cây
function fiber(type) {
  return { type, child: null, sibling: null, return: null };
}

const app = fiber("App");
const div = fiber("div");
const h1 = fiber("h1");
const button = fiber("button");
app.child = div; div.return = app;
div.child = h1; h1.return = div;
h1.sibling = button; button.return = div;

// Fiber kế tiếp: xuống child trước, hết con thì sang sibling, hết sibling thì
// leo lên return tìm sibling của cha — traversal thành vòng lặp tường minh.
function next(node) {
  if (node.child) return node.child;
  let cur = node;
  while (cur) {
    if (cur.sibling) return cur.sibling;
    cur = cur.return;
  }
  return null;
}

let current = app;
let processed = 0;
const budget = 2; // "hết thời gian" sau 2 đơn vị công việc

while (current && processed < budget) {
  console.log("xử lý fiber:", current.type);
  current = next(current);
  processed++;
}
console.log("⏸ tạm dừng — con trỏ lưu tại:", current ? current.type : "(hết)");

// Resume từ đúng con trỏ đã lưu, không cần dựng lại call stack.
while (current) {
  console.log("tiếp tục fiber:", current.type);
  current = next(current);
}
console.log("✓ duyệt xong toàn cây");
