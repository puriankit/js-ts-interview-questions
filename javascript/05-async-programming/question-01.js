// 🟢 Difficulty: Easy
// Topic: Basic Promise

const promise = new Promise((resolve, reject) => {
  console.log('Promise executor');
  resolve('Success');
});

console.log('Before then');

promise.then(result => {
  console.log(result);
});

console.log('After then');

// Question: What will be logged to the console and in what order?
