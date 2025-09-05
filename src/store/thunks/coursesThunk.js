import { setCourses, deleteCourse, updateCourse } from "../slices/coursesSlice";
import {
  getCourses,
  createCourse,
  deleteCourseService,
  updateCourseService,
} from "../../services";

export const getCoursesThunk = () => async (dispatch) => {
  try {
    const response = await getCourses(); // Fetch courses via API
    if (response.successful) {
      // Extract 'result' field to get the actual courses data
      dispatch(setCourses(response.result));
    } else {
      console.error("Failed to fetch courses:", response.message);
    }
  } catch (error) {
    console.error("Error fetching courses:", error);
  }
};

export const deleteCourseThunk = (courseId, token) => async (dispatch) => {
  try {
    // Call service to delete the course
    await deleteCourseService(courseId, token);

    // Dispatch Redux action to remove course from store
    dispatch(deleteCourse(courseId));
  } catch (error) {
    console.error("Error deleting course:", error.message);
    alert("Failed to delete course. Please try again.");
  }
};

export const updateCourseThunk = (courseId, token) => async (dispatch) => {
  try {
    // Call service to delete the course
    await updateCourseService(courseId, token);

    // Dispatch Redux action to remove course from store
    dispatch(updateCourse(courseId));
  } catch (error) {
    console.error("Error updating course:", error.message);
    alert("Failed to update course. Please try again.");
  }
};

export const createCourseThunk = (coursedata, token) => async (dispatch) => {
  try {
    const courses = await createCourse(coursedata, token); // Fetch courses from the API
    dispatch(setCourses(courses)); // Save the fetched courses to Redux
  } catch (error) {
    console.error("Error fetching courses:", error);
  }
};
