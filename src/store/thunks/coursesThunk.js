import { setCourses } from "../slices/coursesSlice";
import { getCourses } from "../../services";

export const createCourseThunk = () => async (dispatch) => {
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
