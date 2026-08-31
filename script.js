const display = document.querySelector("#display");

let current = "0";
let previous = null;
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.value = current;
  display.textContent = current;
}

function inputNumber(number) {
  if (current === "0" || current === "Error" || shouldResetDisplay) {
    current = number;
    shouldResetDisplay = false;
  } else {
    current += number;
  }
}

function inputDecimal() {
  if (current === "Error" || shouldResetDisplay) {
    current = "0";
    shouldResetDisplay = false;
  }
  if (!current.includes(".")) current += ".";
}

function calculate() {
  const a = Number(previous);
  const b = Number(current);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return;

  let result;
  switch (operator) {
    case "+": result = a + b; break;
    case "-": result = a - b; break;
    case "*": result = a * b; break;
    case "/": result = b === 0 ? null : a / b; break;
    case "%": result = a % b; break;
    default: return;
  }
  current = result === null ? "Error" : String(Number(result.toFixed(10)));
}

function chooseOperator(nextOperator) {
  if (current === "Error") return;
  if (operator && !shouldResetDisplay) calculate();
  previous = current;
  operator = nextOperator;
  shouldResetDisplay = true;
}

function reset() {
  current = "0";
  previous = null;
  operator = null;
  shouldResetDisplay = false;
}

function handleAction(action) {
  if (action === "clear") reset();
  if (action === "delete" && !shouldResetDisplay && current.length > 1) current = current.slice(0, -1);
  if (action === "delete" && current.length === 1) current = "0";
  if (action === "decimal") inputDecimal();
  if (action === "equals" && operator) {
    calculate();
    previous = null;
    operator = null;
    shouldResetDisplay = true;
  }
}

document.querySelector(".keys").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.number !== undefined) inputNumber(button.dataset.number);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);
  if (button.dataset.action) handleAction(button.dataset.action);
  updateDisplay();
});

document.addEventListener("keydown", (event) => {
  if (/^\d$/.test(event.key)) inputNumber(event.key);
  else if ("+-*/%".includes(event.key)) chooseOperator(event.key);
  else if (event.key === ".") inputDecimal();
  else if (event.key === "Enter" || event.key === "=") handleAction("equals");
  else if (event.key === "Escape") handleAction("clear");
  else if (event.key === "Backspace") handleAction("delete");
  else return;
  updateDisplay();
});

updateDisplay();
