import React, { useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import styles from "./App.module.css";
import { Header, Courses, CourseInfo } from "./components";
import { mockedCoursesList, mockedAuthorsList } from "./constants";
import { Registration } from "./components/Registration/Registration";
import { Login } from "./components/Login/Login";
import { CourseForm } from "./components/CourseForm";

// Module 1:
// * use mockedAuthorsList and mockedCoursesList mocked data
// * add next components to the App component: Header, Courses and CourseInfo
// * pass 'mockedAuthorsList' and 'mockedCoursesList' to the Courses and CourseInfo components
// * use hook useState for saving selected courseId [showCourseId, handleShowCourse]

// Module 2:
// * use mockedAuthorsList and mockedCoursesList mocked data
// * remove useState for selected courseId
// * use hook useState for storing list of courses and authors
// * import Routes and Route from 'react-router-dom'
// * Add Routes to the container div (do not include Header to the Routes since header will not be changed with pages)
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#add-the-router-to-the-app-component

// Module 3:
// * the App component and BrowserRouter components should be wrapped with Redux 'Provider' in src/index.js
// * remove 'mockedAuthorsList' and 'mockedCoursesList' constants amd import and their use throughout the project
// * use selector from store/selectors.js to get user token from store
// * get courses and authors from the server. Use courses/all and authors/all GET requests.
// * save courses and authors to the store. Use 'setCourses' and 'setAuthors' actions from appropriate slices here 'src/store/slices'
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-3/home-task/components#app-component

// Module 4:
// * rewrite old GET requests /courses/all with 'getCoursesThunk' from 'src/store/thunks/coursesThunk.js' using getCourses service from 'src/services.js'.
// * rewrite old GET requests /authors/all with 'getAuthorsThunk' from 'src/store/thunks/authorsThunk.js' using getAuthors service from 'src/services.js'.
// * wrap 'CourseForm' in the 'PrivateRoute' component
// * get authorized user info by 'user/me' GET request if 'localStorage' contains token

function App() {
  // write your code here
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && window.location.pathname === "/") {
      navigate("/courses");
    }
  }, [navigate]); // Add navigate as a dependency, ensures effect runs once on mount

  return (
    <div className={styles.wrapper}>
      {/* Render the Header */}
      <Header />

      <div className={styles.container}>
        {/* Routes for the application */}
        <Routes>
          {/* Render Login page */}
          <Route path="/login" element={<Login />} />
          {/* Render Registration page */}
          <Route path="/registration" element={<Registration />} />
          {/* Render Courses page which is protected */}
          <Route
            path="/courses"
            element={
              localStorage.getItem("token") ? (
                <Courses
                  coursesList={mockedCoursesList}
                  authorsList={mockedAuthorsList}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          {/* Course Info page */}
          <Route path="/courses/:courseId" element={<CourseInfo />} />

          {/* Add New Course page */}
          <Route
            path="/courses/add"
            element={<CourseForm authorsList={mockedAuthorsList} />}
          />
          {/* Redirect to login if no valid route is matched */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
