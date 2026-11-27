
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
