// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import ErrorPage from "@/app/error";

it("offers retry and a homepage link when a route fails", () => {
  const reset = vi.fn();
  render(<ErrorPage reset={reset} />);
  fireEvent.click(screen.getByRole("button", { name: "Try Again" }));
  expect(reset).toHaveBeenCalledOnce();
  expect(
    screen.getByRole("link", { name: "Go Home" }).getAttribute("href"),
  ).toBe("/");
});
