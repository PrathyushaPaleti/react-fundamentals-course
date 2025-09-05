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
import { useDispatch } from "react-redux"; // Dispatch from Redux
import styles from "./styles.module.css";
import { Input, Button } from "../../../../common";
import { saveAuthor } from "../../../../store/slices/authorsSlice"; // Import saveAuthor action

export const CreateAuthor = () => {
  const [authorName, setAuthorName] = useState("");
  const dispatch = useDispatch(); // Redux dispatcher to update the store

  // Handle adding a new author
  const addNewAuthor = async (e) => {
    e.preventDefault(); // Prevent page reload on form submit

    if (!authorName.trim()) {
      alert("Author name cannot be empty.");
      return;
    }

    // Prepare the author object
    const newAuthor = {
      id: Date.now().toString(), // Use a timestamp as a unique ID
      name: authorName.trim(),
    };

    try {
      // Dispatch the saveAuthor action to save the author in the Redux store
      dispatch(saveAuthor(newAuthor));

      // Optionally, make a backend API call here if needed
      const body = {
        authorName: newAuthor.name,
      };
      const res = await fetch("http://localhost:4000/authors/add", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authorization: localStorage.getItem("token"),
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (data.successful) {
        alert("Author added successfully!");
        setAuthorName(""); // Clear the input field
      } else {
        alert("Failed to add author. Try again.");
      }
    } catch (error) {
      console.error("Error adding author:", error);
      alert("An error occurred while adding the author.");
    }
  };

  return (
    <div className={styles.newAuthorContainer}>
      <h2>Author Name</h2>
      {/* Reuse Input component with data-testid attribute */}
      <Input
        labelText="Author Name"
        placeholder="Input Text"
        data-testid="createAuthorInput"
        value={authorName}
        onChange={(e) => setAuthorName(e.target.value)} // Update authorName on input change
      />
      {/* Reuse Button component with data-testid attribute */}
      <Button
        buttonText="CREATE AUTHOR"
        data-testid="createAuthorButton"
        handleClick={addNewAuthor} // Call addNewAuthor on click
      />
    </div>
  );
};

export default CreateAuthor;
