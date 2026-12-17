import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders portfolio owner name", () => {
  render(<App />);
  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading).toHaveTextContent(/M\.K\. Anuranjan/i);
});
