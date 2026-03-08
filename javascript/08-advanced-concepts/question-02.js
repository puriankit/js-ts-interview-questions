// 🔴 Difficulty: Hard
// Topic: Memoization

function memoize(fn) {
  const cache = {};
  return function(...args) {
    const key = JSON.stringify(args);
    if (key in cache) {
      console.log('From cache');
      return cache[key];
    }
    console.log('Computing');
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

const add = memoize((a, b) => a + b);

console.log(add(1, 2));
console.log(add(1, 2));
console.log(add(2, 3));

// Question: What will be logged to the console?
