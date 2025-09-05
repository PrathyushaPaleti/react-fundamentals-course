import { setAuthors } from "../slices/authorsSlice";
import { getAuthors } from "../../services";

export const createAuthorThunk = () => async (dispatch) => {
  try {
    const response = await getAuthors();
    if (response.successful) {
      dispatch(setAuthors(response.result));
    } else {
      console.error("Failed to fetch courses:", response.message);
    }
  } catch (error) {
    console.error("Error fetching details", error);
  }
};

// export const getAuthorsThunk = () => {};
