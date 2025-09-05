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
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"; // For navigation and retrieving params
import { useDispatch, useSelector } from "react-redux"; // Redux hooks
import styles from "./styles.module.css";
import { getCourseDuration } from "../../helpers";
import { Input, Button } from "../../common";
import {
  createCourseThunk,
  updateCourseThunk,
} from "../../store/thunks/coursesThunk"; // Thunks for creation and updating
import { getAuthorsThunk } from "../../store/thunks/authorsThunk"; // Thunk for creating author
import {
  getAuthorsSelector,
  getCoursesSelector,
  getUserRoleSelector,
  getUserTokenSelector,
} from "../../store/selectors"; // Redux selectors
import { AuthorItem } from "./components";

export const CourseForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { courseId } = useParams(); // Get the courseId from the URL (update mode)
  const userRole = useSelector(getUserRoleSelector); // Get user role from store
  const authorsList = useSelector(getAuthorsSelector); // Get authors list from store
  const coursesList = useSelector(getCoursesSelector); // Get courses list from store
  const token = useSelector(getUserTokenSelector);
  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [courseAuthors, setCourseAuthors] = useState([]);
  const [newAuthorName, setNewAuthorName] = useState("");

  // Initialize form for update mode
  useEffect(() => {
    if (courseId) {
      const selectedCourse = coursesList.find(
        (course) => course.id === courseId
      );
      if (selectedCourse) {
        setTitle(selectedCourse.title);
        setDescription(selectedCourse.description);
        setDuration(selectedCourse.duration);
        setCourseAuthors(selectedCourse.authors);
      } else {
        alert("Course not found!");
        navigate("/courses");
      }
    }
  }, [courseId, coursesList, navigate]);

  // Redirect non-ADMIN users
  useEffect(() => {
    if (userRole !== "admin") {
      alert("Only ADMIN users can access this page.");
      navigate("/courses");
    }
  }, [userRole, navigate]);

  // Handle creating or updating a course
  const handleCreateOrUpdateCourse = async () => {
    if (
      !title.trim() ||
      !description.trim() ||
      !duration ||
      courseAuthors.length === 0
    ) {
      alert(
        "All fields are required, and at least one author must be selected."
      );
      return;
    }

    const courseData = {
      title,
      description,
      duration: parseInt(duration, 10),
      authors: courseAuthors,
    };

    try {
      if (courseId) {
        // Update Mode
        await dispatch(
          updateCourseThunk({ id: courseId, ...courseData }, token)
        );
        alert("Course updated successfully!");
      } else {
        // Create Mode
        await dispatch(createCourseThunk(courseData, token));
        alert("Course created successfully!");
      }

      navigate("/courses"); // Redirect to courses page after success
    } catch (error) {
      console.error("Error creating/updating course:", error.message);
      alert("An error occurred. Please try again.");
    }
  };

  // Handle creating a new author
  const handleCreateAuthor = async () => {
    if (!newAuthorName.trim()) {
      alert("Author name cannot be empty.");
      return;
    }

    try {
      await dispatch(getAuthorsThunk({ name: newAuthorName.trim() }));
      setNewAuthorName(""); // Clear input field after success
      alert("Author created successfully!");
    } catch (error) {
      console.error("Error creating author:", error.message);
      alert("An error occurred while creating the author. Please try again.");
    }
  };

  // Add an author to the course
  const handleAddCourseAuthor = (authorId) => {
    if (!courseAuthors.includes(authorId)) {
      setCourseAuthors([...courseAuthors, authorId]);
    }
  };

  // Remove an author from the course
  const handleRemoveCourseAuthor = (authorId) => {
    setCourseAuthors(courseAuthors.filter((id) => id !== authorId));
  };

  return (
    <div className={styles.container}>
      <h2>{courseId ? "Update Course" : "Create Course"}</h2>
      <form className={styles.form}>
        {/* Title */}
        <Input
          labelText="Title"
          placeholderText="Enter the course title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Description */}
        <label>
          Description
          <textarea
            className={styles.description}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <div className={styles.infoWrapper}>
          <div>
            {/* Duration */}
            <div className={styles.duration}>
              <Input
                labelText="Duration"
                placeholderText="Enter duration in minutes"
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
              <p>Duration: {getCourseDuration(duration)}</p>
            </div>

            {/* Create Author */}
            <h2>Create Author</h2>
            <div className={styles.createAuthor}>
              <Input
                placeholderText="Author's name"
                value={newAuthorName}
                onChange={(e) => setNewAuthorName(e.target.value)}
              />
              <Button
                buttonText="Add Author"
                handleClick={handleCreateAuthor}
              />
            </div>

            {/* Available Authors */}
            <h3>Available Authors</h3>
            <div className={styles.authorsContainer}>
              {authorsList.map((author) => (
                <AuthorItem
                  key={author.id}
                  authorName={author.name}
                  handleClick={() => handleAddCourseAuthor(author.id)}
                />
              ))}
            </div>
          </div>

          {/* Course Authors */}
          <h3>Course Authors</h3>
          <div className={styles.courseAuthorsContainer}>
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
              <p>Course authors list is empty</p>
            )}
          </div>
        </div>
      </form>

      {/* Buttons */}
      <div className={styles.buttonsContainer}>
        <Button handleClick={() => navigate("/courses")} buttonText="Cancel" />
        <Button
          handleClick={handleCreateOrUpdateCourse}
          buttonText={courseId ? "Update Course" : "Create Course"}
        />
      </div>
    </div>
  );
};

export default CourseForm;
