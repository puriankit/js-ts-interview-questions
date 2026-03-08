// 🔴 Difficulty: Hard
// Topic: Closure with IIFE

function createFunctions() {
  const arr = [];
  for (var i = 0; i < 3; i++) {
    arr.push((function(x) {
      return function() {
        console.log(x);
      };
    })(i));
  }
  return arr;
}

const funcs = createFunctions();
funcs[0]();
funcs[1]();
funcs[2]();

// Question: What will be logged to the console?
