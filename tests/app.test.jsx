import { render, screen } from "@testing-library/react";
import App from "../src/App";

describe("App", () => {
  it("renders without crashing", () => {
    render(<App />);
    // Check for the navbar logo specifically
    expect(screen.getByRole("link", { name: /getmobi/i })).toBeInTheDocument();
  });
});
