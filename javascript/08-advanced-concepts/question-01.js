// 🔴 Difficulty: Hard
// Topic: Currying

function curry(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

console.log(curry(1)(2)(3));

const add1 = curry(1);
const add1And2 = add1(2);
console.log(add1And2(3));

// Question: What will be logged to the console?
