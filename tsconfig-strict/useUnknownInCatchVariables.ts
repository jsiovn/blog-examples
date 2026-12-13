// Backs: 2026-07-17-tsconfig-json-strict-flags-cau-hinh-typescript.md §1.3
//   Claim: the catch variable is `unknown`, so touching `.message` before
//   narrowing errors (TS18046).
//   ON  (useUnknownInCatchVariables:true):  clean compile.
//   OFF (flag off → catch var is `any`):    TS2578 "unused @ts-expect-error".

try {
  JSON.parse("{bad json}");
} catch (err) {
  // @ts-expect-error TS18046: 'err' is of type 'unknown'.
  err.message;
}

export {};
