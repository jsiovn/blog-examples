# WebSocket — không chạy headless được trong repo này (documentation-only)

Bài viết: `2026-07-17-rest-websocket-sse-chon-protocol-typescript` — mục 6.1, 6.2, 6.3.

Không có file `.js` chạy được cho phần WebSocket vì **thiếu một WebSocket server**:

- Node 22 (bản đang cài) có **global `WebSocket` client** (undici) — `typeof WebSocket === "function"` — nhưng **không có WebSocket server tích hợp**. Một client không có gì để kết nối tới nếu không dựng server.
- Dựng server WS loopback cần package `ws`, mà nó **không** nằm trong `apps/examples` (và đề bài cấm cài thêm). Vì vậy mục 6.1 và 6.3 chỉ chạy được trên **trình duyệt** (tới một server WS thật) hoặc sau khi `bun add ws`.

## Mục 6.1 — mở kết nối hai chiều (browser API, không chạy headless)

```typescript
const socket = new WebSocket("wss://api.example.com/chat");

socket.addEventListener("open", () => {
  socket.send(JSON.stringify({ type: "join", room: "general" }));
});

socket.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  renderMessage(msg);
});
```

## Mục 6.2 — validate message bằng discriminated union + Zod

Khối này trong bài **tự chạy được qua nút Run** của theme (Zod nạp từ esm.sh) — nó chỉ gọi `handleMessage(...)` trên vài frame giả lập, không cần server. **Không tái hiện headless ở đây** vì `zod` không phải dependency của `apps/examples` và đề bài cấm cài thêm. Logic: hai frame hợp lệ đi đúng nhánh, frame cuối thiếu field `text` bị `safeParse` chặn — đúng như bài mô tả (message `Invalid input: expected string, received undefined`).

## Mục 6.3 — heartbeat + reconnect (browser API, không chạy headless)

`WebSocket` không tự kết nối lại (khác `EventSource` ở mục 5.1 — xem `sse.js` đã chứng minh cơ chế reconnect + `Last-Event-ID`). Snippet mục 6.3 tự gửi ping mỗi 30s và tự `connect(url)` lại sau khi `close`. Cần server WS thật để quan sát; không dựng được loopback ở đây.
