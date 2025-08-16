import { render, screen, fireEvent } from "@testing-library/preact";
import { Counter } from "./Counter";

describe("Counter", () => {
  it("renders initial count of 0", () => {
    render(<Counter />);
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();
  });

  it("increments count when + button is clicked", () => {
    render(<Counter />);
    const incrementButton = screen.getByText("+");
    fireEvent.click(incrementButton);
    expect(screen.getByText(/Counter: 1/i)).toBeInTheDocument();
  });

  it("decrements count when - button is clicked", () => {
    render(<Counter />);
    const decrementButton = screen.getByText("-");
    fireEvent.click(decrementButton);
    expect(screen.getByText(/Counter: -1/i)).toBeInTheDocument();
  });

  it("resets count to 0 when Reset button is clicked", () => {
    render(<Counter />);
    const incrementButton = screen.getByText("+");
    const resetButton = screen.getByText("Reset");

    // First increment to 1
    fireEvent.click(incrementButton);
    expect(screen.getByText(/Counter: 1/i)).toBeInTheDocument();

    // Then reset to 0
    fireEvent.click(resetButton);
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();
  });

  it("handles multiple operations correctly", () => {
    render(<Counter />);
    const incrementButton = screen.getByText("+");
    const decrementButton = screen.getByText("-");
    const resetButton = screen.getByText("Reset");

    // Increment twice
    fireEvent.click(incrementButton);
    fireEvent.click(incrementButton);
    expect(screen.getByText(/Counter: 2/i)).toBeInTheDocument();

    // Decrement once
    fireEvent.click(decrementButton);
    expect(screen.getByText(/Counter: 1/i)).toBeInTheDocument();

    // Reset
    fireEvent.click(resetButton);
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();
  });
});
