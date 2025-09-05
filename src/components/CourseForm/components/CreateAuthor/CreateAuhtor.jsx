// // Module 1.
// // You don't need this component for Module 1.

// // Module 2.
// // * Uncomment component code with imports
// // * Use this component for author creation functionality
// // * Pass callback 'onCreateAuthor' from CourseForm.jsx to return author's info {id: string, name: string}

// // Module 3.
// // Remove 'onCreateAuthor' from props => use 'dispatch' and 'saveAuthor' from 'authorsSlice.js' to save new author to the store

// import React from "react";
// import styles from "./styles.module.css";

// // Module 1.
// // You don't need this component for Module 1.

// // Module 2.
// // * Uncomment component code with imports
// // * Use this component for author creation functionality
// // * Pass callback 'onCreateAuthor' from CourseForm.jsx to return author's info {id: string, name: string}

// // Module 3.
// // Remove 'onCreateAuthor' from props => use 'dispatch' and 'saveAuthor' from 'authorsSlice.js' to save new author to the store
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux"; // Dispatch from Redux
import styles from "./styles.module.css";
import { Input, Button } from "../../../../common";
import { getUserRoleSelector } from "../../../../store/selectors";
import { createAuthorThunk } from "../../../../store/thunks/authorsThunk";

export const CreateAuthor = () => {
  const [authorName, setAuthorName] = useState(""); // State for holding the author name
  const dispatch = useDispatch(); // Redux dispatcher
  const token = useSelector(getUserRoleSelector); // Selector to get user role or token

  // Handler to create a new author
  const addNewAuthor = async (e) => {
    e.preventDefault(); // Prevent form submit reload

    // Validate input
    if (!authorName.trim()) {
      alert("Author name cannot be empty.");
      return;
    }

    try {
      // Dispatch the thunk to handle the new author creation
      await dispatch(createAuthorThunk(authorName.trim(), token)); // Pass authorName and token

      // Clear input on successful request
      alert("Author added successfully!");
      setAuthorName("");
    } catch (error) {
      console.error("Error adding author:", error);
      alert("An error occurred while adding the author.");
    }
  };

  return (
    <div className={styles.newAuthorContainer}>
      <h2>Author Name</h2>
      {/* Input Box for Author Name */}
      <Input
        labelText="Author Name"
        placeholder="Input Author Name"
        data-testid="createAuthorInput"
        value={authorName}
        onChange={(e) => setAuthorName(e.target.value)}
      />
      {/* Create Author Button */}
      <Button
        buttonText="CREATE AUTHOR"
        data-testid="createAuthorButton"
        handleClick={addNewAuthor} // Calls the addNewAuthor handler
      />
    </div>
  );
};

export default CreateAuthor;
