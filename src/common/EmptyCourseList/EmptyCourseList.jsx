import React from "react";
import { useNavigate } from "react-router-dom"; // Used for navigation
import { useSelector } from "react-redux"; // For accessing Redux state
import { Button } from "../../common/Button";
import { getUserRoleSelector } from "../../store/selectors"; // Selector to get user role
import styles from "./styles.module.css";

export const EmptyCourseList = ({ dataTestId }) => {
  const navigate = useNavigate();
  const userRole = useSelector(getUserRoleSelector); // Get user role from Redux

  // Handle ADD NEW COURSE click for Admin users
  const handleAddNewCourse = () => {
    navigate("/courses/add"); // Navigate to create course page
  };

  return (
    <div className={styles.emptyContainer} data-testid={dataTestId}>
      <h3>Your List Is Empty</h3>
      {userRole === "admin" ? (
        <>
          <p>Please use 'Add New Course' button to add your first course</p>
          <Button
            className={styles.button}
            buttonText="ADD NEW COURSE"
            data-testid="addCourse"
            handleClick={handleAddNewCourse} // Navigate to create course page
          />
        </>
      ) : (
        <p className={styles.permissionMessage}>
          You don't have permissions to create a course. Please log in as ADMIN.
        </p>
      )}
    </div>
  );
};

export default EmptyCourseList;
