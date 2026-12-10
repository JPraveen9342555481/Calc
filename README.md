# Ex.06 Design of a Standard Calculator
## Date:8.12.2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```HTML
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="calculator">
    <input type="text" id="display" placeholder="0" readonly>
    <div class="buttons">
      <button class="clear" onclick="clearDisplay()">C</button>
      <button class="clear" onclick="deleteLast()">DEL</button>
      <button class="operator wide" onclick="append('÷')">÷</button>

      <button onclick="append('7')">7</button>
      <button onclick="append('8')">8</button>
      <button onclick="append('9')">9</button>
      <button class="operator" onclick="append('×')">×</button>

      <button onclick="append('4')">4</button>
      <button onclick="append('5')">5</button>
      <button onclick="append('6')">6</button>
      <button class="operator" onclick="append('-')">−</button>

      <button onclick="append('1')">1</button>
      <button onclick="append('2')">2</button>
      <button onclick="append('3')">3</button>
      <button class="operator" onclick="append('+')">+</button>

      <button class="wide" onclick="append('0')">0</button>
      <button onclick="append('.')">.</button>
      <button class="equals" onclick="calculate()">=</button>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>
```
```CSS
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #1e3c72, #2a5298);
  font-family: Arial, sans-serif;
}

.calculator {
  width: 320px;
  padding: 20px;
  background: #1c1c1e;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
}

#display {
  width: 100%;
  height: 70px;
  margin-bottom: 15px;
  padding: 0 15px;
  font-size: 28px;
  text-align: right;
  color: white;
  background: #2c2c2e;
  border: none;
  border-radius: 10px;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  height: 60px;
  font-size: 22px;
  color: white;
  background: #3a3a3c;
  border: none;
  border-radius: 12px;
  cursor: pointer;
}

button:hover { filter: brightness(1.25); }
.wide { grid-column: span 2; }
.operator { background: #ff9f0a; }
.clear { background: #ff453a; }
.equals { background: #30d158; }
```
```Javascript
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
    display.value='Error'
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
```


## OUTPUT:
![alt text](<Screenshot 2026-12-08 215751.png>)

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
