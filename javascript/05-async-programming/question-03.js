// 🟡 Difficulty: Medium
// Topic: Async/Await

async function test() {
  console.log('Start');
  
  const result = await Promise.resolve('Async result');
  console.log(result);
  
  console.log('End');
}

console.log('Before');
test();
console.log('After');

// Question: What will be logged to the console and in what order?
