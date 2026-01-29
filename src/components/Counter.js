import React, { useState } from "react";
import "../App.css";

function Counter() {
  const [count, setCount] = useState(0);

  const headingStyle = {
    color: "#333",
    marginBottom: "10px"
  };

  return React.createElement(
    "div",
    { className: "card" },
    React.createElement("h3", { style: headingStyle }, "Counter: " + count),
    React.createElement(
      "div",
      { className: "button-group" },
      React.createElement("button", { onClick: () => setCount(count + 1) }, "Increment"),
      React.createElement("button", { onClick: () => setCount(count - 1) }, "Decrement"),
      React.createElement("button", { onClick: () => setCount(0) }, "Reset")
    )
  );
}

export default Counter;
