// 🔴 Difficulty: Hard
// Topic: Array methods and mutation

const arr = [1, 2, 3];
const result1 = arr.push(4);
console.log(result1);
console.log(arr);

const result2 = arr.map(x => x * 2);
console.log(result2);
console.log(arr);

const result3 = arr.splice(1, 2);
console.log(result3);
console.log(arr);

// Question: What will be logged to the console?
