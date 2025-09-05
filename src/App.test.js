import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { useDispatch } from "react-redux";
import App from "./App";
import { getTodosThunk } from "./store/thunks";
import { getIsLoadedSelector, getTokenSelector } from "./store/selectors";

jest.mock("./store/thunks", () => ({
  getTodosThunk: jest.fn(),
}));

jest.mock("./store/selectors", () => ({
  getIsLoadedSelector: jest.fn(),
  getTokenSelector: jest.fn(),
}));

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

jest.mock("./App.module.css", () => ({
  content: "content-classname",
}));

jest.mock("./components/Header", () => ({
  Header: jest.fn(() => <header>Mock Header</header>),
}));

jest.mock("./components/Todos", () => ({
  Todos: jest.fn(() => <div>Mock Todos</div>),
}));

jest.mock("./components/CreateTodo", () => ({
  CreateTodo: jest.fn(() => <div>Mock CreateTodo</div>),
}));

jest.mock("./components/Login", () => ({
  Login: jest.fn(() => <div>Mock Login</div>),
}));

jest.mock("./components/ProtectedRoute", () => ({
  ProtectedRoute: jest.fn(({ children }) => <>{children}</>),
}));

describe("App Component", () => {
  let dispatchMock;

  beforeEach(() => {
    dispatchMock = jest.fn();
    useDispatch.mockReturnValue(dispatchMock);
    jest.clearAllMocks();
  });

  test("renders Header component", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText("Mock Header")).toBeInTheDocument();
  });

  test("dispatches getTodosThunk when token is present and isLoaded is false", () => {
    getTokenSelector.mockReturnValue("mock-token");
    getIsLoadedSelector.mockReturnValue(false);

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(dispatchMock).toHaveBeenCalledWith(getTodosThunk());
  });

  test("does not dispatch getTodosThunk when token is absent or isLoaded is true", () => {
    getTokenSelector.mockReturnValue(null); // Case 1: No token
    getIsLoadedSelector.mockReturnValue(false);

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(dispatchMock).not.toHaveBeenCalled();

    jest.clearAllMocks();

    getTokenSelector.mockReturnValue("mock-token"); // Case 2: Already loaded
    getIsLoadedSelector.mockReturnValue(true);

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(dispatchMock).not.toHaveBeenCalled();
  });

  test("renders ProtectedRoute and Todos component for /todos route", () => {
    render(
      <MemoryRouter initialEntries={["/todos"]}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText("Mock Todos")).toBeInTheDocument();
  });

  test("renders ProtectedRoute and CreateTodo component for /create route", () => {
    render(
      <MemoryRouter initialEntries={["/create"]}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText("Mock CreateTodo")).toBeInTheDocument();
  });

  test("renders Login component for /login route", () => {
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText("Mock Login")).toBeInTheDocument();
  });

  test("renders ProtectedRoute and Todos component for / route", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByText("Mock Todos")).toBeInTheDocument();
  });

  test("applies CSS class to content wrapper", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    const contentWrapper = screen.getByRole("banner").nextSibling; // The div after the Header
    expect(contentWrapper).toHaveClass("content-classname");
  });
});
