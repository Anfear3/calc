// main.js — реалізація калькулятора

const resultInput = document.getElementById("result");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let operator = null;
let previousInput = null;

function updateDisplay() {
  resultInput.value = currentInput;
}

function clearAll() {
  currentInput = "0";
  operator = null;
  previousInput = null;
  updateDisplay();
}

function appendNumber(num) {
  if (currentInput === "0" && num !== ".") {
    currentInput = num;
  } else if (num === "." && currentInput.includes(".")) {
    return; // не дозволяємо більше однієї крапки
  } else {
    currentInput += num;
  }
  updateDisplay();
}

function chooseOperator(op) {
  if (previousInput !== null && operator !== null) {
    compute();
  }
  operator = op;
  previousInput = currentInput;
  currentInput = "0";
}

function compute() {
  if (operator === null || previousInput === null) return;
  const a = parseFloat(previousInput);
  const b = parseFloat(currentInput);
  let result;

  switch (operator) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      if (b === 0) {
        resultInput.value = "Error";
        currentInput = "0";
        operator = null;
        previousInput = null;
        return;
      }
      result = a / b;
      break;
    default:
      return;
  }
  currentInput = result.toString();
  operator = null;
  previousInput = null;
  updateDisplay();
}

buttons.addEventListener("click", (e) => {
  if (!e.target.matches("button")) return;
  const value = e.target.dataset.value;

  if (!isNaN(value) || value === ".") {
    appendNumber(value);
  } else if (value === "C") {
    clearAll();
  } else if (value === "=") {
    compute();
  } else {
    chooseOperator(value);
  }
});

updateDisplay();
