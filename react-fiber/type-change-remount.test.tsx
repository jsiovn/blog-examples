// Post: 2026-06-05-react-fiber-thuat-toan-diffing-reconciliation — mục 2.1 (block C)
// Chứng minh heuristic type: đổi type thẻ bọc (div→section) tại cùng vị trí làm
// React đập cả subtree đi xây lại → Counter remount, state mất. Cùng type + chỉ
// đổi props → Counter giữ state.
//   cd apps/examples && bun run test   (project: react-fiber, jsdom)
import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

afterEach(cleanup);

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button data-testid="counter" onClick={() => setCount((c) => c + 1)}>
      count={count}
    </button>
  );
}

function WrapApp({ tag, mark }: { tag: "div" | "section"; mark: string }) {
  const Tag = tag;
  return (
    <Tag data-testid="wrapper" data-mark={mark}>
      <Counter />
    </Tag>
  );
}

test("đổi type thẻ bọc div→section → Counter remount, state mất", () => {
  const { rerender } = render(<WrapApp tag="div" mark="a" />);
  const counter = screen.getByTestId("counter");
  fireEvent.click(counter);
  fireEvent.click(counter);
  fireEvent.click(counter);
  expect(screen.getByTestId("counter").textContent).toBe("count=3");
  expect(screen.getByTestId("wrapper").tagName).toBe("DIV");

  rerender(<WrapApp tag="section" mark="a" />); // KHÁC type tại cùng vị trí
  expect(screen.getByTestId("wrapper").tagName).toBe("SECTION");
  expect(screen.getByTestId("counter").textContent).toBe("count=0"); // reset
});

test("cùng type div, chỉ đổi props → Counter giữ state", () => {
  const { rerender } = render(<WrapApp tag="div" mark="a" />);
  const counter = screen.getByTestId("counter");
  fireEvent.click(counter);
  fireEvent.click(counter);
  expect(screen.getByTestId("counter").textContent).toBe("count=2");

  rerender(<WrapApp tag="div" mark="b" />); // cùng type, chỉ props đổi
  expect(screen.getByTestId("counter").textContent).toBe("count=2"); // giữ
});
