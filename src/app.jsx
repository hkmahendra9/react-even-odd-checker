
import React, { useState } from "react";
import "./app.css";

function App() {
  // Step 1: Store input value
  const [number, setNumber] = useState("");

  // Step 2: Store result message
  const [result, setResult] = useState("");

  // Step 3: Check whether number is even or odd
  const handleCheck = (event) => {
    event.preventDefault();

    const value = number.trim();

    // Check empty or invalid input
    if (value === "" || !Number.isInteger(Number(value))) {
      setResult("Not a valid number!");
      return;
    }

    const num = Number(value);

    // Check even or odd
    if (num % 2 === 0) {
      setResult(`The number ${value} is even!`);
    } else {
      setResult(`Oops, ${value} is odd!`);
    }
  };

  // Step 4: Display UI
  return (
    <div className="app-container">

      <div className="checker-card">

        <h1>Even or Odd Checker</h1>

        <form onSubmit={handleCheck}>

          <input
            type="text"
            name="number"
            placeholder="Enter a number"
            value={number}
            onChange={(event) => setNumber(event.target.value)}
          />

          <button type="submit">
            Check
          </button>

        </form>

        {/* Display result only after Check is clicked */}
        {result && (
          <p className="result">
            {result}
          </p>
        )}

      </div>

    </div>
  );
}

export default App;
