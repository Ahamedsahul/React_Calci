## Ex04 Simple Calculator - React Project
## Date:27-11-2026
### Name : AHAMED SAHUL HAMEED M
### Reg No :212224040016
### AIM
To develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

### ALGORITHM
STEP 1
Create a React App.

STEP 2
Open a terminal and run:

npx create-react-app simple-calculator
cd simple-calculator
npm start
STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

STEP 5
Create a new file Calculator.css in src/ and add the styling.

STEP 6
Open src/App.js and modify it.

STEP 7
Start the development server. npm start

STEP 8
Open http://localhost:3000/ in the browser.

STEP 9
Test the calculator by entering numbers and operations.

STEP 10
Fix styling issues and refine content placement.

STEP 11
Deploy the website.

STEP 12
Upload to GitHub Pages for free hosting.

### PROGRAM

App.jsx
```jsx

import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [newNumber, setNewNumber] = useState(false);

  // Handle number buttons
  const handleNumber = (num) => {
    if (display === "Error") {
      setDisplay(num);
      setExpression("");
      setNewNumber(false);
      return;
    }

    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  // Handle operators
  const handleOperator = (op) => {
    if (display === "Error") return;

    setPrevious(parseFloat(display));
    setOperator(op);
    setExpression(`${display} ${op}`);
    setNewNumber(true);
  };

  // Calculate result
  const calculate = () => {
    if (operator === null || previous === null || display === "Error") {
      return;
    }

    const current = parseFloat(display);
    let result;

    switch (operator) {
      case "+":
        result = previous + current;
        break;

      case "-":
        result = previous - current;
        break;

      case "*":
        result = previous * current;
        break;

      case "/":
        result = current === 0 ? "Error" : previous / current;
        break;

      default:
        return;
    }

    setExpression(`${previous} ${operator} ${current} =`);

    setDisplay(
      result === "Error"
        ? "Error"
        : String(Number(result.toFixed(8)))
    );

    setPrevious(null);
    setOperator(null);
    setNewNumber(true);
  };

  // Clear calculator
  const clear = () => {
    setDisplay("0");
    setExpression("");
    setPrevious(null);
    setOperator(null);
    setNewNumber(false);
  };

  // Delete last digit
  const deleteNumber = () => {
    if (display === "Error" || newNumber) {
      setDisplay("0");
      setNewNumber(false);
      return;
    }

    setDisplay(
      display.length > 1 ? display.slice(0, -1) : "0"
    );
  };

  // Handle decimal
  const handleDecimal = () => {
    if (display === "Error") {
      setDisplay("0.");
      setNewNumber(false);
      return;
    }

    if (newNumber) {
      setDisplay("0.");
      setNewNumber(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  return (
    <div className="calculator">

      <h2>React Calculator</h2>

      {/* Input and Output Display */}
      <div className="display">

        <div className="input-display">
          {expression || "0"}
        </div>

        <div className="output-display">
          {display}
        </div>

      </div>

      {/* Calculator Buttons */}
      <div className="buttons">

        <button className="special" onClick={clear}>
          AC
        </button>

        <button className="special" onClick={deleteNumber}>
          DEL
        </button>

        <button
          className="operator"
          onClick={() => handleOperator("/")}
        >
          ÷
        </button>

        <button
          className="operator"
          onClick={() => handleOperator("*")}
        >
          ×
        </button>

        {["7", "8", "9", "-"].map((item) => (
          <button
            key={item}
            className={item === "-" ? "operator" : ""}
            onClick={() =>
              item === "-"
                ? handleOperator("-")
                : handleNumber(item)
            }
          >
            {item}
          </button>
        ))}

        {["4", "5", "6", "+"].map((item) => (
          <button
            key={item}
            className={item === "+" ? "operator" : ""}
            onClick={() =>
              item === "+"
                ? handleOperator("+")
                : handleNumber(item)
            }
          >
            {item}
          </button>
        ))}

        {["1", "2", "3"].map((item) => (
          <button
            key={item}
            onClick={() => handleNumber(item)}
          >
            {item}
          </button>
        ))}

        <button className="equal" onClick={calculate}>
          =
        </button>

        <button
          className="zero"
          onClick={() => handleNumber("0")}
        >
          0
        </button>

        <button onClick={handleDecimal}>
          .
        </button>

      </div>
    </div>
  );
}

export default App;
```
App.css
```css

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #101827;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.calculator {
  width: 340px;
  padding: 25px;
  background: #1e293b;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.4);
}

h2 {
  color: white;
  text-align: center;
  margin-bottom: 20px;
}

.display {
  background: #0f172a;
  color: white;
  height: 75px;
  padding: 20px 12px;
  text-align: right;
  font-size: 28px;
  border-radius: 10px;
  margin-bottom: 20px;
  overflow: hidden;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  height: 60px;
  border: none;
  border-radius: 10px;
  font-size: 21px;
  cursor: pointer;
  background: #334155;
  color: white;
  transition: 0.2s;
}

button:hover {
  background: #475569;
  transform: scale(1.04);
}

.operator {
  background: #2563eb;
}

.special {
  background: #64748b;
}

.equal {
  background: #16a34a;
  grid-row: span 2;
  height: 130px;
}

.zero {
  grid-column: span 2;
}
.display {
  background: #0f172a;
  color: white;
  min-height: 100px;
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 20px;
  overflow: hidden;
}

.input-display {
  color: #94a3b8;
  font-size: 16px;
  text-align: right;
  min-height: 25px;
  overflow-wrap: anywhere;
}

.output-display {
  color: white;
  font-size: 32px;
  text-align: right;
  margin-top: 8px;
  overflow-wrap: anywhere;
}
```
### OUTPUT
![alt text](image.png)
### RESULT
The program for developing a simple calculator in React.js is executed successfully.
