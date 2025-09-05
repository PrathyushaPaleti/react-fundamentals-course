import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: localStorage.getItem("userName") || "", // Retrieve persisted name
  email: localStorage.getItem("userEmail") || "", // Retrieve persisted email
  role: localStorage.getItem("userRole") || "", // Retrieve persisted role
  token: localStorage.getItem("token") || "", // Retrieve persisted token
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
      state.role = action.payload.role;
      state.token = action.payload.token;

      // Save Redux state to localStorage for persistence
      localStorage.setItem("userName", action.payload.name);
      localStorage.setItem("userEmail", action.payload.email);
      localStorage.setItem("userRole", action.payload.role);
      localStorage.setItem("token", action.payload.token);
    },
    removeUserData: (state) => {
      // Clear Redux state (on logout)
      state.name = "";
      state.email = "";
      state.role = "";
      state.token = "";

      // Clear localStorage
      localStorage.removeItem("userName");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userRole");
      localStorage.removeItem("token");
    },
  },
});

export const { setUserData, removeUserData } = userSlice.actions;

export default userSlice.reducer;
