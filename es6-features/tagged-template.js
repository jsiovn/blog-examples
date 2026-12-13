// Post: 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set — mục 3.2
// Tagged template: hàm tag nhận (strings, ...values) và tự escape input người
// dùng trước khi ghép — nền tảng của các lib kiểu lit-html.
// Run:  node es6-features/tagged-template.js
// Expected:
//   <p>Bình luận: &lt;script&gt;alert('xss')&lt;/script&gt;</p>
//   raw: <p>Bình luận: <script>alert('xss')</script></p>

function safeHtml(strings, ...values) {
  const escape = (s) =>
    String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  return strings.reduce(
    (out, str, i) => out + str + (i < values.length ? escape(values[i]) : ""),
    ""
  );
}

const userInput = "<script>alert('xss')</script>";

// tag escape phần ${} nhưng giữ nguyên phần literal của template
console.log(safeHtml`<p>Bình luận: ${userInput}</p>`);

// so sánh: template thường ghép thẳng, không escape
console.log(`raw: <p>Bình luận: ${userInput}</p>`);
