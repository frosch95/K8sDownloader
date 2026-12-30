/**
 * CustomSelect Keyboard Navigation Tests
 * 
 * Tests for arrow key navigation in the CustomSelect component.
 * These tests verify that users can navigate through options using keyboard
 * arrow keys and select options with Enter key.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CustomSelect } from "./CustomSelect";

describe("CustomSelect - Keyboard Navigation", () => {
  const mockOptions = [
    { value: "option1", label: "Option 1" },
    { value: "option2", label: "Option 2" },
    { value: "option3", label: "Option 3" },
    { value: "option4", label: "Option 4" },
  ];

  const mockOnChange = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should open dropdown when button is clicked", () => {
    render(
      <CustomSelect
        value="option1"
        options={mockOptions}
        onChange={mockOnChange}
      />
    );

    const button = screen.getByRole("button", { name: /option 1/i });
    fireEvent.click(button);

    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("should close dropdown when clicking outside", () => {
    render(
      <div>
        <CustomSelect
          value="option1"
          options={mockOptions}
          onChange={mockOnChange}
        />
        <div data-testid="outside">Outside</div>
      </div>
    );

    const button = screen.getByRole("button", { name: /option 1/i });
    fireEvent.click(button);
    expect(screen.getByRole("listbox")).toBeInTheDocument();

    const outside = screen.getByTestId("outside");
    fireEvent.mouseDown(outside);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("should navigate options with ArrowDown key", () => {
    render(
      <CustomSelect
        value="option1"
        options={mockOptions}
        onChange={mockOnChange}
      />
    );

    const button = screen.getByRole("button", { name: /option 1/i });
    fireEvent.click(button);

    const listbox = screen.getByRole("listbox");
    const options = screen.getAllByRole("option");
    expect(options[0]).toHaveAttribute("aria-selected", "true");

    // Press ArrowDown to move to second option
    fireEvent.keyDown(listbox, { key: "ArrowDown", code: "ArrowDown" });
    expect(options[1]).toHaveAttribute("aria-selected", "true");
    expect(options[0]).toHaveAttribute("aria-selected", "false");

    // Press ArrowDown again to move to third option
    fireEvent.keyDown(listbox, { key: "ArrowDown", code: "ArrowDown" });
    expect(options[2]).toHaveAttribute("aria-selected", "true");
    expect(options[1]).toHaveAttribute("aria-selected", "false");
  });

  it("should navigate options with ArrowUp key", () => {
    render(
      <CustomSelect
        value="option1"
        options={mockOptions}
        onChange={mockOnChange}
      />
    );

    const button = screen.getByRole("button", { name: /option 1/i });
    fireEvent.click(button);

    const listbox = screen.getByRole("listbox");
    const options = screen.getAllByRole("option");
    expect(options[0]).toHaveAttribute("aria-selected", "true");

    // Press ArrowDown to move to second option first
    fireEvent.keyDown(listbox, { key: "ArrowDown", code: "ArrowDown" });
    expect(options[1]).toHaveAttribute("aria-selected", "true");

    // Press ArrowUp to move back to first option
    fireEvent.keyDown(listbox, { key: "ArrowUp", code: "ArrowUp" });
    expect(options[0]).toHaveAttribute("aria-selected", "true");
    expect(options[1]).toHaveAttribute("aria-selected", "false");
  });

  it("should wrap around when ArrowDown reaches last option", () => {
    render(
      <CustomSelect
        value="option4"
        options={mockOptions}
        onChange={mockOnChange}
      />
    );

    const button = screen.getByRole("button", { name: /option 4/i });
    fireEvent.click(button);

    const listbox = screen.getByRole("listbox");
    const options = screen.getAllByRole("option");
    expect(options[3]).toHaveAttribute("aria-selected", "true");

    // Press ArrowDown at last option should wrap to first
    fireEvent.keyDown(listbox, { key: "ArrowDown", code: "ArrowDown" });
    expect(options[0]).toHaveAttribute("aria-selected", "true");
    expect(options[3]).toHaveAttribute("aria-selected", "false");
  });

  it("should wrap around when ArrowUp reaches first option", () => {
    render(
      <CustomSelect
        value="option1"
        options={mockOptions}
        onChange={mockOnChange}
      />
    );

    const button = screen.getByRole("button", { name: /option 1/i });
    fireEvent.click(button);

    const listbox = screen.getByRole("listbox");
    const options = screen.getAllByRole("option");
    expect(options[0]).toHaveAttribute("aria-selected", "true");

    // Press ArrowUp at first option should wrap to last
    fireEvent.keyDown(listbox, { key: "ArrowUp", code: "ArrowUp" });
    expect(options[3]).toHaveAttribute("aria-selected", "true");
    expect(options[0]).toHaveAttribute("aria-selected", "false");
  });

  it("should select option with Enter key", () => {
    render(
      <CustomSelect
        value="option1"
        options={mockOptions}
        onChange={mockOnChange}
      />
    );

    const button = screen.getByRole("button", { name: /option 1/i });
    fireEvent.click(button);

    const listbox = screen.getByRole("listbox");
    const options = screen.getAllByRole("option");

    // Navigate to second option
    fireEvent.keyDown(listbox, { key: "ArrowDown", code: "ArrowDown" });
    expect(options[1]).toHaveAttribute("aria-selected", "true");

    // Press Enter to select
    fireEvent.keyDown(listbox, { key: "Enter", code: "Enter" });
    expect(mockOnChange).toHaveBeenCalledWith("option2");
  });

  it("should close dropdown after selection with Enter", () => {
    render(
      <CustomSelect
        value="option1"
        options={mockOptions}
        onChange={mockOnChange}
      />
    );

    const button = screen.getByRole("button", { name: /option 1/i });
    fireEvent.click(button);
    expect(screen.getByRole("listbox")).toBeInTheDocument();

    const listbox = screen.getByRole("listbox");
    fireEvent.keyDown(listbox, { key: "Enter", code: "Enter" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("should close dropdown with Escape key", () => {
    render(
      <CustomSelect
        value="option1"
        options={mockOptions}
        onChange={mockOnChange}
      />
    );

    const button = screen.getByRole("button", { name: /option 1/i });
    fireEvent.click(button);
    expect(screen.getByRole("listbox")).toBeInTheDocument();

    const listbox = screen.getByRole("listbox");
    fireEvent.keyDown(listbox, { key: "Escape", code: "Escape" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("should handle Home key to jump to first option", () => {
    render(
      <CustomSelect
        value="option1"
        options={mockOptions}
        onChange={mockOnChange}
      />
    );

    const button = screen.getByRole("button", { name: /option 1/i });
    fireEvent.click(button);

    const listbox = screen.getByRole("listbox");
    const options = screen.getAllByRole("option");

    // Navigate to last option first
    fireEvent.keyDown(listbox, { key: "ArrowDown", code: "ArrowDown" });
    fireEvent.keyDown(listbox, { key: "ArrowDown", code: "ArrowDown" });
    fireEvent.keyDown(listbox, { key: "ArrowDown", code: "ArrowDown" });
    expect(options[3]).toHaveAttribute("aria-selected", "true");

    // Press Home to jump to first
    fireEvent.keyDown(listbox, { key: "Home", code: "Home" });
    expect(options[0]).toHaveAttribute("aria-selected", "true");
    expect(options[3]).toHaveAttribute("aria-selected", "false");
  });

  it("should handle End key to jump to last option", () => {
    render(
      <CustomSelect
        value="option1"
        options={mockOptions}
        onChange={mockOnChange}
      />
    );

    const button = screen.getByRole("button", { name: /option 1/i });
    fireEvent.click(button);

    const listbox = screen.getByRole("listbox");
    const options = screen.getAllByRole("option");

    // Press End to jump to last
    fireEvent.keyDown(listbox, { key: "End", code: "End" });
    expect(options[3]).toHaveAttribute("aria-selected", "true");
    expect(options[0]).toHaveAttribute("aria-selected", "false");
  });
});
