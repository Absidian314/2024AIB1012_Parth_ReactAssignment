import React from "react";
import "../App.css";

function Student(props) {
  const headingStyle = {
    color: "#1f3a5f",
    marginBottom: "10px"
  };

  const textStyle = {
    fontSize: "15px",
    margin: "4px 0"
  };

  return React.createElement(
    "div",
    { className: "card" },
    React.createElement("h3", { style: headingStyle }, "Student Details"),
    React.createElement("p", { style: textStyle }, "Name: " + props.name),
    React.createElement("p", { style: textStyle }, "Roll Number: " + props.rollNumber),
    React.createElement("p", { style: textStyle }, "Branch: " + props.branch)
  );
}

export default Student;
