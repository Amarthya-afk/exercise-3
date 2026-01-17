import { useState } from "react";
import type{ CSSProperties } from "react";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");

  // a) Expression Evaluation
  const evaluateExpression = () => {
    const numA = parseInt(a);
    const numB = parseInt(b) - 15;

    if (numA === numB) {
      setResult("Division by zero error");
      return;
    }

    const value = ((numA + numB) / (numA - numB)) * (numA + numB);
    setResult(`Result = ${value}`);
  };

  // b) Sum of squares of digits
  const modSumSquare = () => {
    const digits = a.toString().replace("-", "").split("");
    const sum = digits.reduce(
      (acc, d) => acc + Math.pow(Number(d), 2),
      0
    );
    setResult(`Sum of squares of digits = ${sum}`);
  };

  // c) Even or Odd
  const checkEvenOdd = () => {
    const num = parseInt(a);
    if (num % 2 === 0) {
      setResult(`${num} is EVEN`);
    } else {
      setResult(`${num} is ODD`);
    }
  };

  return (
    <div style={styles.container}>
      <h2>ReactJS Calculator</h2>

      <input
        type="number"
        placeholder="Enter value of a"
        value={a}
        onChange={(e) => setA(e.target.value)}
        style={styles.input}
      />

      <input
        type="number"
        placeholder="Enter value of b"
        value={b}
        onChange={(e) => setB(e.target.value)}
        style={styles.input}
      />

      <div style={styles.buttons}>
        <button onClick={evaluateExpression}>
          Evaluate Expression
        </button>
        <button onClick={modSumSquare}>
          MoD_Sum_square
        </button>
        <button onClick={checkEvenOdd}>
          Even_ODD
        </button>
      </div>

      <p style={styles.result}>{result}</p>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8",
    fontFamily: "Arial",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    marginBottom: "15px",
    width: "220px",
  },
  button: {
    padding: "10px 15px",
    fontSize: "14px",
    cursor: "pointer",
  },
  result: {
    marginTop: "20px",
    fontSize: "18px",
    textAlign: "center",
    maxWidth: "500px",
  },
};

export default App;
