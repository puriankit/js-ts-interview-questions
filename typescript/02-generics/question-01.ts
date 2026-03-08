// 🟡 Difficulty: Medium
// Topic: Basic generics

function identity<T>(value: T): T {
  return value;
}

const num = identity(42);
const str = identity('hello');

console.log(num);
console.log(str);
console.log(typeof num);
console.log(typeof str);

// Question: What will be logged to the console?
