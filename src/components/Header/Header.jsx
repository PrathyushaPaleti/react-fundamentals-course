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
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import styles from "./styles.module.css";
import { removeUserData } from "../../store/slices/userSlice";
import {
  getUserNameSelector,
  getUserTokenSelector,
} from "../../store/selectors";

export const Header = () => {
  const navigate = useNavigate(); // For navigation
  const location = useLocation(); // To determine the current route
  const dispatch = useDispatch();
  const userName = useSelector(getUserNameSelector);
  const token = useSelector(getUserTokenSelector);
  // write your code here
  //const { name: userName, token } = useSelector((state) => state.user);
  const handleLogout = () => {
    dispatch(removeUserData());
    // Remove the token and user info from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("userName");

    // Navigate to the Login page
    navigate("/login");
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
