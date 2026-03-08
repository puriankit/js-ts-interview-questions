// 🟡 Difficulty: Medium
// Topic: Destructuring with default values

const obj = { a: 1 };
const { a, b = 2, c } = obj;

console.log(a);
console.log(b);
console.log(c);

// Question: What will be logged to the console?
