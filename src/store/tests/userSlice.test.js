import { userSlice } from "../slices/userSlice";
import { LocalStorageUtil } from "../../utils/LocalStorage";

jest.mock("../../utils/LocalStorage", () => ({
  LocalStorageUtil: {
    getItem: jest.fn(),
  },
}));

describe("userSlice", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("initial state", () => {
    it("should initialize token from LocalStorageUtil", () => {
      LocalStorageUtil.getItem.mockReturnValue("mock-token");
      const initialState = userSlice.getInitialState();

      expect(LocalStorageUtil.getItem).toHaveBeenCalledWith("token");
      expect(initialState).toEqual({ token: "mock-token" });
    });

    it("should default to null token if LocalStorageUtil returns null", () => {
      LocalStorageUtil.getItem.mockReturnValue(null);
      const initialState = userSlice.getInitialState();

      expect(LocalStorageUtil.getItem).toHaveBeenCalledWith("token");
      expect(initialState).toEqual({ token: null });
    });
  });

  describe("reducers", () => {
    it("should handle setToken action", () => {
      const prevState = { token: null };
      const action = userSlice.actions.setToken("new-token");
      const newState = userSlice.reducer(prevState, action);

      expect(newState).toEqual({ token: "new-token" });
    });
  });

  describe("actions", () => {
    it("should create setToken action with correct payload", () => {
      const action = userSlice.actions.setToken("mock-token");

      expect(action).toEqual({
        type: "todos/setToken",
        payload: "mock-token",
      });
    });
  });
});
