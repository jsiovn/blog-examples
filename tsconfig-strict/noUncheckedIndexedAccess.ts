// Backs: 2026-07-17-tsconfig-json-strict-flags-cau-hinh-typescript.md §2.1
//   Claim: NOT part of strict. With it, every index access returns `T | undefined`
//   so `scores[5].toFixed(1)` errors (TS18048).
//   ON  (noUncheckedIndexedAccess:true):  clean compile.
//   OFF (flag off):                        TS2578 "unused @ts-expect-error".

const scores = [90, 85, 70];
const third = scores[5];
// @ts-expect-error TS18048: 'third' is possibly 'undefined'.
third.toFixed(1);

export {};
