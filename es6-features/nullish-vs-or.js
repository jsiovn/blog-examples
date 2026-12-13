// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 7.2
// Bug chủ lực: taxRate = 0 là giá trị hợp lệ. || nuốt mọi falsy (0, '', false),
// ?? chỉ fallback khi null/undefined.
// Run:  node es6-features/nullish-vs-or.js
// Expected:
//   taxRate = 0: { withOr: 110, withNullish: 100 }
//   taxRate = undefined: { withOr: 110, withNullish: 110 }

function calcTotal(subtotal, taxRate) {
  const rateOld = taxRate || 0.1; // BUG: taxRate = 0 bị nuốt -> 0.1
  const rateNew = taxRate ?? 0.1; // đúng: 0 được giữ
  return {
    withOr: subtotal + subtotal * rateOld,
    withNullish: subtotal + subtotal * rateNew,
  };
}

// Đơn miễn thuế: taxRate = 0 hợp lệ
console.log("taxRate = 0:", calcTotal(100, 0)); // || cộng nhầm 10 tiền thuế

// Không truyền taxRate: cả hai fallback 0.1
console.log("taxRate = undefined:", calcTotal(100, undefined));
