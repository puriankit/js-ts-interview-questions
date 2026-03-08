// 🟢 Difficulty: Easy
// Topic: Object reference

const obj1 = { value: 10 };
const obj2 = obj1;

obj2.value = 20;

console.log(obj1.value);
console.log(obj2.value);

// Question: What will be logged to the console?
