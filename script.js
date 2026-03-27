let current = '0';
let previous = null;
let operator = null;
let resetNext = false;

const display = document.getElementById('display');

function updateDisplay(val) {
  display.textContent = val;
  display.style.fontSize = val.length > 9 ? '32px' : val.length > 6 ? '48px' : '64px';
}

function appendNumber(num) {
  if (resetNext) { current = num; resetNext = false; }
  else current = current === '0' ? num : current + num;
  updateDisplay(current);
}

function appendDecimal() {
  if (resetNext) { current = '0.'; resetNext = false; }
  else if (!current.includes('.')) current += '.';
  updateDisplay(current);
}

function setOperator(op) {
  if (operator && !resetNext) calculate();
  previous = current;
  operator = op;
  resetNext = true;
}

function calculate() {
  if (!operator || previous === null) return;
  const a = parseFloat(previous), b = parseFloat(current);
  const results = { '+': a + b, '-': a - b, '*': a * b, '/': a / b };
  current = String(parseFloat(results[operator].toFixed(10)));
  operator = null; previous = null; resetNext = true;
  updateDisplay(current);
}

function clearDisplay() {
  current = '0'; previous = null; operator = null; resetNext = false;
  updateDisplay('0');
}

function toggleSign() {
  current = String(parseFloat(current) * -1);
  updateDisplay(current);
}

function percent() {
  current = String(parseFloat(current) / 100);
  updateDisplay(current);
}
