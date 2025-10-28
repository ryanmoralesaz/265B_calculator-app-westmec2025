// Calculator.jsx
import { useState } from "react";
import styles from "./Calculator.module.css";
import CalculatorButton from "./CalculatorButton.jsx";
function Calculator() {
  const calcButtonTexts = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "+",
    "-",
    "*",
    "/",
    "C",
    "=",
    ".",
  ];
  return (
    <>
      <h1 className={styles.CoolBorder}>Calculator App</h1>
      <div className={styles.ButtonWrapper}>
              {calcButtonTexts.map((item, index) => (
          <CalculatorButton buttonText={item}></CalculatorButton>
        ))}
      </div>
    </>
  );
}

export default Calculator;
