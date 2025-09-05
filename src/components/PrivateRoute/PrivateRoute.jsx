// // Module 1, 2, 3. You don't need to do anything with this component (we had to comment this component for tests)

// Module 4.
// * uncomment this component (ctrl + a => ctrl + /)
// * find example https://ebook.learn.epam.com/react-fundamentals/docs/module-4/private-routes
// * use 'PrivateRoute' to navigate to the routes:
//   ** '/courses/add';
//   ** '/courses/update/:courseId'.
// // ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-4/home-task/components#private-route-new-component

import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getUserRoleSelector } from "../../store/selectors"; // Selector to get user role

export const PrivateRoute = ({ children }) => {
  const userRole = useSelector(getUserRoleSelector); // Get user's role from Redux

  // Check if user's role is ADMIN
  if (userRole !== "admin") {
    return <Navigate to="/courses" />; // Redirect to /courses if role is not ADMIN
  }

  // Render children if role is ADMIN
  return children;
};

export default PrivateRoute;
