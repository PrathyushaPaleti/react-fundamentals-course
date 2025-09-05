// // Module 1. You don't need to do anything with this component (we had to comment this component for 1st module tests)
//
// // Module 2.
// // * uncomment this component (ctrl + a => ctrl + /)
// // * finish markup according to the figma https://www.figma.com/file/m0N0SGLclqUEGR6TUNvyn9/Fundamentals-Courses?type=design&node-id=2932-219&mode=design&t=0FIG0iRzKcD0s16M-0
// // * add validation for fields: all fields are required. Show validation message. https://www.figma.com/file/m0N0SGLclqUEGR6TUNvyn9/Fundamentals-Courses?type=design&node-id=2932-257&mode=design&t=0FIG0iRzKcD0s16M-0
// // * render this component by route '/registration'
// // * submit form data and make POST API request '/registration'.
// // * after successful registration navigates to '/login' route.
// // * component should have a link to the Login page (see design)
// // ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#registration-new-component
//
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./styles.module.css";
import { Input, Button } from "../../common";
import { createUser } from "../../services";

export const Registration = () => {
  // write your code here
  const navigate = useNavigate();
  // Define form data state and errors state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [formErrors, setFormErrors] = useState({}); // Validation error messages
  const [errorMessage, setErrorMessage] = useState(null); // General error message

  //const navigate = useNavigate(); // Used for navigation to the login page

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Reset a specific field's error when the user begins typing
    setFormErrors({
      ...formErrors,
      [name]: "",
    });
  };

  // Validation function
  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      errors.email = "Enter a valid email address.";
    }

    if (!formData.password.trim()) {
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters long.";
    }

    return errors;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent the default form behavior

    // Validate the form locally before making the API call
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors); // Set validation errors and stop submission
      return;
    }

    // Create the user payload for the API

    // Make the API call using fetch
    try {
      const newUser = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password.trim(),
      };

      const result = createUser(newUser);
      console.log("result", result);
      if (result) {
        // Redirect to the Login page upon successful registration
        navigate("/login");
      } else {
        // Handle errors returned by the API
        setErrorMessage(
          result.message || "Registration failed. Please try again."
        );
      }
    } catch (error) {
      // Handle unexpected network or server errors
      setErrorMessage("An error occurred. Please try again later.");
      console.error("Error during registration:", error);
    }
  };

  return (
    <div className={styles.container}>
      <h1>Registration</h1>
      <div className={styles.formContainer}>
        {/* Form for registration */}
        <form onSubmit={handleSubmit}>
          {/* Name Field */}
          <Input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            labelText="Name"
          />
          {formErrors.name && <p className={styles.error}>{formErrors.name}</p>}

          {/* Email Field */}
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            labelText="Email"
          />
          {formErrors.email && (
            <p className={styles.error}>{formErrors.email}</p>
          )}

          {/* Password Field */}
          <Input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            labelText="Password"
          />
          {formErrors.password && (
            <p className={styles.error}>{formErrors.password}</p>
          )}

          {/* Registration Button */}
          <Button type="submit" buttonText="Register">
            Register
          </Button>
        </form>

        {/* Display error message when registration fails */}
        {errorMessage && <p className={styles.error}>{errorMessage}</p>}

        {/* Link to Login page */}
        <p>
          If you don't have an account you may&nbsp;
          <Link to="/login">Login</Link>.
        </p>
      </div>
    </div>
  );

  //   return (
  //     <div className={styles.container}>
  //       <h1>Registration</h1>
  //       <div className={styles.formContainer}>
  //         <form onSubmit={handleSubmit}>
  //           // reuse Input component for email field // reuse Input component for
  //           name field // reuse Input component for password field // reuse Button
  //           component for 'Login' button
  //         </form>
  //         <p>
  //           If you have an account you may&nbsp;
  //           // use <Link /> component for navigation to Login page
  //         </p>
  //       </div>
  //     </div>
  //   );
};
