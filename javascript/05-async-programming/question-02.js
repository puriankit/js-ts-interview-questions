// 🟡 Difficulty: Medium
// Topic: Promise chaining

Promise.resolve(1)
  .then(x => {
    console.log(x);
    return x + 1;
  })
  .then(x => {
    console.log(x);
    return x + 1;
  })
  .then(x => {
    console.log(x);
  });

console.log('End');

// Question: What will be logged to the console and in what order?
