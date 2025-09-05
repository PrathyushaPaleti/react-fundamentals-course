import { setUserData } from "../slices/userSlice"; // Import setUserData action
import { login } from "../../services"; // Import login API call

export const getUserThunk = (credentials) => async (dispatch) => {
  try {
    // Call the login function to fetch user data
    const data = await login(credentials);

    if (data.successful) {
      // Extract token and user details from the response
      const fullToken = data.result; // Full Bearer token
      const token = fullToken.split(" ")[1]; // Remove the "Bearer " prefix

      // Dispatch setUserData to save user info into Redux store
      dispatch(
        setUserData({
          name: data.user.name,
          email: data.user.email,
          token: token,
        })
      );

      // Save token to localStorage for persistence
      localStorage.setItem("token", token);
      localStorage.setItem("userName", data.user.name); // Optional
    } else {
      throw new Error(data.message || "Login failed. Please try again.");
    }
  } catch (error) {
    throw new Error(error.message || "An error occurred while logging in.");
  }
};
