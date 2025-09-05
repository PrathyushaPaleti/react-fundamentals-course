import React from "react";
import { render } from "@testing-library/react";
import { Loader } from "./index";

jest.mock("./styles.module.css", () => ({
  loader: "loader-default-class",
}));

describe("Loader Component", () => {
  test("renders with the default loader class", () => {
    const { container } = render(<Loader />);

    expect(container.firstChild).toHaveClass("loader-default-class");
  });

  test("renders with additional className when provided", () => {
    const customClass = "custom-class";
    const { container } = render(<Loader className={customClass} />);

    expect(container.firstChild).toHaveClass("loader-default-class");
    expect(container.firstChild).toHaveClass("custom-class");
  });

  test("does not render invalid classes when no className provided", () => {
    const { container } = render(<Loader />);

    expect(container.firstChild).toHaveClass("loader-default-class");
    expect(container.firstChild).not.toHaveClass("custom-class");
  });

  test("renders with proper HTML structure", () => {
    const { container } = render(<Loader />);

    expect(container.firstChild.tagName).toBe("DIV");
  });
});
