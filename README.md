# blog-examples

> Read-only mirror of the runnable code from the blog at **https://javascript.io.vn/**.
> Source of truth lives in the blog monorepo (`apps/examples/`); do not send PRs here.
> Paths in articles map to this repo root — e.g. `apps/examples/mini-hooks/mini-hooks.js` → [`mini-hooks/mini-hooks.js`](mini-hooks/mini-hooks.js).

Runnable versions of the code that appears in the blog posts. A snippet lives here when it needs a real server, a real dependency, or a real HTTP response — i.e. when it cannot be verified by pasting it into the theme's Run button. When the example *is* a flow that needs its own Actions runs, PR checks, registry or deploys, it gets a standalone public repo under github.com/jsiovn instead, vendored as a git submodule at `repos/jsiovn-<name>` (see "Verify Code By Running It" in `apps/blog/CLAUDE.md`).

The point is that no output in a post is invented: run the example, copy the actual output into the article.

## Layout

One folder per post, named after the post's topic; one file per snippet.

```
apps/examples/
  session-hijacking/
    httponly-cookie.js   ← mục 3.2 của 2025-01-22-Session-Hijacking-...
    samesite-cookie.js   ← mục 5.2 (cần trình duyệt: dựng 2 site, click link cross-site)
    signed-cookie.js     ← mục 6.2 (signed cookie: /admin vs /admin-naive)
  injection/
    sql-injection.js       ← mục 2 của 2025-02-28-Web-Bi-Hack-Qua-SQL-va-Command-Injection (node:sqlite)
    sql-validate.js        ← mục 2.4 giải pháp 3 (validate kiểu input + prepared statement)
    prisma/sql-prisma.js   ← mục 2.4 giải pháp 2 (Prisma findUnique — cần Docker MySQL; xem schema.prisma)
    command-injection.js   ← mục 3 (exec vs spawn: /ping-unsafe vs /ping-safe)
    command-ping-lib.js    ← mục 3.2 giải pháp 1 (thư viện `ping` thuần Node, không shell)
    command-whitelist.js   ← mục 3.4 giải pháp 3 (whitelist hostname + spawn)
    xss-stored.js          ← mục 4.1 (stored XSS: /posts-unsafe vs /posts-safe, node:sqlite)
    xss-headers.js         ← mục 4.3 giải pháp 3 (CSP header) & 5 (httpOnly cookie) — demo CSP chặn inline: xem csp/
    dompurify-sanitize.js  ← mục 4.3 (sanitize rich text bằng isomorphic-dompurify)
  csp/
    csp-inline-block.js    ← mục 3.1 của 2025-03-30-Script-La-Chay-...-CSP (CSP header chặn inline script)
    csp-nonce.js           ← mục 2.2 (nonce + helmet: inline có nonce khớp chạy; cần views/index.ejs)
    csp-strict-dynamic.js  ← mục 2.2 ('strict-dynamic': nonce lây sang script con, bỏ qua host whitelist)
  clickjacking/
    frame-ancestors.js      ← mục 1.2 của 2025-04-02-Clickjacking-... (X-Frame-Options + CSP frame-ancestors chặn nhúng iframe)
    postmessage-origin.js   ← mục 2.1 (cần trình duyệt: sender ở 127.0.0.1:4031, receiver ở localhost:4031 — hai origin khác nhau)
  vitest-mocking/           ← 2026-04-09-vitest-vi-spyon-vs-vi-mock (Vitest tests)
    api.ts greeter.ts logger.ts   modules the tests mock (formatName/fetchUser, greet, logger)
    create-mock.js          ← mục 1 (Run-button snippet: một mock function là gì — plain Node)
    *.test.ts               ← mục 1-7 (vi.fn, vi.mock, vi.hoisted, vi.spyOn, partial mock, vi.mocked, cleanup)
    failing/hoisting.test.ts      ← mục 2 (demo lỗi hoisting — CỐ Ý fail)
  flaky-tests/              ← 2026-04-10-flaky-test-nguyen-nhan-va-cach-khac-phuc (Vitest tests)
    microtask-order.js debounce.js   mục 2.2 & 4.1 (Run-button snippets — plain Node)
    *.test.ts               ← mục 2-7 (await, shared state, fake timers, setSystemTime, seed random, shuffle, retry)
    failing/                ← mục 2.1 & 3 (quên await, rò state — CỐ Ý fail)
  renderhook/               ← 2026-04-23-test-react-hooks-renderhook-vitest (Vitest + jsdom + RTL)
    use*.ts(x)              các hook được test (useCounter, usePrevious, ThemeContext, useFetch, useEventListener, useDebounce)
    *.test.ts(x)            ← mục 1-7 (renderHook, act, rerender, wrapper, waitFor, unmount, fake timers)
    failing/forget-act.test.ts    ← mục 9.1 (quên act — CỐ Ý fail)
  react-batching/           ← 2026-05-11-react-batch-async-tasks-setstate-debounce
    debounce.js             ← mục 3 (Run-button snippet — plain Node: bốn lần gõ → một lời gọi API)
    promise-all.js          ← mục 4.1 (Run-button snippet — tuần tự ~300ms vs song song ~100ms)
    dataloader.js           ← mục 4.2 (Run-button snippet — gom nhiều load trong một tick → 1 request)
    batching.test.tsx       ← mục 2 & 2.2 (Vitest + jsdom + RTL: automatic batching → 1 render; flushSync → 3)
  react-concurrency/        ← 2026-05-08-react-18-concurrency-transitions-suspense
    usetransition.test.tsx  ← mục 2.2 (Vitest + jsdom + RTL: input urgent, results là transition, isPending bật→tắt)
  react-19-features/        ← 2026-05-16-react-19-features-actions-use-hook
    useactionstate.test.tsx ← mục 2 (Vitest + jsdom + RTL: return của action → state; submit chạy action async)
  react-fiber/              ← 2026-06-05-react-fiber-thuat-toan-diffing-reconciliation
    element-object.mjs      ← mục 1.1 block A (node: element = plain object; in type/key/props)
    diff-decisions.js       ← mục 2 block B (node: diff simulator — type khác remount, type giống update tại chỗ)
    fiber-traversal.js      ← mục 5.2 block G (node: child/sibling/return duyệt lặp, dừng + resume từ con trỏ đã lưu)
    work-loop.js            ← mục 6 block H (node: work loop hợp tác, budget đếm bằng unit, yield tất định)
    type-change-remount.test.tsx ← mục 2.1 block C (RTL: đổi type thẻ bọc remount Counter; cùng type giữ state)
    index-key.test.tsx      ← mục 3 block D (RTL: prepend — key=index dính state theo vị trí; key=id theo item)
    position-identity.test.tsx ← mục 4.1 block E (RTL: ternary cùng type+vị trí giữ state; `&&` hole giữ slot sibling)
    key-remount.test.tsx    ← mục 4.2 block F (RTL: đổi key remount, uncontrolled input reset về defaultValue)
    nested-component.test.tsx ← mục 7 block I (RTL: component định nghĩa trong parent remount mỗi render; hoisted → 1 mount)
  weakmap-weakset/          ← 2026-06-07-weakmap-weakset-memory-leak-javascript
    map-cache-leak.js references.js basics.js primitive-key-throws.js  các Run-button snippet tất định (mục 1-3)
    no-size-no-iterate.js symbol-keys.js weakset-tracking.js brand-check.js  (mục 3-4)
    memoize-by-object.js dom-metadata.js private-data-weakmap.js   mục 5 (dom-metadata: shim `document` bằng jsdom)
    map-holds-key.js weakmap-releases-key.js   ← mục 1 & 3 (cần `node --expose-gc`: heap drop + WeakRef probe)
    weakref-deref.js finalization-registry.js  ← mục 7 (cần `node --expose-gc`: deref→undefined, cleanup callback)
  es6-features/             ← 2026-06-10-refactor-es5-sang-es6-destructuring-spread-map-set (plain Node: 15 snippet tất định, refactor ES5→ES6+)
    legacy-vs-modern.js let-vs-var.js tdz.js  ← mục 1-2 (formatOrderSummary cũ≡mới; var leak/redeclare, let ReferenceError, const reassign TypeError; TDZ)
    template-literals.js tagged-template.js destructuring.js destructuring-gotcha.js  ← mục 3-4 (interpolation, safeHtml escape, bóc shape, destructure undefined TypeError + ?? {} fix)
    spread-rest.js shallow-copy.js object-shorthand.js  ← mục 5-6 (rest vs arguments, spread concat/apply/merge, shallow-copy leak, shorthand/computed)
    optional-chaining.js nullish-vs-or.js logical-assignment.js  ← mục 7 (?. ?.[] ?.(); ?? giữ 0 nơi || nuốt; ??= vs ||= vs &&=)
    map-vs-object.js set-dedup.js  ← mục 8 (object-key collision vs Map + .size + insertion order; Set dedup + .has)
  promise-combinators/      ← 2026-07-17-promise-all-race-any-allsettled-combinator (plain Node: 18 snippet, timing/order)
    all-order.js all-failfast.js allsettled-*.js race*.js any*.js parallel-vs-sequential.js plimit.js with-resolvers*.js ...
  typescript-classes/       ← 2026-07-17-class-typescript-private-abstract-implements
    private-*.js            ← mục 1-2 (node: private bị xoá khi compile; #field ẩn khỏi keys/JSON; #field access ngoài class = SyntaxError)
    *.node.js               ← mục 3 & 6.2 (node: console.log(object) in single-quote — bản tái hiện chuẩn của output trong bài)
    *.ts                    ← mục 3-7 (bun: parameter properties, abstract, implements, static/getter-setter, generic, composition)
  utility-types/            ← 2026-07-17-tu-viet-lai-pick-omit-partial-utility-types
    equality.ts tsconfig.json ← §4.1 (bunx tsc: mỗi reimpl ≡ built-in qua Eq<A,B>; 0 error = byte-identical, kể cả ReturnType/InstanceType → any)
  tsconfig-strict/          ← 2026-07-17-tsconfig-json-strict-flags-cau-hinh-typescript
    <flag>.ts tsconfig.on/off.json ← mục 1-2 (bunx tsc: mỗi strict flag báo đúng lỗi bài nêu — @ts-expect-error thoả khi ON, thừa khi OFF)
  protocols/                ← 2026-07-17-rest-websocket-sse-chon-protocol-typescript
    rest.js                 ← mục 2-3 (node: express loopback + fetch — 404 không throw, phải check res.ok; fetchJson<T> ném "HTTP … khi gọi …")
    sse.js                  ← mục 5.1 (node: text/event-stream + client đọc ReadableStream — framing + auto-reconnect với Last-Event-ID)
    websocket.md            ← mục 6 (documentation: WS cần browser hoặc package `ws`, không chạy headless — không bịa output)
  testing-strategy/         ← 2026-11-18-chien-luoc-testing-pyramid-trophy-test-gi-truoc (plain Node: 3 Run-button snippet)
    freeship-table.js       ← mục 3.2 (ba boolean → tám dòng freeship=true/false)
    average-rating-nan.js   ← mục 5.1 (averageRating([]) → "NaN sao" dù coverage 100%)
    mock-contract-drift.js  ← mục 6.1 (mock theo contract cũ vẫn xanh, production in [object Object])
```

Each file starts with a comment naming the post and section it backs, the command to run it, and the output it should produce.

One example needs a real external service, so its file header carries the `docker run` one-liner that starts it (a MySQL for `prisma/sql-prisma.js`). The Prisma client is generated — run `bunx prisma db push` then `bunx prisma generate` (per `injection/prisma/schema.prisma`) before `node prisma/sql-prisma.js`; the `generated/` folder is git-ignored.

## Running

From `apps/examples/`:

```sh
bun install                              # once, from the repo root
node session-hijacking/httponly-cookie.js
curl -i http://localhost:3000/login
```

Or via the package script:

```sh
bun run session-hijacking:httponly
```

Most examples are plain Node — there is no build step, and no Turborepo task, so `bun run dev` at the repo root does not start them.

## Testing examples (Vitest)

The three Testing-pillar posts (`vitest-mocking/`, `flaky-tests/`, `renderhook/`) are themselves Vitest tests, so they run under Vitest rather than as standalone scripts. Four of the React-content posts (`react-batching/`, `react-concurrency/`, `react-19-features/`, `react-fiber/`) add render tests that back headline behavioural claims — automatic batching, `useTransition`, `useActionState`, and the reconciliation/state-preservation rules (type change remount, index vs stable keys, position identity, key reset, nested-component remount). `vitest.config.ts` defines one project per post; every React project uses `jsdom` + the React plugin.

```sh
bun run test            # all "should pass" examples — 41 tests, all green
bun run test:failing    # the demos that fail on purpose (vitest.failing.config.ts)
```

`bun run test:failing` is **expected to exit non-zero**: those files (each under a `failing/` folder) reproduce the exact failure a post quotes — a forgotten `await`, leaked state, a missing `act()`, the `vi.mock` hoisting `ReferenceError`. Compare their red output against the ` ```text ` blocks in the posts. The default `bun run test` excludes `failing/`, so it stays green.

The plain-Node Run-button snippets from those posts still run directly:

```sh
bun run flaky-tests:debounce          # node flaky-tests/debounce.js  → "Đã lưu: c" (sau 100ms)
bun run flaky-tests:microtask-order   # node flaky-tests/microtask-order.js
bun run vitest-mocking:create-mock
bun run react-batching:debounce       # → "Gọi API với: react"
bun run react-batching:promise-all    # → tuần tự ~300ms, song song ~100ms
bun run react-batching:dataloader     # → "Gửi 1 request cho ids: [ 1, 2, 3 ]"
```

## Type-checking examples (tsc)

Two of the 2026-07-17 TypeScript posts assert **type-level** facts, so their examples are verified with a real `tsc` (`typescript@7`, a devDependency here) rather than by running:

```sh
bunx tsc --noEmit -p utility-types/tsconfig.json      # 0 errors ⇒ every reimpl ≡ its built-in
bunx tsc --noEmit -p tsconfig-strict/tsconfig.on.json # 0 errors ⇒ every @ts-expect-error fired (flags catch the bug)
bunx tsc --noEmit -p tsconfig-strict/tsconfig.off.json # exits 1 ⇒ directives now "unused" (bug slips through without the flag)
```

`tsconfig.off.json` is **expected to exit non-zero**: with the strict flags off, each `@ts-expect-error` becomes an unused directive (`TS2578`) — proof the flag was the only thing catching the bug.

## The 2026-07-17 TypeScript / Promise posts

The remaining snippets from these posts run directly (`.js` → `node`, `.ts` → `bun`, which executes TypeScript):

```sh
node promise-combinators/parallel-vs-sequential.js   # → tuần tự ~300ms, song song ~100ms
node promise-combinators/all-order.js                # → [ 'user', 'posts', 'comments' ] (giữ thứ tự input)
node typescript-classes/parameter-properties.node.js # → { id: 'u1', name: 'An' } (console.log object dùng single-quote)
node typescript-classes/private-field.js             # → 1000 / [] / {} (#field ẩn khỏi keys và JSON)
bun  typescript-classes/abstract-class.ts            # → "Thanh toán 50000đ qua Momo — tổng 50000đ"
node protocols/rest.js                               # express loopback: 404 không throw, fetchJson<T> ném "HTTP 404 khi gọi …"
node protocols/sse.js                                # text/event-stream: nhận event theo id + tự reconnect với Last-Event-ID
```

`node typescript-classes/private-field-syntaxerror.js` is **expected to exit non-zero** — it reproduces the `SyntaxError` you get when reading a `#field` from outside its class. The WebGL post (`2026-07-17-webgl-threejs-glsl-…`) and the tsc-performance post are not reproduced here: WebGL needs a GPU/browser context, and the perf numbers are machine-dependent (the post frames them as illustrative).
