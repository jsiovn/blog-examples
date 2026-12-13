// Bài viết: 2026-07-17-rest-websocket-sse-chon-protocol-typescript — mục 5.1 (SSE / EventSource: framing + tự kết nối lại)
//
//   node protocols/sse.js
//
// Endpoint express stream `text/event-stream` (cổng ephemeral) + client Node đọc stream bằng
// ReadableStream của fetch (Node không có global EventSource), rồi exit(0).
// Chứng minh: framing của SSE (event:/data:/id:) tới đúng thứ tự; và cơ chế tự-kết-nối-lại mà
// EventSource làm sẵn — client mở lại kết nối, gửi header `Last-Event-ID`, server tiếp tục từ id đó.
//
// Kỳ vọng (stdout):
//   [server] client kết nối, Last-Event-ID: (chưa có)
//   [recv] id=1 event=notification data={"kind":"notification","title":"Có tin mới"}
//   [recv] id=2 event=log data={"kind":"log","line":"build step 1"}
//   [recv] id=3 event=message data={"kind":"log","line":"build step 2"}
//   [client] server đóng stream — mô phỏng EventSource tự kết nối lại với Last-Event-ID=3
//   [server] client kết nối, Last-Event-ID: 3
//   [recv] id=4 event=notification data={"kind":"notification","title":"Tiếp tục sau khi reconnect"}
//   [done] tổng cộng nhận 4 event qua 2 lần kết nối

const express = require("express");

const app = express();

// Mỗi "event" gồm: id (để reconnect nối lại), tên event tùy chọn, và data JSON.
const EVENTS = [
  { id: 1, event: "notification", data: { kind: "notification", title: "Có tin mới" } },
  { id: 2, event: "log", data: { kind: "log", line: "build step 1" } },
  // không đặt `event:` -> trình duyệt coi là loại mặc định "message"
  { id: 3, event: null, data: { kind: "log", line: "build step 2" } },
  { id: 4, event: "notification", data: { kind: "notification", title: "Tiếp tục sau khi reconnect" } },
];

app.get("/api/stream", (req, res) => {
  const lastId = Number(req.headers["last-event-id"] || 0);
  console.log(`[server] client kết nối, Last-Event-ID: ${lastId || "(chưa có)"}`);

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  // Chỉ gửi các event mới hơn Last-Event-ID (đúng cách server SSE resume sau reconnect)
  const pending = EVENTS.filter((e) => e.id > lastId);

  // Lần kết nối đầu: gửi 3 event rồi ĐÓNG stream để mô phỏng đứt mạng.
  // Lần reconnect (đã có Last-Event-ID): gửi nốt phần còn lại.
  const batch = lastId === 0 ? pending.slice(0, 3) : pending;

  for (const e of batch) {
    if (e.event) res.write(`event: ${e.event}\n`);
    res.write(`id: ${e.id}\n`);
    res.write(`data: ${JSON.stringify(e.data)}\n\n`);
  }
  res.end(); // đóng stream: EventSource thật sẽ tự mở lại
});

// Đọc một stream SSE, parse framing theo spec, gọi onEvent cho mỗi event hoàn chỉnh.
async function readStream(url, lastEventId) {
  const res = await fetch(url, {
    headers: lastEventId ? { "Last-Event-ID": String(lastEventId) } : {},
  });

  const decoder = new TextDecoder();
  let buffer = "";
  let received = [];

  for await (const chunk of res.body) {
    buffer += decoder.decode(chunk, { stream: true });

    // Event ngăn nhau bằng một dòng trống (\n\n)
    let sep;
    while ((sep = buffer.indexOf("\n\n")) !== -1) {
      const rawEvent = buffer.slice(0, sep);
      buffer = buffer.slice(sep + 2);

      let id = null;
      let eventName = "message"; // mặc định khi không có `event:`
      const dataLines = [];
      for (const line of rawEvent.split("\n")) {
        if (line.startsWith("id:")) id = line.slice(3).trim();
        else if (line.startsWith("event:")) eventName = line.slice(6).trim();
        else if (line.startsWith("data:")) dataLines.push(line.slice(5).trim());
      }
      const data = dataLines.join("\n");
      console.log(`[recv] id=${id} event=${eventName} data=${data}`);
      received.push({ id, eventName, data });
    }
  }
  return received;
}

async function main() {
  const server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  const url = `http://127.0.0.1:${server.address().port}/api/stream`;

  const first = await readStream(url);
  const lastId = first[first.length - 1].id;

  console.log(
    `[client] server đóng stream — mô phỏng EventSource tự kết nối lại với Last-Event-ID=${lastId}`
  );
  const second = await readStream(url, lastId);

  console.log(
    `[done] tổng cộng nhận ${first.length + second.length} event qua 2 lần kết nối`
  );

  server.close();
  process.exit(0);
}

main();
