import { setUserData } from "../slices/userSlice"; // Import setUserData action
import { getCurrentUser, login, logout } from "../../services"; // Import login API call

export const getUserThunk = (credentials) => async (dispatch) => {
  try {
    const data = await login(credentials); // Call the login API

    if (data.successful) {
      const fullToken = data.result; // Token returned by the API
      const token1 = fullToken.split(" ")[1]; // Extract token without "Bearer"

      // Save token to localStorage
      localStorage.setItem("token", token1);
      const token = localStorage.getItem("token"); // Retrieve the token from localStorage

      if (!token1) {
        throw new Error("No authorization token found");
      }

      // Fetch the current user's data using the token
      const userData = await getCurrentUser(token); // Pass the token to the service
      const user = userData.result;
      localStorage.setItem("userName", user.name);
      localStorage.setItem("role", user.role);
      // Dispatch the setUserData action to store the user's data in Redux
      dispatch(
        setUserData({
          name: user.name,
          email: user.email,
          role: user.role || "USER", // Default role if not provided
          token: token, // Token from login
        })
      );
    }
  } catch (error) {
    console.error("Error fetching user data:", error.message);
    // Additional handling like redirect to '/login' can be added if needed
  }
};

export const logoutThunk = () => async (dispatch) => {
  try {
    await logout(); // Call the logout API/service to invalidate server-side session
    dispatch({ type: "USER_LOGOUT_SUCCESS" }); // Dispatch a Redux action for successful logout
  } catch (error) {
    console.error("Logout failed:", error);
    dispatch({ type: "USER_LOGOUT_FAILURE", error }); // Dispatch a Redux action for failed logout
  }
};
