import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import configureStore from "redux-mock-store";
import { Todos } from "./index";

jest.mock("./TodoItem", () => ({
  TodoItem: jest.fn(({ title }) => <div>{title}</div>),
}));
jest.mock("../Loader", () => ({
  Loader: () => <div data-testid="loader">Loading...</div>,
}));

const mockStore = configureStore([]);

describe("Todos Component", () => {
  let store;

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders the Loader when isLoaded is false", () => {
    store = mockStore({
      todos: [],
      isLoaded: false,
    });

    render(
      <Provider store={store}>
        <Todos />
      </Provider>
    );

    expect(screen.getByTestId("loader")).toBeInTheDocument();
    expect(screen.getByText(/loading.../i)).toBeInTheDocument();
  });

  test("renders no TodoItems when todos list is empty and isLoaded is true", () => {
    store = mockStore({
      todos: [],
      isLoaded: true,
    });

    render(
      <Provider store={store}>
        <Todos />
      </Provider>
    );

    expect(screen.queryByText(/loading.../i)).not.toBeInTheDocument();
    expect(screen.queryByText("Test todo")).not.toBeInTheDocument();
  });

  test("renders the correct number of TodoItems when isLoaded is true", () => {
    const mockTodos = [
      { id: 1, title: "First Todo", completed: false },
      { id: 2, title: "Second Todo", completed: true },
    ];

    store = mockStore({
      todos: mockTodos,
      isLoaded: true,
    });

    render(
      <Provider store={store}>
        <Todos />
      </Provider>
    );

    expect(screen.queryByTestId("loader")).not.toBeInTheDocument();
    expect(screen.getByText("First Todo")).toBeInTheDocument();
    expect(screen.getByText("Second Todo")).toBeInTheDocument();

    expect(screen.queryAllByText(/todo/i)).toHaveLength(mockTodos.length);
  });
});
