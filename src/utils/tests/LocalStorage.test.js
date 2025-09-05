import { LocalStorageUtil } from "../LocalStorage";

describe("LocalStorageUtil", () => {
  beforeEach(() => {
    // Clear mocks before every test
    jest.clearAllMocks();
    // Mock localStorage methods
    Storage.prototype.setItem = jest.fn();
    Storage.prototype.getItem = jest.fn();
    Storage.prototype.removeItem = jest.fn();
    Storage.prototype.clear = jest.fn();
  });

  describe("setItem", () => {
    it("should call localStorage.setItem with the correct key and value", () => {
      LocalStorageUtil.setItem("testKey", "testValue");
      expect(localStorage.setItem).toHaveBeenCalledWith("testKey", "testValue");
    });

    it("should handle errors when localStorage.setItem throws", () => {
      jest.spyOn(console, "error").mockImplementation(() => {});
      localStorage.setItem.mockImplementation(() => {
        throw new Error("setItem error");
      });

      LocalStorageUtil.setItem("testKey", "testValue");

      expect(console.error).toHaveBeenCalledWith(
        "Error saving to localStorage",
        expect.any(Error)
      );
    });
  });

  describe("getItem", () => {
    it("should call localStorage.getItem with the correct key", () => {
      localStorage.getItem.mockReturnValue("testValue");

      const result = LocalStorageUtil.getItem("testKey");

      expect(localStorage.getItem).toHaveBeenCalledWith("testKey");
      expect(result).toBe("testValue");
    });

    it("should handle errors when localStorage.getItem throws", () => {
      jest.spyOn(console, "error").mockImplementation(() => {});
      localStorage.getItem.mockImplementation(() => {
        throw new Error("getItem error");
      });

      const result = LocalStorageUtil.getItem("testKey");

      expect(console.error).toHaveBeenCalledWith(
        "Error getting data from localStorage",
        expect.any(Error)
      );
      expect(result).toBeNull();
    });
  });

  describe("removeItem", () => {
    it("should call localStorage.removeItem with the correct key", () => {
      LocalStorageUtil.removeItem("testKey");
      expect(localStorage.removeItem).toHaveBeenCalledWith("testKey");
    });

    it("should handle errors when localStorage.removeItem throws", () => {
      jest.spyOn(console, "error").mockImplementation(() => {});
      localStorage.removeItem.mockImplementation(() => {
        throw new Error("removeItem error");
      });

      LocalStorageUtil.removeItem("testKey");

      expect(console.error).toHaveBeenCalledWith(
        "Error removing data from localStorage",
        expect.any(Error)
      );
    });
  });

  describe("clear", () => {
    it("should call localStorage.clear", () => {
      LocalStorageUtil.clear();
      expect(localStorage.clear).toHaveBeenCalled();
    });

    it("should handle errors when localStorage.clear throws", () => {
      jest.spyOn(console, "error").mockImplementation(() => {});
      localStorage.clear.mockImplementation(() => {
        throw new Error("clear error");
      });

      LocalStorageUtil.clear();

      expect(console.error).toHaveBeenCalledWith(
        "Error clearing localStorage",
        expect.any(Error)
      );
    });
  });
});
