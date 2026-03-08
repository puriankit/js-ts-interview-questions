// 🔴 Difficulty: Hard
// Topic: Generator functions

function* numberGenerator() {
  console.log('Start');
  yield 1;
  console.log('After 1');
  yield 2;
  console.log('After 2');
  yield 3;
  console.log('End');
}

const gen = numberGenerator();
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);

// Question: What will be logged to the console?
