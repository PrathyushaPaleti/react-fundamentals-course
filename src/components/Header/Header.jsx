// Module 1:
// * add Logo and Button components
// * add Header component to the App component
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-1/home-task/components#header

// Module 2:
// * show user's name if he is logged in (use selector from store/selectors.js to get user token from store)
// * navigate to the /login route after 'LOGOUT' button click
// * hide 'LOGOUT' button and user's name for Login and Registration pages
// * remove token from localStorage by LOGOUT button click.
// ** PAY ATTATION ** token should be removed from localStorage immediately inside logout handler function
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#header

// Module 3:
// * use selector from store/selectors.js to get user's name from the store
// * remove user's data from the store. Use action 'removeUserData' from the 'src/store/slices/userSlice by LOGOUT button click
// * remove token from localStorage by LOGOUT button click.
// ** PAY ATTATION ** token should be removed from localStorage immediately inside logout handler function
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-3/home-task/components#header

// Module 4:
// make a request to lod out on 'LOGOUT' button click
// use thunk 'logoutThunk' from 'src/store/thunks/userThunk.js' and service 'logout' from 'src/services.js'
// ** PAY ATTATION ** token should be removed from localStorage immediately inside logout handler function

// Module 5:
// *proposed cases for unit tests:
//   ** Header should have logo and user's name.
import React from "react";
import { Logo } from "./components/Logo/Logo";
import { Button } from "../../common/Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./styles.module.css";
import { removeUserData } from "../../store/slices/userSlice";
import { logoutThunk } from "../../store/thunks/userThunk";

export const Header = () => {
  const navigate = useNavigate(); // For navigation
  const location = useLocation(); // To determine the current route
  const dispatch = useDispatch();

  let { name: userName, token } = useSelector((state) => state.user);
  if (userName === "null") {
    userName = "User";
  }

  const handleLogout = async () => {
    try {
      // Make a request to the logout API
      //await logout();
      // Clear user data from Redux store
      dispatch(removeUserData());

      // Clear user data from localStorage
      localStorage.removeItem("token");
      localStorage.removeItem("userName");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userRole");
      dispatch(logoutThunk());
      // Redirect user to the login page
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error.message); // Log the error
      alert("Failed to logout. Please try again.");
    }
  };

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/registration";

  return (
    <div className={styles.headerContainer}>
      <div className={styles.userContainer}>
        <Logo />

        {!isAuthPage && token && (
          <div className={styles.loginButton}>
            <p className={styles.userName}>{userName || "User"}</p>
            <Button buttonText="Logout" handleClick={handleLogout} />
          </div>
        )}
      </div>
    </div>
  );
};
