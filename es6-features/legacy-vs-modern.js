// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 1 + 9
// Xương sống toàn bài: formatOrderSummary bản ES5 legacy vs ES6+ modern
// cho ra output y hệt (bằng chứng refactor tương đương).
// Run:  node es6-features/legacy-vs-modern.js
// Expected:
//   Đơn hàng của Alice (Hà Nội)
//   - Cà phê x2
//   - Bánh mì x1
//   Tạm tính: 115000 USD
//   Thuế: 11500 USD
//   Tổng: 126500 USD
//   ---
//   legacy === modern? true

// ES5 legacy — var, string concat, chuỗi && null-check, options = options || {}
function formatOrderSummaryOld(user, items, options) {
  options = options || {};
  var taxRate = options.taxRate || 0.1; // BUG: taxRate = 0 hợp lệ bị nuốt (giải ở mục 7.2)
  var currency = options.currency || "USD";
  var name = user && user.name ? user.name : "Khách";
  var city = user && user.address && user.address.city ? user.address.city : "N/A";
  var subtotal = 0;
  var lines = "";
  for (var i = 0; i < items.length; i++) {
    subtotal += items[i].price * items[i].qty;
    lines += "- " + items[i].name + " x" + items[i].qty + "\n";
  }
  var tax = subtotal * taxRate;
  var total = subtotal + tax;
  return (
    "Đơn hàng của " + name + " (" + city + ")\n" +
    lines +
    "Tạm tính: " + subtotal + " " + currency + "\n" +
    "Thuế: " + tax + " " + currency + "\n" +
    "Tổng: " + total + " " + currency
  );
}

// ES6+ modern — destructured params + defaults, ?., ??, template literal, reduce/map
function formatOrderSummaryNew(
  user,
  items,
  { taxRate = 0.1, currency = "USD" } = {}
) {
  const name = user?.name ?? "Khách";
  const city = user?.address?.city ?? "N/A";
  const subtotal = items.reduce((sum, { price, qty }) => sum + price * qty, 0);
  const lines = items.map(({ name, qty }) => `- ${name} x${qty}`).join("\n");
  const tax = subtotal * taxRate;
  const total = subtotal + tax;
  return `Đơn hàng của ${name} (${city})
${lines}
Tạm tính: ${subtotal} ${currency}
Thuế: ${tax} ${currency}
Tổng: ${total} ${currency}`;
}

const user = { name: "Alice", address: { city: "Hà Nội" } };
const items = [
  { name: "Cà phê", price: 45000, qty: 2 },
  { name: "Bánh mì", price: 25000, qty: 1 },
];

const oldOut = formatOrderSummaryOld(user, items);
const newOut = formatOrderSummaryNew(user, items);
console.log(newOut);
console.log("---");
console.log("legacy === modern?", oldOut === newOut);
