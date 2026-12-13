// Backs: 2026-07-17-tsconfig-json-strict-flags-cau-hinh-typescript.md §1.2
//   Claim: an untyped parameter silently becomes `any` (TS7006 with the flag).
//   ON  (noImplicitAny:true):  clean compile.
//   OFF (noImplicitAny:false): TS2578 "unused @ts-expect-error".

// @ts-expect-error TS7006: Parameter 'name' implicitly has an 'any' type.
function greet(name) {
  return "Xin chào " + name.toUpperCase();
}

greet("An");

export {};
