// Backs 2026-12-05-chien-luoc-testing-pyramid-trophy-test-gi-truoc — mục 6.1, a mock
// frozen on the OLD contract of formatPrice keeps the "test" green while production
// renders [object Object]. Plain Node.
//
//   node testing-strategy/mock-contract-drift.js
//
// Expected output (Node 22, full ICU):
//   [test với mock] Áo thun: 250.000 ₫
//   [production]    Áo thun: [object Object]
// The number in the first line comes from toLocaleString("vi-VN") and depends on
// the runtime's ICU data; the [object Object] in the second line does not.

// Module thật: tuần trước trả về string, tuần này đổi sang object để kèm amount
function formatPrice(vnd) {
  return { text: `${vnd.toLocaleString("vi-VN")} ₫`, amount: vnd };
}

// Code đang cần test
function renderCartLine(name, price, format) {
  return `${name}: ${format(price)}`;
}

// Test mock formatPrice theo contract CŨ — nó không hề biết contract đã đổi
const formatPriceMock = (vnd) => `${vnd.toLocaleString("vi-VN")} ₫`;
console.log("[test với mock]", renderCartLine("Áo thun", 250000, formatPriceMock));

// Production gọi hàm thật
console.log("[production]   ", renderCartLine("Áo thun", 250000, formatPrice));
