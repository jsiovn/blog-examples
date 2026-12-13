// Backs 2026-12-05-chien-luoc-testing-pyramid-trophy-test-gi-truoc — mục 3.2, the
// freeship truth table (three booleans, eight combinations). Plain Node.
//
//   node testing-strategy/freeship-table.js
//
// Expected output (8 lines):
//   total=400000 vip=false express=false → freeship=false
//   total=400000 vip=false express=true  → freeship=false
//   total=400000 vip=true  express=false → freeship=true
//   total=400000 vip=true  express=true  → freeship=false
//   total=600000 vip=false express=false → freeship=true
//   total=600000 vip=false express=true  → freeship=false
//   total=600000 vip=true  express=false → freeship=true
//   total=600000 vip=true  express=true  → freeship=false

// Quy tắc freeship: (đơn từ 500k HOẶC khách VIP) VÀ không chọn giao hỏa tốc
function isFreeShipping({ total, isVip, isExpress }) {
  return (total >= 500_000 || isVip) && !isExpress;
}

for (const total of [400_000, 600_000]) {
  for (const isVip of [false, true]) {
    for (const isExpress of [false, true]) {
      const result = isFreeShipping({ total, isVip, isExpress });
      console.log(
        `total=${String(total).padEnd(6)} vip=${String(isVip).padEnd(5)} express=${String(isExpress).padEnd(5)} → freeship=${result}`
      );
    }
  }
}
