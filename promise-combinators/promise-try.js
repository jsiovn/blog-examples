// Post: 2026-07-17-promise-all-race-any-allsettled-combinator.md — mục 8.2 (Promise.try)
// Run: node promise-combinators/promise-try.js
// Expected:
//   Port: 3000
//   Lỗi parse: Expected property name or '}' in JSON at position 2 (line 1 column 3)
//
// NOTE: Promise.try needs V8 12.7+ (Chrome 128+ / Node 22.13+ / etc.). This
// machine's Node ships V8 12.4, so Promise.try is undefined here. The post is a
// browser Run-button snippet and scopes support to modern browsers; it also
// documents the manual fallback new Promise((resolve) => resolve(fn())). We
// install that exact fallback only when Promise.try is missing, so the file
// still runs and prints the real output. On a browser/runtime with Promise.try
// the native method is used unchanged.
if (typeof Promise.try !== "function") {
  Promise.try = (fn, ...args) => new Promise((resolve) => resolve(fn(...args)));
}

function parseConfig(raw) {
  return JSON.parse(raw);
}

async function main() {
  const ok = await Promise.try(() => parseConfig('{"port":3000}'))
    .then((cfg) => `Port: ${cfg.port}`)
    .catch((err) => `Lỗi parse: ${err.message}`);
  console.log(ok);

  const bad = await Promise.try(() => parseConfig("{ khong-hop-le"))
    .then((cfg) => `Port: ${cfg.port}`)
    .catch((err) => `Lỗi parse: ${err.message}`);
  console.log(bad);
}
main();
