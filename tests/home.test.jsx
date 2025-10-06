import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import Home from "../src/pages/Home";

// Mock the ThemeProvider
const MockThemeProvider = ({ children }) => children;

// Mock the context
vi.mock("../src/context/ThemeContext", () => ({
  ThemeProvider: MockThemeProvider,
}));

describe("Home Page", () => {
  it("renders hero heading", () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>,
    );

    expect(screen.getByText(/Device-Lock Based/i)).toBeInTheDocument();
    expect(screen.getByText("Smartphone Financing")).toBeInTheDocument();
  });

  it("renders call-to-action buttons", () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>,
    );

    expect(screen.getByText("Get Started Today")).toBeInTheDocument();
    expect(screen.getByText("Learn More")).toBeInTheDocument();
  });

  it("renders platform features", () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>,
    );

    expect(screen.getByText("Complete Platform Solution")).toBeInTheDocument();
    expect(screen.getByText("KYC & Risk Scoring")).toBeInTheDocument();
    expect(screen.getByText("Device-Lock Consent")).toBeInTheDocument();
  });
});
