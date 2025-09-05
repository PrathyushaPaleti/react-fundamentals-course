// This component shows information about the current chosen course.

// Module 1.
// * Use template to show course's information:
// ** ID of course;
// ** Title;
// ** Description;
// ** Duration;
// ** List of authors;
// ** Creation date;
// * use <Button /> component to replace CourseInfo component with Courses component
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-1/home-task/components#course-info

// Module 2.
// * render component by route '/courses/:courseId'
// * use 'useParam' hook to get course id, remove prop 'showCourseId'
// * remove 'onBack' prop
// * use '<Link />' instead <Button /> component for 'BACK' button
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#course-info

// Module 3.
// * remove props 'coursesList', 'authorsList'
// * use selectors from store/selectors.js to get coursesList, authorsList from store

import React from "react";
import { formatCreationDate, getCourseDuration } from "../../helpers";
import styles from "./styles.module.css";
import { Link, useParams } from "react-router-dom";
import { getCoursesSelector, getAuthorsSelector } from "../../store/selectors";
import { useSelector } from "react-redux";
import { Button } from "../../common";

export const CourseInfo = () => {
  // Get courseId from the URL using useParams
  const { courseId } = useParams();

  const coursesList = useSelector(getCoursesSelector);
  const authorsList = useSelector(getAuthorsSelector);

  if (!Array.isArray(coursesList) || !Array.isArray(authorsList)) {
    console.error("coursesList or authorsList is not valid!", {
      coursesList,
      authorsList,
    });
    return <p className={styles.errorMessage}>Error loading course details!</p>;
  }

  const selectedCourse = coursesList.find((course) => course.id === courseId);
  // If course doesn't exist, show a message or return early
  if (!selectedCourse) {
    return <p className={styles.errorMessage}>Course not found!</p>;
  }

  // Get the author's names by mapping over authors' IDs in the course
  const authorNames = selectedCourse.authors.map(
    (authorId) => authorsList.find((author) => author.id === authorId)?.name
  );

  return (
    <div className={styles.container} data-testid="courseInfo">
      <h1>{selectedCourse.title}</h1>
      <div className={styles.courseInfo}>
        <p className={styles.description}>{selectedCourse.description}</p>
        <div>
          <p>
            <b>ID: </b>
            {selectedCourse.id}
          </p>
          <p>
            <b>Duration: </b>
            {getCourseDuration(selectedCourse.duration)}
          </p>
          <p>
            <b>Created: </b>
            {formatCreationDate(selectedCourse.creationDate)}
          </p>
          <div>
            <b>Authors</b>
            <ul className={styles.authorsList}>
              {authorNames.map((name, index) => (
                <li key={index}>{name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {/* Use Link to go back to the courses page */}
      <div className={styles.backButtonContainer}>
        <Link to="/courses">
          <Button buttonText="Back" className={styles.backButton} />
        </Link>
      </div>
    </div>
  );
};

export default CourseInfo;
