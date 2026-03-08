// 🔴 Difficulty: Hard
// Topic: Generic array methods

function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

const numbers = [1, 2, 3];
const strings = ['a', 'b', 'c'];

console.log(getFirst(numbers));
console.log(getFirst(strings));
console.log(getFirst([]));

// Question: What will be logged to the console?
