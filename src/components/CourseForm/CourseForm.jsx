// // Module 1. You don't need to do anything with this component (we had to comment this component for 1st module tests)

// // Module 2.
// // * uncomment this component (ctrl + a => ctrl + /)
// // * add functionality to create new course with:
// //   ** title
// //   ** description
// //   ** duration (user enters in minutes, you should map in format «hh:mm»)
// //   ** existing authors (use 'authorsList' prop)
// //   ** new created author (create field and button, update 'authorsList')
// //   ** user should be able to remove author from the course
// //   ** add validation to the fields
// //   ** add new course to the 'coursesList' and navigate to the '/courses' page => new course should be in the courses list
// // ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#add-new-course

// // Module 3.
// // * remove props - authorsList, createCourse, createAuthor
// // * use selector from store/selectors.js to get authorsList from store
// // * save new course to the store. Use action 'saveCourse' from 'src/store/slices/coursesSlice'
// // * save new author to the store. Use action 'saveAuthor' from 'src/store/slices/authorsSlice'
// // ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-3/home-task/components#add-new-course

// // Module 4.
// // * render this component only for ADMIN user
// // * in this module you should separate functionality for this component:
// //   ** create mode:
// //     * form for the course creation should be opened by 'courses/add' route by 'ADD NEW COURSE' button click (as before)
// //     * make a request to save new course
// //     * use 'createCourse' service from 'src/services.js' and 'createCourseThunk' thunk from 'src/store/thinks/coursesThunk.js'
// //     * use 'createAuthor ' service from 'src/services.js' and 'createAuthorThunk' thunk from 'src/store/thinks/authorsThunk.js'
// //     * save new course to the store after success response
// // ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-4/home-task/components#add-new-course
// //   ** update mode:
// //     * form should be opened by route '/courses/update/:courseId' route by 'update' button click
// //     * appropriate forms field should be prefilled with course's info
// //     * user should have ability to modify course information in the fields and change authors list
// //     * make a request to save updated course
// //     * use 'updateCourseService' from 'src/services.js' and 'updateCourseThunk' thunk from 'src/store/thinks/coursesThunk.js'
// //     save updated course to the store after success response.
// // ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-4/home-task/components#update-course

// // Module 5:
// // * proposed cases for unit tests:
// //   ** CourseForm should show authors lists (all and course authors).
// //   **  CourseForm 'Create author' button click should call dispatch.
// //   **  CourseForm 'Add author' button click should add an author to the course authors list.
// //   **  CourseForm 'Delete author' button click should delete an author from the course list.
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux"; // Import useSelector and useDispatch from redux
import { useNavigate } from "react-router-dom"; // For navigation
import { Input, Button } from "../../common"; // Reuse Input and Button components
import { getAuthorsSelector } from "../../store/selectors"; // Selector for authorsList
import { saveCourse } from "../../store/slices/coursesSlice"; // Action to save a new course
import { saveAuthor } from "../../store/slices/authorsSlice"; // Action to save a new author
import { AuthorItem } from "./components"; // Components used within CourseForm
import { getCourseDuration } from "../../helpers"; // Utility to format duration
import styles from "./styles.module.css";

export const CourseForm = () => {
  const dispatch = useDispatch(); // Dispatch Redux actions
  const navigate = useNavigate(); // Navigate to different routes

  // Form state for course fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [courseAuthors, setCourseAuthors] = useState([]); // List of authors for the course
  const [newAuthorName, setNewAuthorName] = useState(""); // New author name for CreateAuthor

  // Fetch authorsList from Redux store using selector
  const authorsList = useSelector(getAuthorsSelector);

  // Save a new course to the Redux store
  const handleCreateCourse = () => {
    if (!title || !description || !duration || courseAuthors.length === 0) {
      alert(
        "All fields are required and at least one author must be selected."
      );
      return;
    }

    const newCourse = {
      id: Date.now().toString(), // Use a unique ID for the new course
      title,
      description,
      duration: parseInt(duration, 10),
      authors: courseAuthors,
      creationDate: new Date().toLocaleDateString(), // Use the current date
    };

    // Dispatch action to save the course
    dispatch(saveCourse(newCourse));

    // Redirect to the courses page
    navigate("/courses");
  };

  // Add a new author to the Redux store
  const handleCreateAuthor = () => {
    if (!newAuthorName.trim()) {
      alert("Author name cannot be empty.");
      return;
    }

    const newAuthor = {
      id: Date.now().toString(), // Use a unique ID for the new author
      name: newAuthorName.trim(),
    };

    // Dispatch action to save the author
    dispatch(saveAuthor(newAuthor));
    setNewAuthorName(""); // Clear the input field
  };

  // Handle adding an author to the course
  const handleAddCourseAuthor = (authorId) => {
    if (!courseAuthors.includes(authorId)) {
      setCourseAuthors([...courseAuthors, authorId]);
    }
  };

  // Handle removing an author from the course
  const handleRemoveCourseAuthor = (authorId) => {
    setCourseAuthors(courseAuthors.filter((id) => id !== authorId));
  };

  return (
    <div className={styles.container}>
      <h2>Course Create Page</h2>
      <form className={styles.form}>
        {/* Title Input */}
        <Input
          labelText="Title"
          placeholderText="Enter the title"
          data-testid="titleInput"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Description Input */}
        <label>
          Description
          <textarea
            className={styles.description}
            data-testid="descriptionTextArea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <div className={styles.infoWrapper}>
          <div>
            {/* Duration Input */}
            <div className={styles.duration}>
              <Input
                labelText="Duration"
                placeholderText="Enter the duration in minutes"
                data-testid="durationInput"
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
              <p>Duration: {getCourseDuration(duration)}</p>
            </div>

            {/* Authors Section */}
            <h2>Authors</h2>
            <div className={styles.createAuthor}>
              <Input
                placeholderText="Author Name"
                value={newAuthorName}
                onChange={(e) => setNewAuthorName(e.target.value)}
              />
              <Button
                buttonText="Add Author"
                handleClick={handleCreateAuthor}
              />
            </div>

            {/* Display List of All Available Authors */}
            <div className={styles.authorsContainer}>
              <h3>Available Authors</h3>
              {authorsList.map((author) => (
                <AuthorItem
                  key={author.id}
                  authorName={author.name}
                  handleClick={() => handleAddCourseAuthor(author.id)}
                />
              ))}
            </div>
          </div>

          {/* Display Course Authors */}
          <div className={styles.courseAuthorsContainer}>
            <h2>Course Authors</h2>
            {courseAuthors.length > 0 ? (
              courseAuthors.map((authorId) => {
                const author = authorsList.find(
                  (author) => author.id === authorId
                );
                return (
                  <AuthorItem
                    key={author.id}
                    authorName={author.name}
                    handleClick={() => handleRemoveCourseAuthor(author.id)}
                  />
                );
              })
            ) : (
              <p className={styles.notification}>List is empty</p>
            )}
          </div>
        </div>
      </form>

      {/* Buttons Section */}
      <div className={styles.buttonsContainer}>
        <Button
          buttonText="Cancel"
          handleClick={() => navigate("/courses")} // Navigate back to courses page
        />
        <Button
          buttonText="CREATE COURSE"
          data-testid="createCourseButton"
          handleClick={handleCreateCourse} // Save the course
        />
      </div>
    </div>
  );
};

export default CourseForm;
