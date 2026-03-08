// 🔴 Difficulty: Hard
// Topic: Scope and hoisting combination

var x = 1;

function test() {
  console.log(x);
  var x = 2;
  console.log(x);
}

test();
console.log(x);

// Question: What will be logged to the console?
