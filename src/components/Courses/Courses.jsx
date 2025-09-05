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
import React, { useState } from "react";
import styles from "./styles.module.css";
import { CourseCard } from "./components/CourseCard";
import { Input, Button } from "../../common"; // Assuming these are reusable components
import { useNavigate } from "react-router-dom"; // For navigation and redirectionimport { useNavigate } from "react-router-dom"; // Import navigate
import { CourseInfo } from "../CourseInfo";
import { CourseForm } from "../CourseForm";
import { useSelector } from "react-redux";
import {
  getCoursesSelector,
  getAuthorsSelector,
  getUserRoleSelector,
} from "../../store/selectors";
import { EmptyCourseList } from "../../common/EmptyCourseList";

export const Courses = () => {
  const navigate = useNavigate(); // React Router navigation

  // State for showing course details and edit form
  const [showCourseInfo, handleShowCourseInfo] = useState(false);
  const [courseDetail, handleCourseDetail] = useState({});
  const [courseAuthors, handleCourseAuthors] = useState({});
  const [editCourseInfo, handleEditCourseInfo] = useState(false);

  // Fetch courses, authors, token, and role from Redux store
  const coursesList = useSelector(getCoursesSelector); // Get courses
  const authorsList = useSelector(getAuthorsSelector); // Get authors
  const userRole = useSelector(getUserRoleSelector); // Get user role

  // Handle ADD NEW COURSE functionality
  const handleAddNewCourse = () => {
    if (userRole === "admin") {
      navigate("/courses/add"); // Navigate to the add new course page for ADMIN users
    } else {
      alert(
        "You don't have permissions to create a course. Please log in as ADMIN."
      ); // Permission message for non-ADMIN users
    }
  };

  return (
    <>
      {coursesList.length > 0 ? (
        <>
          {/* Panel with Search and Add Course */}
          <div className={styles.panel}>
            <div className={styles.search}>
              <Input placeholder="Search Course" />
              <Button buttonText="Search" />
            </div>
            {/* ADD NEW COURSE functionality */}
            <Button
              buttonText="ADD NEW COURSE"
              data-testid="createCourseButton"
              handleClick={handleAddNewCourse} // Trigger add course functionality based on the role
            />
          </div>

          {/* Display list of courses */}
          <div className={styles.courseList}>
            {coursesList.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                authorsList={authorsList}
                handleShowCourse={handleShowCourseInfo}
                handleCourseDetail={handleCourseDetail}
                handleCourseAuthors={handleCourseAuthors}
                handleEditCourse={handleEditCourseInfo}
              />
            ))}
            {showCourseInfo && !editCourseInfo && (
              <CourseInfo
                courseDetail={courseDetail}
                authors={courseAuthors}
                handleShowCourseInfo={handleShowCourseInfo}
              />
            )}
            {editCourseInfo && (
              <CourseForm
                handleEditCourseInfo={handleEditCourseInfo}
                authorsList={authorsList}
              />
            )}
          </div>
        </>
      ) : (
        // Render EmptyCourseList component if no courses exist
        <EmptyCourseList
          dataTestId="emptyContainer"
          handleAddNewCourse={handleAddNewCourse} // Pass the ADD NEW COURSE functionality
          userRole={userRole} // Pass the user role to EmptyCourseList
        />
      )}
    </>
  );
};

export default Courses;
