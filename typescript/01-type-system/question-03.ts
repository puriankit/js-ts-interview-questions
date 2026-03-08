// 🟡 Difficulty: Medium
// Topic: Type assertions

const value: unknown = 'Hello';
const length = (value as string).length;

console.log(length);
console.log(typeof value);

// Question: What will be logged to the console?
