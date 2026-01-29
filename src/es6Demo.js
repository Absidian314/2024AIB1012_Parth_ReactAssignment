// 1. let & const
let college = "IIT Ropar";
const course = "AI-212";

// 2. Arrow Function
const square = (num) => num * num;
console.log("Square of 5:", square(5));

// 3. Spread Operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const mergedArray = [...arr1, ...arr2];
console.log("Merged Array:", mergedArray);

// 4. Destructuring
const student = {
  name: "Parth",
  age: 20,
  city: "Ropar"
};

const { name, age, city } = student;
console.log(name, age, city);

// 5. Array Methods
const numbers = [1, 2, 3, 4, 5];

// map
const squares = numbers.map(n => n * n);
console.log("Squares:", squares);

// filter
const evenNumbers = numbers.filter(n => n % 2 === 0);
console.log("Even Numbers:", evenNumbers);

// reduce
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log("Sum:", sum);
