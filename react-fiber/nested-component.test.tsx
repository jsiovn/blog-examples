// Post: 2026-06-05-react-fiber-thuat-toan-diffing-reconciliation — mục 7 (block I)
// Định nghĩa component BÊN TRONG parent → mỗi render parent tạo một function MỚI
// ⇒ type khác ⇒ heuristic 2.1 remount cả subtree (mount count tăng, state reset).
// Chuyển ra ngoài (hoisted) → type ổn định ⇒ mount đúng một lần.
//   cd apps/examples && bun run test   (project: react-fiber, jsdom)
import { useEffect, useState } from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

afterEach(cleanup);

let badMounts = 0;
let goodMounts = 0;

function BadParent({ tick }: { tick: number }) {
  // ❌ BadInner định nghĩa trong thân parent — mỗi render là một function mới
  function BadInner() {
    useEffect(() => {
      badMounts++;
    }, []);
    const [count, setCount] = useState(0);
    return (
      <button className="bad" onClick={() => setCount((c) => c + 1)}>
        bad {count}
      </button>
    );
  }
  return (
    <div data-tick={tick}>
      <BadInner />
    </div>
  );
}

// ✅ GoodInner hoisted ra ngoài — type ổn định qua các render của parent
function GoodInner() {
  useEffect(() => {
    goodMounts++;
  }, []);
  const [count, setCount] = useState(0);
  return (
    <button className="good" onClick={() => setCount((c) => c + 1)}>
      good {count}
    </button>
  );
}

function GoodParent({ tick }: { tick: number }) {
  return (
    <div data-tick={tick}>
      <GoodInner />
    </div>
  );
}

test("component định nghĩa trong parent → remount mỗi re-render, state reset", () => {
  badMounts = 0;
  const { container, rerender } = render(<BadParent tick={0} />);
  const bad = () => container.querySelector(".bad") as HTMLButtonElement;
  fireEvent.click(bad());
  fireEvent.click(bad());
  expect(bad().textContent).toBe("bad 2");
  expect(badMounts).toBe(1);

  rerender(<BadParent tick={1} />); // parent re-render (tick chỉ để ép render)
  expect(bad().textContent).toBe("bad 0"); // remount → state reset
  expect(badMounts).toBe(2); // mount lần thứ hai
});

test("component hoisted → giữ instance qua re-render, mount đúng 1 lần", () => {
  goodMounts = 0;
  const { container, rerender } = render(<GoodParent tick={0} />);
  const good = () => container.querySelector(".good") as HTMLButtonElement;
  fireEvent.click(good());
  fireEvent.click(good());
  expect(good().textContent).toBe("good 2");
  expect(goodMounts).toBe(1);

  rerender(<GoodParent tick={1} />);
  expect(good().textContent).toBe("good 2"); // giữ state
  expect(goodMounts).toBe(1); // vẫn 1 mount
});
