// Post: 2026-06-05-react-fiber-thuat-toan-diffing-reconciliation — mục 2 (block B)
// Mô phỏng heuristic của thuật toán diffing: so sánh hai element TẠI CÙNG VỊ TRÍ.
// type khác → đập đi xây lại (state mất); type giống → update props tại chỗ (state giữ).
// Run:  node react-fiber/diff-decisions.js
// Expected:
//   type giống div: UPDATE props tại chỗ (state giữ)
//   type đổi div→section: UNMOUNT cây cũ + MOUNT cây mới (state mất)
function diff(oldEl, newEl) {
  if (oldEl.type !== newEl.type) {
    return `type đổi ${oldEl.type}→${newEl.type}: UNMOUNT cây cũ + MOUNT cây mới (state mất)`;
  }
  return `type giống ${newEl.type}: UPDATE props tại chỗ (state giữ)`;
}

const before = { type: "div", props: { children: "Counter" } };
const afterSameType = { type: "div", props: { children: "Counter đổi màu" } };
const afterNewType = { type: "section", props: { children: "Counter" } };

console.log(diff(before, afterSameType));
console.log(diff(before, afterNewType));
