# React Assignment – ES6 & React Fundamentals

This project was developed as part of AI-212 Lab-3** to practice and understand **ES6 features** and their use in **React functional components**. The application demonstrates the use of props, state management using the `useState` hook, and basic CSS styling in React.

---

## ES6 Features Used

The following ES6 features are used in this project:

- **let and const**  
  Used for declaring variables with proper scope and to avoid unnecessary reassignment.

- **Arrow Functions**  
  Used to write concise functions and all React functional components.

- **Spread Operator (`...`)**  
  Used to merge arrays in the `es6Demo.js` file.

- **Destructuring**  
  Used to extract values from objects in a clean and readable way.

- **Array Methods**  
  The methods `map()`, `filter()`, and `reduce()` are demonstrated on arrays in `es6Demo.js`.

---

## Components Created

The project uses only **functional components**, as required.

- **Student Component**  
  Displays student details such as name, roll number, and branch. The data is passed from `App.js` using props.

- **Counter Component**  
  A simple counter implemented using the `useState` hook. It includes buttons to increment, decrement, and reset the count.

- **Toggle Component**  
  Uses state to toggle text between **ON** and **OFF** when a button is clicked.

- **Bonus Feature**  
  An input field is implemented using `useState`, where the typed name is displayed live on the screen.

---

## CSS Styling

Styling in this project is done using **both required methods**:

- **External CSS file (`App.css`)**
  - Background color
  - Font styling
  - Button styling with hover effects

- **Inline Styling**
  - Used inside components for headings and conditional styling

---

## How to Run the Project

1. Make sure **Node.js** is installed on your system.
2. Open a terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
4. Start the development server.
   ```bash
   npm run dev
5. The terminal shows the link to the app of the form:
   ```bash
   Local:   http://localhost:5173/
