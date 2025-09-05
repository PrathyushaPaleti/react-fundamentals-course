import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

export const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    setCourses: (state, action) => {
      return action.payload; // Replace the current state with the new courses list
    },
    deleteCourse: (state, action) => {
      const courseId = action.payload; // ID of the course to delete
      return state.filter((course) => course.id !== courseId); // Filter out the deleted course
    },
    saveCourse: (state, action) => {
      state.push(action.payload); // Add the new course to the store
    },
  },
});

// use these actions in your components / thunks
export const { setCourses, saveCourse, deleteCourse } = coursesSlice.actions;

export default coursesSlice.reducer;
