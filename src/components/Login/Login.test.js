import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import configureStore from "redux-mock-store";
import { MemoryRouter } from "react-router-dom";
import { Login } from "./index";
import { setToken } from "../../store/slices/userSlice";
import { LocalStorageUtil } from "../../utils/LocalStorage";

jest.mock("../../utils/localStorage");
jest.mock("../../store/slices/userSlice", () => ({
  setToken: jest.fn(),
}));

const mockStore = configureStore([]);

jest.mock("react-router-dom", () => {
  const actualReactRouterDom = jest.requireActual("react-router-dom");
  return {
    ...actualReactRouterDom,
    useNavigate: () => jest.fn(),
  };
});

describe("Login Component", () => {
  let store;
  let navigateMock;

  beforeEach(() => {
    store = mockStore({});
    navigateMock = jest.fn();
    jest.clearAllMocks();

    jest
      .spyOn(require("react-router-dom"), "useNavigate")
      .mockReturnValue(navigateMock);
  });
  test("renders the login form with input fields and a submit button", () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </Provider>
    );

    expect(screen.getByRole("heading", { name: /login/i })).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText(/any username with length > 2/i)
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/any password with length > 2/i)
    ).toBeInTheDocument();

    expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
  });

  test("shows validation error when username and password are too short", () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </Provider>
    );

    const usernameInput = screen.getByPlaceholderText(
      /any username with length > 2/i
    );
    const passwordInput = screen.getByPlaceholderText(
      /any password with length > 2/i
    );
    const submitButton = screen.getByRole("button", { name: /submit/i });

    fireEvent.change(usernameInput, { target: { value: "a" } });
    fireEvent.change(passwordInput, { target: { value: "p" } });

    fireEvent.click(submitButton);

    expect(screen.getByText(/min length: 2/i)).toBeInTheDocument();
  });

  test("stores token in localStorage, dispatches setToken, and navigates on valid form submission", () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </Provider>
    );

    const usernameInput = screen.getByPlaceholderText(
      /any username with length > 2/i
    );
    const passwordInput = screen.getByPlaceholderText(
      /any password with length > 2/i
    );
    const submitButton = screen.getByRole("button", { name: /submit/i });

    fireEvent.change(usernameInput, { target: { value: "validUser" } });
    fireEvent.change(passwordInput, { target: { value: "validPassword" } });

    fireEvent.click(submitButton);

    const expectedToken = JSON.stringify({
      login: "validUser",
      password: "validPassword",
    });
    expect(LocalStorageUtil.setItem).toHaveBeenCalledWith(
      "token",
      expectedToken
    );

    expect(setToken).toHaveBeenCalledWith(expectedToken);

    expect(navigateMock).toHaveBeenCalledWith("/todos");
  });

  test("does not navigate or dispatch action on invalid form submission", () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Login />
        </MemoryRouter>
      </Provider>
    );

    const usernameInput = screen.getByPlaceholderText(
      /any username with length > 2/i
    );
    const passwordInput = screen.getByPlaceholderText(
      /any password with length > 2/i
    );
    const submitButton = screen.getByRole("button", { name: /submit/i });

    fireEvent.change(usernameInput, { target: { value: "" } });
    fireEvent.change(passwordInput, { target: { value: "" } });

    fireEvent.click(submitButton);

    expect(LocalStorageUtil.setItem).not.toHaveBeenCalled();

    expect(setToken).not.toHaveBeenCalled();

    expect(navigateMock).not.toHaveBeenCalled();
  });
});
