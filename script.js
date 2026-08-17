// ==============================
// BASIC MATH FUNCTIONS
// ==============================

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return "Nice try! You can't divide by zero.";
  }

  return a / b;
}


// ==============================
// OPERATE FUNCTION
// ==============================

function operate(operator, num1, num2) {
  if (operator === "+") {
    return add(num1, num2);
  }

  if (operator === "-") {
    return subtract(num1, num2);
  }

  if (operator === "*") {
    return multiply(num1, num2);
  }

  if (operator === "/") {
    return divide(num1, num2);
  }
}


// ==============================
// CALCULATOR STATE
// ==============================

let num1 = "";
let operator = "";
let num2 = "";

let shouldResetDisplay = false;


// ==============================
// DOM ELEMENTS
// ==============================

const display = document.querySelector(".display");

const numberButtons = document.querySelectorAll(".number");

const operatorButtons = document.querySelectorAll(".operator");

const equalsButton = document.querySelector(".equals");

const clearButton = document.querySelector(".clear");

const decimalButton = document.querySelector(".decimal");


// ==============================
// DISPLAY FUNCTION
// ==============================

function updateDisplay(value) {
  display.textContent = value;
}


// ==============================
// ROUND LONG DECIMALS
// ==============================

function roundResult(result) {
  if (typeof result !== "number") {
    return result;
  }

  return Math.round(result * 100000000) / 100000000;
}


// ==============================
// NUMBER BUTTONS
// ==============================

numberButtons.forEach((button) => {

  button.addEventListener("click", () => {

    // If we just calculated a result,
    // start a completely new calculation.
    if (shouldResetDisplay) {
      num1 = "";
      operator = "";
      num2 = "";

      shouldResetDisplay = false;
    }

    if (operator === "") {

      num1 += button.textContent;

      updateDisplay(num1);

    } else {

      num2 += button.textContent;

      updateDisplay(num2);
    }
  });

});


// ==============================
// OPERATOR BUTTONS
// ==============================

operatorButtons.forEach((button) => {

  button.addEventListener("click", () => {

    const newOperator = button.textContent;

    // If there is no first number,
    // don't do anything.
    if (num1 === "") {
      return;
    }

    // If the user presses an operator twice,
    // simply replace the previous operator.
    if (operator !== "" && num2 === "") {
      operator = newOperator;
      return;
    }

    // If we already have two numbers,
    // calculate the previous operation first.
    if (num1 !== "" && operator !== "" && num2 !== "") {

      let result = operate(
        operator,
        Number(num1),
        Number(num2)
      );

      // Handle divide by zero.
      if (typeof result === "string") {
        updateDisplay(result);

        num1 = "";
        operator = "";
        num2 = "";

        shouldResetDisplay = true;

        return;
      }

      result = roundResult(result);

      updateDisplay(result);

      // The result becomes the new first number.
      num1 = result;

      // Store the new operator.
      operator = newOperator;

      // Clear second number.
      num2 = "";

      return;
    }

    // Normal first operator.
    operator = newOperator;

  });

});


// ==============================
// EQUALS BUTTON
// ==============================

equalsButton.addEventListener("click", () => {

  // Don't calculate unless we have:
  // number + operator + number
  if (num1 === "" || operator === "" || num2 === "") {
    return;
  }

  let result = operate(
    operator,
    Number(num1),
    Number(num2)
  );

  // Handle divide by zero.
  if (typeof result === "string") {

    updateDisplay(result);

    num1 = "";
    operator = "";
    num2 = "";

    shouldResetDisplay = true;

    return;
  }

  // Round long decimals.
  result = roundResult(result);

  updateDisplay(result);

  // Store result as the new first number.
  num1 = result;

  // Clear the rest.
  operator = "";
  num2 = "";

  // Next number pressed starts a new calculation.
  shouldResetDisplay = true;

});


// ==============================
// CLEAR BUTTON
// ==============================

clearButton.addEventListener("click", () => {

  num1 = "";
  operator = "";
  num2 = "";

  shouldResetDisplay = false;

  updateDisplay("0");

});


// ==============================
// DECIMAL BUTTON
// ==============================

decimalButton.addEventListener("click", () => {

  // If a result was just displayed,
  // start a new number.
  if (shouldResetDisplay) {

    num1 = "0.";
    operator = "";
    num2 = "";

    shouldResetDisplay = false;

    updateDisplay(num1);

    return;
  }

  // Decide whether we're editing num1 or num2.
  let currentNumber;

  if (operator === "") {
    currentNumber = num1;
  } else {
    currentNumber = num2;
  }

  // Don't allow multiple decimal points.
  if (currentNumber.includes(".")) {
    return;
  }

  // If empty, start with 0.
  if (currentNumber === "") {
    currentNumber = "0.";
  } else {
    currentNumber += ".";
  }

  if (operator === "") {

    num1 = currentNumber;
    updateDisplay(num1);

  } else {

    num2 = currentNumber;
    updateDisplay(num2);

  }

});