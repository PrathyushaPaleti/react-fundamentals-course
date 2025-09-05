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
import { Button } from "../../common/Button";

// props description
// * 'coursesList' - list of all courses. You need it to get chosen course from the list
// * 'authorsList' - list of all authors. You need it to get authors' names for chosen course
// * 'showCourseId' - id of chosen course. Use it to find needed course on the 'coursesList'.
export const CourseInfo = ({
  coursesList,
  authorsList,
  onBack,
  showCourseId,
}) => {
  // write your code here
  const selectedCourse = coursesList.find(
    (course) => course.id === showCourseId
  );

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
      <div className={styles.backButtonContainer}>
        <Button
          handleClick={onBack}
          buttonText="Back"
          className={styles.backButton}
        />
      </div>
      {/*
          // Module 1: reuse Button component for 'onBack' functionality // Module
      2: use 'react-router-dom' 'Link' component for button 'Back' and remove
      'onBack' prop
      */}
    </div>
  );
};
