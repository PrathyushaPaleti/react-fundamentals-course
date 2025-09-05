// Module 1.
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-1/home-task/components#create-input-component

import React from "react";

import styles from "./styles.module.css";

export const Input = ({
  type,
  name,
  value,
  onChange,
  placeholder,
  labelText,
}) => {
  return (
    <div className={styles.inputContainer}>
      {/* Display label for the input */}
      {labelText && (
        <label htmlFor={name} className={styles.label}>
          {labelText}
        </label>
      )}
      <input
        type={type}
        id={name} // Ensures the label is linked to the input field
        name={name}
        value={value} // Controlled value
        onChange={onChange} // Updates state on text input
        placeholder={placeholder}
        className={styles.input}
        required // Ensures the input field is required
      />
    </div>
  );
};
