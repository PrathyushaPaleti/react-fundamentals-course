import React, { useState } from "react";

import styles from "./styles.module.css";
import { CourseCard } from "./components/CourseCard";
import { CourseInfo } from "../CourseInfo";
import { Button } from "../../common/Button";
//import { EmptyCourseList } from "../../common/EmptyCourseList";

// Module 1:
// * render list of components using 'CourseCard' component for each course
// * render 'ADD NEW COURSE' button (reuse Button component)
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-1/home-task/components#courses-component
// * render EmptyCourseList component when no courses
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-1/home-task/components#emptycourselist-component
// * DO NOT map authors to the course inside Courses.jsx component (DO it inside CourseCard)

// Module 2:
// * render this component by route '/courses'
// * navigate to this component if 'localStorage' contains user's token
// * navigate to the route courses/add by clicking 'Add New Course' button, use 'Link' component from 'react-router-dom'
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#courses

// Module 3:
// * stop using mocked courses and authors data
// * delete props 'coursesList' and 'authorsList'
// * use useSelector to get courses and authors from the store
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-3/home-task/components#courses-component

// Module 4:
// navigate to '/courses/add' route by clicking 'ADD NEW COURSE' button in the 'EmptyCourseList'.
// show message 'You don't have permissions to create a course. Please log in as ADMIN' by clicking ADD NEW COURSE button in the 'EmptyCourseList'.
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-4/home-task/components#emptycourselist-component

// Module 5:
// * proposed cases for unit tests:
//   ** Courses should display amount of CourseCard equal length of courses array.
//   ** CourseForm should be shown after a click on the "Add new course" button.

export const Courses = ({ coursesList, authorsList }) => {
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  // write your code here
  const handleShowCourse = (courseId) => {
    setSelectedCourseId(courseId); // Set the selected course ID
  };

  const handleBack = () => {
    setSelectedCourseId(null); // Reset the selected course to null
  };

  if (selectedCourseId !== null) {
    return (
      <CourseInfo
        coursesList={coursesList} // Full list of courses for looking up the selected course
        authorsList={authorsList} // Full list of authors for mapping author names
        onBack={handleBack} // Prop passed to handle the "BACK" button functionality
        showCourseId={selectedCourseId} // ID of the course to show details for
      />
    );
  }

  // for EmptyCourseList component container use data-testid="emptyContainer" attribute
  // for button in EmptyCourseList component add data-testid="addCourse" attribute

  return (
    <>
      {coursesList.length > 0 ? (
        <>
          <div className={styles.panel}>
            <Button buttonText="ADD NEW COURSE" />
          </div>
          <div className={styles.courseList}>
            {coursesList.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                authorsList={authorsList}
                handleShowCourse={() => handleShowCourse(course.id)}
              />
            ))}
          </div>
        </>
      ) : // <EmptyCourseList data-testid="emptyContainer" />
      null}
    </>
  );
};
