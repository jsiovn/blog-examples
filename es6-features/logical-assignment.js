// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 7.3
// Logical assignment ||= / ??= / &&= (ES2021). ??= giữ 0 hợp lệ nơi ||= thì
// gán đè — cùng bẫy nuốt-falsy như || vs ??.
// Run:  node es6-features/logical-assignment.js
// Expected:
//   {
//     withOr: { retries: 3, timeout: 5000 },
//     withNullish: { retries: 0, timeout: 5000 }
//   }
//   debug &&= false: false

function applyDefaults(options) {
  const withOr = { ...options };
  withOr.retries ||= 3; // retries = 0 (falsy) bị gán đè thành 3 — SAI
  withOr.timeout ||= 5000;

  const withNullish = { ...options };
  withNullish.retries ??= 3; // retries = 0 giữ nguyên — đúng
  withNullish.timeout ??= 5000;

  return { withOr, withNullish };
}

// retries = 0 nghĩa là "không retry" — giá trị hợp lệ
console.log(applyDefaults({ retries: 0 }));

// &&= chỉ gán khi biến hiện tại truthy
const flags = { debug: true };
flags.debug &&= false; // debug đang true -> gán false
console.log("debug &&= false:", flags.debug); // false
