import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "./index";

describe("Header Component", () => {
  test('should render "Todos" and "Create todo" links with correct navigation paths', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    const todosLink = screen.getByText(/todos/i); // Match "Todos" text
    const createTodoLink = screen.getByText(/create todo/i); // Match "Create todo" text

    expect(todosLink).toBeInTheDocument();
    expect(createTodoLink).toBeInTheDocument();

    expect(todosLink).toHaveAttribute("href", "/todos");
    expect(createTodoLink).toHaveAttribute("href", "/create");
  });
});
