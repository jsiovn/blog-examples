// Post: 2026-06-05-react-fiber-thuat-toan-diffing-reconciliation — mục 3 (block D)
// Bằng chứng state gắn nhầm chỗ: hai list giống hệt, một dùng key={index}, một
// key={item.id}. Bấm +1 vào dòng đầu rồi prepend item mới → key=index để count
// dính theo VỊ TRÍ (gắn nhầm item), key=id để count đi theo item.
//   cd apps/examples && bun run test   (project: react-fiber, jsdom)
import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

afterEach(cleanup);

function Row({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return (
    <li>
      <button className="bump" onClick={() => setCount((c) => c + 1)}>
        {label} · {count}
      </button>
    </li>
  );
}

type Item = { id: string; label: string };

function List({ items, useIndexKey }: { items: Item[]; useIndexKey: boolean }) {
  return (
    <ul data-testid={useIndexKey ? "by-index" : "by-id"}>
      {items.map((item, i) => (
        <Row key={useIndexKey ? i : item.id} label={item.label} />
      ))}
    </ul>
  );
}

function TodoApp() {
  const [items, setItems] = useState<Item[]>([
    { id: "a", label: "Học Fiber" },
    { id: "b", label: "Viết test" },
  ]);
  return (
    <div>
      <button
        data-testid="prepend"
        onClick={() => setItems((prev) => [{ id: "c", label: "Đọc docs" }, ...prev])}
      >
        prepend
      </button>
      <List items={items} useIndexKey={true} />
      <List items={items} useIndexKey={false} />
    </div>
  );
}

function texts(testid: string): string[] {
  return Array.from(screen.getByTestId(testid).querySelectorAll("li")).map((li) => li.textContent ?? "");
}

test("prepend: key=index dính count theo vị trí; key=id count theo item", () => {
  render(<TodoApp />);
  const bumpFirst = (testid: string) =>
    screen.getByTestId(testid).querySelector(".bump") as HTMLButtonElement;
  // bấm +1 hai lần vào dòng đầu ('Học Fiber') ở cả hai list
  fireEvent.click(bumpFirst("by-index"));
  fireEvent.click(bumpFirst("by-index"));
  fireEvent.click(bumpFirst("by-id"));
  fireEvent.click(bumpFirst("by-id"));

  expect(texts("by-index")).toEqual(["Học Fiber · 2", "Viết test · 0"]);
  expect(texts("by-id")).toEqual(["Học Fiber · 2", "Viết test · 0"]);

  fireEvent.click(screen.getByTestId("prepend"));

  // key=index: count 2 ở lại VỊ TRÍ 0 → giờ gắn nhầm 'Đọc docs'
  expect(texts("by-index")).toEqual(["Đọc docs · 2", "Học Fiber · 0", "Viết test · 0"]);
  // key=id: count 2 đi theo item 'Học Fiber'
  expect(texts("by-id")).toEqual(["Đọc docs · 0", "Học Fiber · 2", "Viết test · 0"]);
});
