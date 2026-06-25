import React from "react";
import "./style.css";
import { useState, useEffect } from "react";

export default function App() {
  const [string, setString] = useState("");
  const [todo, setTodo] = useState([]);
  const [effect, setEffect] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    setEffect(string);
  }, [string]);

  return (
    <div>
      <h1>TODO</h1>

      {effect}

      <input
        type="text"
        value={string}
        onChange={(e) => {
          setString(e.target.value);
        }}
      />

      {/* Submit */}
      <button
        onClick={() => {
          if (string === "") return;

          let empArr = [...todo];
          empArr.push(string);
          setTodo(empArr);
          setString("");
        }}
      >
        Submit
      </button>

      {/* Update */}
      <button
        onClick={() => {
          if (selectedIndex !== null) {
            let empArr = [...todo];
            empArr[selectedIndex] = string;
            setTodo(empArr);
            setString("");
            setSelectedIndex(null);
          }
        }}
      >
        Update
      </button>

      {/* Delete */}
      <button
        onClick={() => {
          if (selectedIndex !== null) {
            let empArr = [...todo];
            empArr.splice(selectedIndex, 1);
            setTodo(empArr);
            setString("");
            setSelectedIndex(null);
          }
        }}
      >
        Delete
      </button>

      <h6>MyList</h6>

      {todo.map((value, index) => {
        return (
          <p
            key={index}
            onClick={() => {
              setString(value);
              setSelectedIndex(index);
            }}
            style={{ cursor: "pointer" }}
          >
            {index + 1}: {value}
          </p>
        );
      })}
    </div>
  );
}