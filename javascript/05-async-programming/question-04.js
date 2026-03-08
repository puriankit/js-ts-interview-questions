// 🔴 Difficulty: Hard
// Topic: Event Loop - Microtasks vs Macrotasks

console.log('1');

setTimeout(() => {
  console.log('2');
}, 0);

Promise.resolve().then(() => {
  console.log('3');
});

console.log('4');

// Question: What will be logged to the console and in what order?
