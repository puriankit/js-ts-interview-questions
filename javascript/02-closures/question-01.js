// 🟢 Difficulty: Easy
// Topic: Basic closure

function outer() {
  let count = 0;
  return function inner() {
    count++;
    console.log(count);
  };
}

const counter = outer();
counter();
counter();
counter();

// Question: What will be logged to the console?
