import React, { useState } from "react";
import "../App.css";

function Toggle() {
  const [state, setState] = useState(false);

  const headingStyle = {
    color: state ? "green" : "red",
    marginBottom: "10px"
  };

  return React.createElement(
    "div",
    { className: "card" },
    React.createElement(
      "h3",
      { style: headingStyle },
      state ? "ON" : "OFF"
    ),
    React.createElement(
      "div",
      { className: "button-group" },
      React.createElement(
        "button",
        { onClick: () => setState(!state) },
        "Toggle"
      )
    )
  );
}

export default Toggle;

