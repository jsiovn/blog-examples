// Backs: 2026-07-17-tsconfig-json-strict-flags-cau-hinh-typescript.md §1.1
//   Claim: without strictNullChecks, `null`/`undefined` slip into every type;
//   with it, Array.find()'s `T | undefined` must be narrowed (TS18048).
// The @ts-expect-error passes ONLY when the flag produces the error.
//   ON  config (strictNullChecks:true):  clean compile.
//   OFF config (strictNullChecks:false): TS2578 "unused @ts-expect-error".

function findUser(id: number) {
  const users = [{ id: 1, name: "An" }];
  return users.find((u) => u.id === id);
}

const user = findUser(2);
// @ts-expect-error TS18048: 'user' is possibly 'undefined'.
user.name;

export {};
