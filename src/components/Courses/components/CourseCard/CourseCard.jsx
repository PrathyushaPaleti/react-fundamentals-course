// Module 1.
// * figma link: https://www.figma.com/file/m0N0SGLclqUEGR6TUNvyn9/Angular-Fundamentals?type=design&node-id=2905-67147&t=gTZjFcI0d4hheNiz-0
// * render this component inside 'Courses' component
// * this component should display single course info:
//   ** title;
//   ** description;
//   ** authors list. Authors' names should be displayed on the one line, add '...' if authors' names do not fit on one line.
//   ** duration (format: hh:mm + 'hours'). Create function 'src/helpers/getCourseDuration.js' for duration mapping;
//   ** creation date (format: dd.mm.yyyy). Create function 'src/helpers/formatCreationDate.js' for date formatting;
//   ** show course button. Render 'CourseInfo' component with course's data instead of 'Courses' component
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-1/home-task/components#coursecard-component
// * find course's authors in the 'authorsList' by ids

// Module 2.
// * remove prop 'handleShowCourse' => use 'Link' from 'react-router-dom' instead

// Module 3.
// * add two new buttons: update and delete'. Use icons from 'src/assets/...'.
// * remove course from the store by 'delete' button click
// * no functionality for 'update' button for now
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-3/home-task/components#coursecard-component
// * remove prop 'authorsList' => use 'getAuthorsSelector' to get authors from store

// Module 4.
// * show 'delete' and 'update' buttons only for ADMIN user
// * make delete request by 'delete' button click
// * use 'deleteCourseService' from 'src/services.js' and 'deleteCourseThunk' thunk from 'src/store/thinks/coursesThunk.js'
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-4/home-task/components#coursecard-component

// Module 5:
// * proposed cases for unit tests:
//   ** CourseCard should display title.
//   ** CourseCard should display description.
//   ** CourseCard should display duration in the correct format.
//   ** CourseCard should display authors list.
//   ** CourseCard should display created date in the correct format.
import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"; // Redux Dispatch and Selector
import { getCourseDuration, formatCreationDate } from "../../../../helpers"; // Helpers
import deleteIcon from "../../../../assets/deleteButtonIcon.svg"; // Delete button icon
import editIcon from "../../../../assets/editButtonIcon.svg"; // Update button icon
import styles from "./styles.module.css";
import { Button } from "../../../../common/Button"; // Reusable button component
import { deleteCourseThunk } from "../../../../store/thunks/coursesThunk";
import {
  getAuthorsSelector,
  getUserRoleSelector,
  getUserTokenSelector,
} from "../../../../store/selectors"; // Redux authors selector

export const CourseCard = ({ course }) => {
  const dispatch = useDispatch();

  // Fetch authors and user role from Redux store
  const authorsList = useSelector(getAuthorsSelector); // Get authors
  const userRole = useSelector(getUserRoleSelector); // Get user role (e.g., ADMIN or USER)
  const token = useSelector(getUserTokenSelector);
  // Helper function: Retrieve author names based on their IDs
  const getAuthorNames = (authorIds) => {
    return authorIds
      .map((id) => authorsList.find((auth) => auth.id === id)?.name)
      .filter(Boolean)
      .join(", "); // Join author names with a comma
  };

  // Handle course deletion
  const handleDeleteCourse = () => {
    if (
      window.confirm(
        `Are you sure you want to delete the course "${course.title}"?`
      )
    ) {
      dispatch(deleteCourseThunk(course.id, token)); // Call deleteCourseThunk
    }
  };

  return (
    <div className={styles.cardContainer} data-testid="courseCard">
      {/* Course Text Section */}
      <div className={styles.cardText}>
        <h2>{course.title}</h2>
        <p>{course.description}</p>
      </div>

      {/* Course Details Section */}
      <div className={styles.cardDetails}>
        <p>
          <b>Authors: </b>
          {getAuthorNames(course.authors)}
        </p>
        <p>
          <b>Duration: </b>
          <span>{getCourseDuration(course.duration)}</span>
        </p>
        <p>
          <b>Created: </b>
          <span>{formatCreationDate(course.creationDate)}</span>
        </p>

        {/* Actions Section */}
        <div className={styles.buttonsContainer}>
          <Link
            to={`/courses/${course.id}`}
            className={styles.showCourseButton}
          >
            <Button buttonText="Show course" data-testid="courseInfo" />
          </Link>

          {/* Show Delete and Update Buttons for ADMIN users only */}
          {userRole === "admin" && (
            <>
              {/* Delete Button */}
              <Button
                buttonText={<img src={deleteIcon} alt="Delete Icon" />}
                handleClick={handleDeleteCourse}
                data-testid="deleteCourse"
              />

              {/* Update Button */}
              <Link
                to={`/courses/update/${course.id}`}
                className={styles.updateButton}
              >
                <Button
                  buttonText={<img src={editIcon} alt="Edit Icon" />}
                  data-testid="updateCourse"
                />
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
