import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { useDispatch } from "react-redux";
import { TodoItem } from "./index";
import { IMPORTANCE } from "../../../contants";
import {
  setChecked,
  setImportance,
  setTitle,
} from "../../../store/slices/todosSlice";
import { deleteTodoThunk, saveTodoThunk } from "../../../store/thunks";
import styles from "./styles.module.css";

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
}));

jest.mock("../../../store/slices/todosSlice", () => ({
  setChecked: jest.fn(),
  setImportance: jest.fn(),
  setTitle: jest.fn(),
}));

jest.mock("../../../store/thunks", () => ({
  deleteTodoThunk: jest.fn(),
  saveTodoThunk: jest.fn(),
}));

jest.mock("../../Loader", () => ({
  Loader: jest.fn(({ className }) => (
    <div className={className}>Loader...</div>
  )),
}));

jest.mock("./styles.module.css", () => ({
  todoItem: "todo-item",
  titleWrapper: "title-wrapper",
  loader: "loader-class",
  title: "title-class",
  done: "done-class",
  importance: "importance-class",
  LOW: "low-class",
  MEDIUM: "medium-class",
  HIGH: "high-class",
  delete: "delete-class",
  saveButton: "save-button-class",
}));

describe("TodoItem Component", () => {
  const todoMock = {
    id: 123,
    title: "Test Todo",
    changed: false,
    completed: false,
    loading: false,
    importance: IMPORTANCE.LOW,
  };

  let dispatchMock;

  beforeEach(() => {
    dispatchMock = jest.fn();
    useDispatch.mockReturnValue(dispatchMock);
    jest.clearAllMocks();
  });

  test("renders the TodoItem correctly", () => {
    render(<TodoItem {...todoMock} />);

    expect(screen.getByText(todoMock.title)).toBeInTheDocument();
    expect(screen.getByText(todoMock.id)).toBeInTheDocument();
    expect(screen.getByText(IMPORTANCE.LOW)).toBeInTheDocument();
    expect(screen.getByRole("checkbox")).not.toBeChecked();
    expect(screen.queryByText("Loader...")).not.toBeInTheDocument();
  });

  test("renders Loader when loading is true", () => {
    render(<TodoItem {...todoMock} loading={true} />);

    expect(screen.getByText("Loader...")).toBeInTheDocument();
  });

  test("renders SAVE button when changed is true", () => {
    render(<TodoItem {...todoMock} changed={true} />);

    const saveButton = screen.getByRole("button", { name: "SAVE" });
    expect(saveButton).toBeInTheDocument();

    fireEvent.click(saveButton);
    expect(dispatchMock).toHaveBeenCalledWith(saveTodoThunk(todoMock));
  });

  test("dispatches setChecked when checkbox is toggled", () => {
    render(<TodoItem {...todoMock} />);

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);

    expect(dispatchMock).toHaveBeenCalledWith(setChecked(todoMock.id));
  });

  test("dispatches setImportance when importance is clicked", () => {
    render(<TodoItem {...todoMock} importance={IMPORTANCE.LOW} />);

    const importanceElement = screen.getByText(IMPORTANCE.LOW);
    fireEvent.click(importanceElement);

    expect(dispatchMock).toHaveBeenCalledWith(
      setImportance({ id: todoMock.id, importance: IMPORTANCE.MEDIUM })
    );
  });

  test("switches to edit mode and saves title change", () => {
    render(<TodoItem {...todoMock} />);

    const titleElement = screen.getByText(todoMock.title);
    fireEvent.click(titleElement);

    const inputElement = screen.getByRole("textbox");
    expect(inputElement).toBeInTheDocument();
    fireEvent.change(inputElement, { target: { value: "Updated Title" } });
    fireEvent.blur(inputElement);

    expect(dispatchMock).toHaveBeenCalledWith(
      setTitle({ id: todoMock.id, title: "Updated Title" })
    );
  });

  test("dispatches deleteTodoThunk when DELETE is clicked", () => {
    render(<TodoItem {...todoMock} />);

    const deleteButton = screen.getByText("DELETE");
    fireEvent.click(deleteButton);

    expect(dispatchMock).toHaveBeenCalledWith(deleteTodoThunk(todoMock));
  });

  test("applies correct classes based on props", () => {
    render(
      <TodoItem {...todoMock} completed={true} importance={IMPORTANCE.HIGH} />
    );

    const titleElement = screen.getByText(todoMock.title);
    expect(titleElement).toHaveClass(styles.done); // Completed class should be applied

    const importanceElement = screen.getByText(IMPORTANCE.HIGH);
    expect(importanceElement).toHaveClass(styles.HIGH); // High importance class should be applied
  });
});
