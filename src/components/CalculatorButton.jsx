import { useState } from "react";
import styles from "./CalculatorButton.module.css";
function CalculatorButton({ buttonText = "hi" }) {
  return <button className={styles.CoolBorder}>{buttonText}</button>;
}

export default CalculatorButton;
