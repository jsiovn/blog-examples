// Backs: 2026-07-17-tsconfig-json-strict-flags-cau-hinh-typescript.md §1 table
//   Claim: strictFunctionTypes catches "gán callback sai type tham số vào nhau"
//   — function parameters are checked contravariantly.
//   `wide` accepts string|number; `narrow` only accepts string. Assigning
//   `narrow` to `wide` is unsafe (wide could be called with a number that narrow
//   cannot handle) → TS2322 under strictFunctionTypes.
//   ON  (strictFunctionTypes:true):  clean compile.
//   OFF (strictFunctionTypes:false): TS2578 "unused @ts-expect-error".
//   NOTE: must be a function-typed VARIABLE, not a method — strictFunctionTypes
//   deliberately exempts method parameters.

let wide: (x: string | number) => void = (_x) => {};
let narrow: (x: string) => void = (_x) => {};

// @ts-expect-error TS2322: param types are incompatible under contravariant check.
wide = narrow;

wide("ok");

export {};
