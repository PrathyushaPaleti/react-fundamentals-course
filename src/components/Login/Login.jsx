// // Module 1. You don't need to do anything with this component (we had to comment this component for 1st module tests)

// // Module 2.
// // * uncomment this component (ctrl + a => ctrl + /)
// // * finish markup according to the figma https://www.figma.com/file/m0N0SGLclqUEGR6TUNvyn9/Fundamentals-Courses?type=design&node-id=2927-216&mode=design&t=0FIG0iRzKcD0s16M-0
// // * add validation for fields: all fields are required. Show validation message. https://www.figma.com/file/m0N0SGLclqUEGR6TUNvyn9/Fundamentals-Courses?type=design&node-id=2932-191&mode=design&t=0FIG0iRzKcD0s16M-0
// // * render this component by route '/login'
// // * use login service to submit form data and make POST API request '/login'.
// // * component should have a link to the Registration page (see design)
// // * save token from API after success login to localStorage.
// // ** PAY ATTENTION ** token should be saved to localStorage inside login handler function after login service response
// // ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#login-new-component

// // Module 3.
// // * use 'setUserData' from 'userSlice.js' to save user's name, token and email to the store after success login.
// // ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-3/home-task/components#login-component

// // Module 4.
// // * use 'setUserData' from 'userSlice.js' to add user's data to store. (DO NOT use 'user/me' [GET] request)

import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom"; // React Router for navigation
import styles from "./styles.module.css";
import { Input, Button } from "../../common";
import { login } from "../../services";

export const Login = () => {
  // State for form fields
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [errorMessage, setErrorMessage] = useState(null); // API error message

  const navigate = useNavigate(); // Navigation handler

  // Check if token exists and redirect to Courses page automatically
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/courses");
    }
  }, [navigate]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    setFormErrors({
      ...formErrors,
      [name]: "",
    });
  };

  // Form validation
  const validateForm = () => {
    const errors = {};

    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = "Enter a valid email address";
    }

    if (!formData.password.trim()) {
      errors.password = "Password is required";
    }

    return errors;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors); // Display validation errors
      return;
    }

    const credentials = {
      email: formData.email.trim(),
      password: formData.password.trim(),
    };

    try {
      const data = await login({
        email: credentials.email,
        password: credentials.password,
      });
      if (data) {
        // Save token to localStorage
        const fullToken = data.result; // The entire token from the result
        const token = fullToken.split(" ")[1]; // Removes the 'Bearer' prefix
        localStorage.setItem("token", token);
        localStorage.setItem("userName", data.user.name);
        // Redirect to Courses page
        navigate("/courses");
      } else {
        setErrorMessage(
          data.message || "Login failed. Please check your credentials."
        );
      }
    } catch (error) {
      setErrorMessage(
        "An error occurred during login. Please try again later."
      );
      console.error("Login error:", error);
    }
  };

  return (
    <div className={styles.container}>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        {/* Email Field */}
        <Input
          type="email"
          name="email"
          labelText="Email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        {formErrors.email && <p className={styles.error}>{formErrors.email}</p>}

        {/* Password Field */}
        <Input
          type="password"
          name="password"
          labelText="Password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
        />
        {formErrors.password && (
          <p className={styles.error}>{formErrors.password}</p>
        )}

        {/* Login Button */}
        <Button type="submit" buttonText="Login" />
      </form>

      {/* Error Message */}
      {errorMessage && <p className={styles.error}>{errorMessage}</p>}

      {/* Link to Registration page */}
      <p>
        If you don't have an account you may&nbsp;
        <Link to="/registration">Registration</Link>.
      </p>
    </div>
  );
};

export default Login;

//   return (
//     <div className={styles.container}>
//       <h1>Login</h1>
//       <div className={styles.formContainer}>
//         <form onSubmit={handleSubmit}>
//           // reuse Input component for email field // reuse Input component for
//           password field // reuse Button component for 'Login' button
//         </form>
//         <p>
//           If you don't have an account you may&nbsp; // use <Link /> component
//           for navigation to Registration page
//         </p>
//       </div>
//     </div>
//   );
