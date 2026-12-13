// Post: 2026-06-05-react-fiber-thuat-toan-diffing-reconciliation — mục 4.2 (block F)
// Mặt ngược của bug key: đổi key là công cụ reset CÓ CHỦ ĐÍCH. `<ProfileForm
// key={userId}/>` — cùng key thì uncontrolled input giữ giá trị đang gõ; đổi key
// thì React remount, input dựng lại từ defaultValue mới.
//   cd apps/examples && bun run test   (project: react-fiber, jsdom)
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

afterEach(cleanup);

function ProfileForm({ userId }: { userId: string }) {
  // uncontrolled: defaultValue chỉ đọc một lần lúc mount
  return <input data-testid="field" defaultValue={"draft-for-" + userId} />;
}

function App({ userId }: { userId: string }) {
  return <ProfileForm key={userId} userId={userId} />;
}

test("đổi key → remount, uncontrolled input reset về defaultValue mới", () => {
  const { rerender } = render(<App userId="u1" />);
  const field = () => screen.getByTestId("field") as HTMLInputElement;
  expect(field().value).toBe("draft-for-u1");

  // user gõ, ghi đè giá trị hiện tại
  fireEvent.change(field(), { target: { value: "đang gõ dở" } });
  expect(field().value).toBe("đang gõ dở");

  // KHÔNG đổi key → cùng instance, giữ nguyên giá trị đang gõ
  rerender(<App userId="u1" />);
  expect(field().value).toBe("đang gõ dở");

  // đổi key → remount → uncontrolled input dựng lại từ defaultValue mới
  rerender(<App userId="u2" />);
  expect(field().value).toBe("draft-for-u2");
});
