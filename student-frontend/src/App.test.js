import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders student management title", () => {
  render(<App />);
  const headingElement = screen.getByText(/student management system/i);
  expect(headingElement).toBeInTheDocument();
});
