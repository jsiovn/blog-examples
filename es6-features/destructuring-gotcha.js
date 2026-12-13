// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 4.3
// Destructure một giá trị undefined/null ném TypeError; chuẩn hoá bằng ?? {}
// trước khi bóc là fix chuẩn.
// Run:  node es6-features/destructuring-gotcha.js
// Expected:
//   TypeError: Cannot destructure property 'items' of 'response.data' as it is undefined.
//   sau fix, items: []

const response = { data: undefined }; // API trả thiếu data

try {
  const { items } = response.data; // destructure undefined -> throw (message tùy engine)
  console.log(items);
} catch (err) {
  console.log(err.name + ": " + err.message);
}

// Fix: chuẩn hoá bằng ?? {} rồi mới destructure (?? giải thích ở mục 7)
const { items = [] } = response.data ?? {};
console.log("sau fix, items:", items); // []
