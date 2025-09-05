import React from "react";
import { render } from "@testing-library/react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { ProtectedRoute } from "./index";
import { getTokenSelector } from "../../store/selectors";

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
}));

jest.mock("../../store/selectors", () => ({
  getTokenSelector: jest.fn(),
}));

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  Navigate: jest.fn(() => <div>Redirecting to login</div>),
}));

describe("ProtectedRoute Component", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders children when token exists", () => {
    const mockToken = "validToken";

    useSelector.mockImplementation((selector) => {
      if (selector === getTokenSelector) {
        return mockToken;
      }
      return null;
    });

    const { getByText } = render(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>
    );
    expect(getByText("Protected Content")).toBeInTheDocument();

    expect(Navigate).not.toHaveBeenCalled();
  });

  test("redirects to login when token does not exist", () => {
    useSelector.mockImplementation((selector) => {
      if (selector === getTokenSelector) {
        return null;
      }
      return null;
    });

    const { getByText } = render(
      <ProtectedRoute>
        <div>Protected Content</div>
      </ProtectedRoute>
    );

    expect(getByText("Redirecting to login")).toBeInTheDocument();

    expect(Navigate).toHaveBeenCalledWith({ to: "/login" }, {});
  });
});
