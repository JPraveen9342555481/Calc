const display = document.getElementById('display');
const operators = ['+', '-', '×', '÷'];
let finished = false;

function append(value) {
  const isOperator = operators.includes(value);
  if (display.value === 'Error' || (finished && !isOperator)) clearDisplay();
  finished = false;

  if (isOperator) {
    if (operators.includes(display.value.slice(-1))) deleteLast();
    if (display.value === '' && value !== '-') return;
  }
  display.value += value;
}

function clearDisplay() {
  display.value = '';
  finished = false;
}

function deleteLast() {
  if (display.value === 'Error') clearDisplay();
  else display.value = display.value.slice(0, -1);
  finished = false;
}

function calculate() {
  if (display.value === '') return;
  const expression = display.value
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/(^|[+\-*/])0+(?=\d)/g, '$1');

  try {
    const result = Function('return ' + expression)();
    if (!Number.isFinite(result)) throw new Error();
    display.value = parseFloat(result.toPrecision(12));
  } catch {
    display.value='Error';
  }
  finished=true;
}
document.addEventListener('keydown', (e) => {
  const keys = { '*': '×', '/': '÷' };
  const key = keys[e.key] || e.key;

  if (/^[0-9.]$/.test(key) || operators.includes(key)) append(key);
  else if (key === 'Enter' || key === '=') calculate();
  else if (key === 'Backspace') deleteLast();
  else if (key === 'Escape') clearDisplay();
  else return;

  e.preventDefault();
});