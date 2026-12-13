// Bài viết: 2026-07-17-rest-websocket-sse-chon-protocol-typescript — mục 2.1 (fetch KHÔNG throw khi 4xx) + mục 3.1 (fetchJson có type)
//
//   node protocols/rest.js
//
// Server express loopback (cổng ephemeral) + client fetch chạy TRONG CÙNG process, rồi exit(0).
// Chứng minh đúng như bài: fetch trả 404 vẫn "đến nơi" (không throw), phải tự check res.ok;
// và wrapper fetchJson<T> ném lỗi có ngữ cảnh khi !res.ok, trả JSON đã gắn type khi ok.
//
// Kỳ vọng (stdout):
//   [200] Chạy tới đây dù server trả lỗi | ok: true | status: 200
//   [200] data: { id: 1, name: 'An', email: 'an@example.com' }
//   [404] Chạy tới đây dù server trả lỗi | ok: false | status: 404
//   [404] Phải tự check res.ok rồi mới xử lý lỗi
//   [fetchJson ok]  An - an@example.com
//   [fetchJson err] HTTP 404 khi gọi http://127.0.0.1:PORT/api/users/99999

const express = require("express");

const app = express();

app.get("/api/users/:id", (req, res) => {
  if (req.params.id === "1") {
    res.json({ id: 1, name: "An", email: "an@example.com" });
  } else {
    res.status(404).json({ error: "not found" });
  }
});

// --- mục 2.1: fetch không throw ở 4xx/5xx, phải tự check res.ok ---
async function loadUser(base, id) {
  const res = await fetch(`${base}/api/users/${id}`);

  console.log(
    `[${res.status}] Chạy tới đây dù server trả lỗi | ok:`,
    res.ok,
    "| status:",
    res.status
  );

  if (!res.ok) {
    console.log(`[${res.status}] Phải tự check res.ok rồi mới xử lý lỗi`);
    return;
  }

  const data = await res.json();
  console.log(`[${res.status}] data:`, data);
}

// --- mục 3.1: wrapper generic có type, check res.ok một chỗ ---
async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} khi gọi ${url}`);
  }
  return res.json();
}

async function main() {
  const server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  const base = `http://127.0.0.1:${server.address().port}`;

  await loadUser(base, 1); // 200 -> ok: true
  await loadUser(base, 99999); // 404 -> ok: false, KHÔNG throw

  const user = await fetchJson(`${base}/api/users/1`);
  console.log("[fetchJson ok] ", user.name, "-", user.email);

  try {
    await fetchJson(`${base}/api/users/99999`);
  } catch (err) {
    console.log("[fetchJson err]", err.message);
  }

  server.close();
  process.exit(0);
}

main();
