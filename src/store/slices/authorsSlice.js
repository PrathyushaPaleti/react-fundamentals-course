import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

export const authorsSlice = createSlice({
  name: "authors",
  initialState,
  reducers: {
    setAuthors: (state, action) => {
      return action.payload; // Replace the state with the new authors list
    },
    saveCourse: (state, action) => {
      state.push(action.payload); // Add the new course to the store
    },
  },
});

// use these actions in your components / thunks
export const { setAuthors, saveAuthor } = authorsSlice.actions;

export default authorsSlice.reducer;
