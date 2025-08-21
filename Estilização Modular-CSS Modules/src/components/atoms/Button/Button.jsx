import React from "react";
import styles from "./Button.module.css";

const Button = ({ children, variant = "primary", onClick, className = "" }) => (
  <button
    onClick={onClick}
    className={`${styles.button} ${styles[variant]} ${className}`}
  >
    {children}
  </button>
);

export default Button;
