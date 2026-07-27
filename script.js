const result = document.getElementById("result");

let currentExpression = "";

// =========================
// Numbers
// =========================

function appendNumber(number) {
  currentExpression += number;
  result.value = currentExpression;
}

// =========================
// Operators
// =========================

function appendOperator(operator) {

  if (currentExpression === "") return;

  const last = currentExpression.slice(-1);

  if (["+", "-", "*", "/"].includes(last)) {

    currentExpression =
      currentExpression.slice(0, -1) + operator;

  } else {

    currentExpression += operator;

  }

  result.value = currentExpression;
}

// =========================
// Calculate
// =========================

function calculateResult() {

  try {

    currentExpression =
      eval(currentExpression).toString();

    result.value = currentExpression;

  } catch {

    result.value = "Error";
    currentExpression = "";

  }

}

// =========================
// Clear
// =========================

function clearResult() {

  currentExpression = "";

  result.value = "";

}

// =========================
// Backspace
// =========================

function deleteLast() {

  currentExpression =
    currentExpression.slice(0, -1);

  result.value = currentExpression;

}

// =========================
// Percentage
// =========================

function percentage() {

  if (currentExpression === "") return;

  currentExpression =
    (eval(currentExpression) / 100).toString();

  result.value = currentExpression;

}

// =========================
// +/-
// =========================

function toggleSign() {

  if (currentExpression === "") return;

  currentExpression =
    (-eval(currentExpression)).toString();

  result.value = currentExpression;

}

// =========================
// Keyboard Support
// =========================

document.addEventListener("keydown", function (event) {

  const key = event.key;

  if (key >= "0" && key <= "9") {

    appendNumber(key);

  }

  else if (key === ".") {

    appendNumber(".");

  }

  else if (["+", "-", "*", "/"].includes(key)) {

    appendOperator(key);

  }

  else if (key === "Enter" || key === "=") {

    event.preventDefault();

    calculateResult();

  }

  else if (key === "Backspace") {

    event.preventDefault();

    deleteLast();

  }

  else if (key === "Escape") {

    clearResult();

  }

  else if (key === "%") {

    percentage();

  }

});