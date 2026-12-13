// Post: 2026-06-05-react-fiber-thuat-toan-diffing-reconciliation — mục 4.1 (block E)
// State sống ở VỊ TRÍ trong cây: cùng type + cùng vị trí thì giữ state, kể cả khi
// đổi nhánh ternary. `{show && <X/>}` khi false vẫn chiếm một slot nên sibling
// đứng sau không bị đổi vị trí → cũng giữ state.
//   cd apps/examples && bun run test   (project: react-fiber, jsdom)
import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

afterEach(cleanup);

function Counter({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return (
    <button data-testid="counter" onClick={() => setCount((c) => c + 1)}>
      {label} · {count}
    </button>
  );
}

function TernaryApp({ branch }: { branch: boolean }) {
  return <div>{branch ? <Counter label="Nhánh A" /> : <Counter label="Nhánh B" />}</div>;
}

test("ternary đổi nhánh nhưng cùng type + vị trí → giữ state", () => {
  const { rerender } = render(<TernaryApp branch={true} />);
  fireEvent.click(screen.getByTestId("counter"));
  fireEvent.click(screen.getByTestId("counter"));
  expect(screen.getByTestId("counter").textContent).toBe("Nhánh A · 2");

  rerender(<TernaryApp branch={false} />); // cùng Counter, cùng vị trí
  expect(screen.getByTestId("counter").textContent).toBe("Nhánh B · 2"); // count giữ
});

function SiblingApp({ show }: { show: boolean }) {
  return (
    <div>
      {show && <span data-testid="hole">hole</span>}
      <Counter label="sau" />
    </div>
  );
}

test("`{show && <X/>}` false vẫn giữ slot → sibling sau nó không đổi vị trí", () => {
  const { rerender } = render(<SiblingApp show={true} />);
  fireEvent.click(screen.getByTestId("counter"));
  fireEvent.click(screen.getByTestId("counter"));
  expect(screen.getByTestId("counter").textContent).toBe("sau · 2");

  rerender(<SiblingApp show={false} />); // span → false, nhưng Counter vẫn ở slot cũ
  expect(screen.queryByTestId("hole")).toBeNull();
  expect(screen.getByTestId("counter").textContent).toBe("sau · 2"); // giữ
});
