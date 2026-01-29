import React, { useState } from "react";
import Student from "./components/Student";
import Counter from "./components/Counter";
import Toggle from "./components/Toggle";

function App() {
  const [name, setName] = useState("");

  return React.createElement(
    "div",
    null,

    React.createElement(Student, {
      name: "Parth",
      rollNumber: "2024AIB1012",
      branch: "AIDE"
    }),

    React.createElement(Counter, null),
    React.createElement(Toggle, null),

    // Bonus Part: Live Name Display
    React.createElement(
      "div",
      { style: { marginTop: "20px" } },
      React.createElement("input", {
        type: "text",
        placeholder: "Enter your name",
        value: name,
        onChange: (e) => setName(e.target.value),
        style: { padding: "8px", width: "200px" }
      }),
      React.createElement(
        "p",
        { style: { fontWeight: "bold", marginTop: "10px" } },
        name ? " " + name : ""
      )
    )
  );
}

export default App;
