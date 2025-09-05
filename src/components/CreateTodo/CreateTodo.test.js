import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { CreateTodo } from "./index";
import { addTodoThunk } from "../../store/thunks";
import { getIsLoadedSelector, getTodosSelector } from "../../store/selectors";
import { IMPORTANCE } from "../../contants";
import { createTodoId } from "../../utils/createTodoId";

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

jest.mock("react-router-dom", () => ({
  useNavigate: jest.fn(),
}));

jest.mock("../../store/thunks", () => ({
  addTodoThunk: jest.fn(),
}));

jest.mock("../../store/selectors", () => ({
  getIsLoadedSelector: jest.fn(),
  getTodosSelector: jest.fn(),
}));

jest.mock("../../utils/createTodoId", () => ({
  createTodoId: jest.fn(),
}));

jest.mock("../Loader", () => ({
  Loader: () => <div>Mock Loader</div>,
}));

describe("CreateTodo Component", () => {
  let dispatchMock;
  let navigateMock;

  beforeEach(() => {
    dispatchMock = jest.fn();
    navigateMock = jest.fn();

    useDispatch.mockReturnValue(dispatchMock);
    useNavigate.mockReturnValue(navigateMock);
    getTodosSelector.mockReturnValue([]);
    createTodoId.mockReturnValue(1);
    jest.clearAllMocks();
  });

  test("renders the Loader when isLoaded is false", () => {
    getIsLoadedSelector.mockReturnValue(false);

    render(<CreateTodo />);

    expect(screen.getByText("Mock Loader")).toBeInTheDocument();
  });

  test("renders the form when isLoaded is true", () => {
    getIsLoadedSelector.mockReturnValue(true);

    render(<CreateTodo />);

    expect(screen.getByText("Create Todo")).toBeInTheDocument();
    expect(screen.getByLabelText("Title:")).toBeInTheDocument();
    expect(screen.getByLabelText("Importance:")).toBeInTheDocument();
    expect(screen.getByLabelText("Completed:")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Add Todo" })
    ).toBeInTheDocument();
  });

  test("disables the submit button when title length is less than 10", () => {
    getIsLoadedSelector.mockReturnValue(true);

    render(<CreateTodo />);

    const button = screen.getByRole("button", { name: "Add Todo" });

    expect(button).toBeDisabled();

    const titleInput = screen.getByLabelText("Title:");
    fireEvent.change(titleInput, { target: { value: "Too short" } });

    expect(button).toBeDisabled();
  });

  test("enables the submit button when title length is 10 or more", () => {
    getIsLoadedSelector.mockReturnValue(true);

    render(<CreateTodo />);

    const button = screen.getByRole("button", { name: "Add Todo" });

    const titleInput = screen.getByLabelText("Title:");
    fireEvent.change(titleInput, { target: { value: "Long enough title" } });

    expect(button).not.toBeDisabled();
  });

  test("updates state when inputs change", () => {
    getIsLoadedSelector.mockReturnValue(true);

    render(<CreateTodo />);

    const titleInput = screen.getByLabelText("Title:");
    fireEvent.change(titleInput, { target: { value: "My new title" } });
    expect(titleInput).toHaveValue("My new title");

    const importanceSelect = screen.getByLabelText("Importance:");
    fireEvent.change(importanceSelect, { target: { value: IMPORTANCE.HIGH } });
    expect(importanceSelect).toHaveValue(IMPORTANCE.HIGH);

    const completedCheckbox = screen.getByLabelText("Completed:");
    fireEvent.click(completedCheckbox);
    expect(completedCheckbox).toBeChecked();
  });

  test("submits the form and dispatches addTodoThunk", async () => {
    getIsLoadedSelector.mockReturnValue(true);

    render(<CreateTodo />);

    const titleInput = screen.getByLabelText("Title:");
    const importanceSelect = screen.getByLabelText("Importance:");
    const completedCheckbox = screen.getByLabelText("Completed:");
    const button = screen.getByRole("button", { name: "Add Todo" });

    // Fill out the form
    fireEvent.change(titleInput, { target: { value: "Valid Todo Title" } });
    fireEvent.change(importanceSelect, { target: { value: IMPORTANCE.HIGH } });
    fireEvent.click(completedCheckbox);

    // Submit the form
    fireEvent.click(button);

    await waitFor(() => {
      const expectedTodo = {
        title: "Valid Todo Title",
        importance: IMPORTANCE.HIGH,
        completed: true,
        id: 1, // Returned by createTodoId mock
      };
      expect(dispatchMock).toHaveBeenCalledWith(addTodoThunk(expectedTodo));
      expect(navigateMock).toHaveBeenCalledWith("/");
    });
  });
});
