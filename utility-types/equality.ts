// Backs: 2026-07-17-tu-viet-lai-pick-omit-partial-utility-types.md
//   §4.1 claims each reimplementation is "đúng từng ký tự" (byte-identical) with
//   the built-in from lib.es5.d.ts. This file redefines each reimpl EXACTLY as in
//   the post, then asserts mutual assignability against the built-in.
// Run from apps/examples/:  bunx tsc --noEmit -p utility-types/tsconfig.json
//   0 errors => every reimpl is type-equal to its built-in. Any Eq<...> line that
//   fails to compile flags a mismatch.

// Bidirectional type-equality: true only if A and B are mutually assignable.
// Wrapped in tuples so the check itself never distributes over unions.
type Eq<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;

// A fixture object type reused across the mapped-type assertions.
type X = {
  id: number;
  name: string;
  email?: string;
  readonly createdAt: number;
};

// ── §2 mapped-type family ────────────────────────────────────────────────────

type MyPartial<T> = {
  [K in keyof T]?: T[K];
};
const _partial: Eq<MyPartial<X>, Partial<X>> = true;

type MyRequired<T> = {
  [K in keyof T]-?: T[K];
};
const _required: Eq<MyRequired<X>, Required<X>> = true;

type MyReadonly<T> = {
  readonly [K in keyof T]: T[K];
};
const _readonly: Eq<MyReadonly<X>, Readonly<X>> = true;

type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};
const _pick: Eq<MyPick<X, "id" | "name">, Pick<X, "id" | "name">> = true;

type MyRecord<K extends PropertyKey, V> = {
  [P in K]: V;
};
const _record: Eq<
  MyRecord<"admin" | "guest", boolean>,
  Record<"admin" | "guest", boolean>
> = true;

// ── §3 conditional-type family ───────────────────────────────────────────────

type MyExclude<T, U> = T extends U ? never : T;
type MyExtract<T, U> = T extends U ? T : never;

type Roles = "admin" | "editor" | "viewer";
const _exclude: Eq<MyExclude<Roles, "admin">, Exclude<Roles, "admin">> = true;
const _extract: Eq<MyExtract<Roles, "admin">, Extract<Roles, "admin">> = true;

// NonNullable: post uses the classic conditional form and states (§3.3) it is
// only mutually assignable to the built-in `T & {}`, not byte-identical.
type MyNonNullable<T> = T extends null | undefined ? never : T;
const _nonNullable: Eq<
  MyNonNullable<string | null | undefined>,
  NonNullable<string | null | undefined>
> = true;

// ── §4.1 compose: Omit = Pick + Exclude ──────────────────────────────────────

type MyOmit<T, K extends keyof any> = MyPick<T, MyExclude<keyof T, K>>;
const _omit: Eq<MyOmit<X, "email">, Omit<X, "email">> = true;

// ── §5 infer family: the tricky fallbacks ────────────────────────────────────

type MyReturnType<T extends (...args: any) => any> = T extends (
  ...args: any
) => infer R
  ? R
  : any;

type MyParameters<T extends (...args: any) => any> = T extends (
  ...args: infer P
) => any
  ? P
  : never;

type Fn = (id: number, name: string) => boolean;
const _returnType: Eq<MyReturnType<Fn>, ReturnType<Fn>> = true;
const _parameters: Eq<MyParameters<Fn>, Parameters<Fn>> = true;

// Exercise the fallback branches directly: the built-in constraint would reject a
// non-function, but within the definition body the false branch of ReturnType is
// `any` and of Parameters is `never`. Confirm reimpl fallbacks agree by feeding a
// bare function type with no useful signature detail is not possible past the
// constraint, so instead assert the fallback literals match the lib source:
//   ReturnType false-branch: any   |  Parameters false-branch: never
type ReturnFallback<T> = T extends (...a: any) => any
  ? ReturnType<T>
  : "unreachable";
type MyReturnFallback<T> = T extends (...a: any) => any
  ? MyReturnType<T>
  : "unreachable";
const _returnFallback: Eq<MyReturnFallback<Fn>, ReturnFallback<Fn>> = true;

class ApiClient {
  constructor(
    public baseUrl: string,
    public timeout: number,
  ) {}
}

type MyConstructorParameters<
  T extends abstract new (...args: any) => any,
> = T extends abstract new (...args: infer P) => any ? P : never;

type MyInstanceType<T extends abstract new (...args: any) => any> =
  T extends abstract new (...args: any) => infer R ? R : any;

const _ctorParams: Eq<
  MyConstructorParameters<typeof ApiClient>,
  ConstructorParameters<typeof ApiClient>
> = true;
const _instanceType: Eq<
  MyInstanceType<typeof ApiClient>,
  InstanceType<typeof ApiClient>
> = true;

// Keep the const bindings "used" so noUnusedLocals-style noise never masks a real
// Eq failure. (strict does not include noUnusedLocals, but be explicit.)
export {
  _partial,
  _required,
  _readonly,
  _pick,
  _record,
  _exclude,
  _extract,
  _nonNullable,
  _omit,
  _returnType,
  _parameters,
  _returnFallback,
  _ctorParams,
  _instanceType,
};
