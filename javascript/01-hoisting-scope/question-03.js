// 🟡 Difficulty: Medium
// Topic: Function hoisting

foo();

function foo() {
  console.log('Hello');
}

bar();

var bar = function() {
  console.log('World');
};

// Question: What will be logged to the console?
