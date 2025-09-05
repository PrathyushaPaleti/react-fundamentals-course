import { setAuthors } from "../slices/authorsSlice";
import { createAuthor, getAuthors } from "../../services";

export const getAuthorsThunk = () => async (dispatch) => {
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

export const createAuthorThunk = () => async (dispatch) => {
  try {
    const authors = await createAuthor(); // Fetch authors from the API
    dispatch(setAuthors(authors)); // Save the fetched authors to Redux
  } catch (error) {
    console.error("Error fetching authors:", error);
  }
};

// export const getAuthorsThunk = () => {};
