// 🔴 Difficulty: Hard
// Topic: Promise.all vs Promise.race

const p1 = new Promise(resolve => setTimeout(() => resolve('P1'), 100));
const p2 = new Promise(resolve => setTimeout(() => resolve('P2'), 50));
const p3 = new Promise(resolve => setTimeout(() => resolve('P3'), 150));

Promise.race([p1, p2, p3]).then(result => {
  console.log('Race:', result);
});

Promise.all([p1, p2, p3]).then(results => {
  console.log('All:', results);
});

// Question: What will be logged to the console and in what order?
