
import { useState } from "react";

export default function App() {
  const [value, setValue] = useState("");
  const [mode, setMode] = useState("scientific"); // "basic" or "scientific"
  const [angleUnit, setAngleUnit] = useState("radians"); // "degrees" or "radians"

  // Helper function to convert angle based on selected unit
  const convertAngle = (angle) => {
    return angleUnit === "degrees" ? (angle * Math.PI) / 180 : angle;
  };

  const append = (val) => setValue(value + val);
  const clear = () => setValue("");
  const calculate = () => {
    try {
      setValue(eval(value).toString());
    } catch {
      setValue("Error");
    }
  };

  const sqrt = () => setValue(Math.sqrt(Number(value)).toString());
  const square = () => setValue((Number(value) ** 2).toString());
  const sin = () => setValue(Math.sin(convertAngle(Number(value))).toString());
  const cos = () => setValue(Math.cos(convertAngle(Number(value))).toString());
  const tan = () => setValue(Math.tan(convertAngle(Number(value))).toString());

  return (
    <div className="calc">
      <h2>Scientific Calculator</h2>
      
      {/* Conditional Rendering: Mode selector */}
      <div className="controls">
        <select 
          value={mode} 
          onChange={(e) => setMode(e.target.value)}
          className="mode-select"
        >
          <option value="basic">Basic Mode</option>
          <option value="scientific">Scientific Mode</option>
        </select>
        
        {/* Conditional Rendering: Show angle unit selector only in scientific mode */}
        {mode === "scientific" && (
          <select 
            value={angleUnit} 
            onChange={(e) => setAngleUnit(e.target.value)}
            className="angle-select"
          >
            <option value="radians">Radians</option>
            <option value="degrees">Degrees</option>
          </select>
        )}
      </div>

      <input value={value} readOnly />

      <div className="grid">
        <button onClick={() => append("7")}>7</button>
        <button onClick={() => append("8")}>8</button>
        <button onClick={() => append("9")}>9</button>
        <button onClick={clear}>C</button>

        <button onClick={() => append("4")}>4</button>
        <button onClick={() => append("5")}>5</button>
        <button onClick={() => append("6")}>6</button>
        <button onClick={() => append("+")}>+</button>

        <button onClick={() => append("1")}>1</button>
        <button onClick={() => append("2")}>2</button>
        <button onClick={() => append("3")}>3</button>
        <button onClick={() => append("-")}>-</button>

        <button onClick={() => append("0")}>0</button>
        <button onClick={() => append("*")}>*</button>
        <button onClick={() => append("/")}>/</button>
        <button onClick={calculate}>=</button>

        {/* Conditional Rendering: Show scientific buttons only in scientific mode */}
        {mode === "scientific" && (
          <>
            <button onClick={sqrt}>√</button>
            <button onClick={square}>x²</button>
            <button onClick={sin}>sin</button>
            <button onClick={cos}>cos</button>
            <button onClick={tan}>tan</button>
          </>
        )}
      </div>
    </div>
  );
}
