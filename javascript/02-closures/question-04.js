// 🔴 Difficulty: Hard
// Topic: Nested closures

function makeCounter() {
  let count = 0;
  
  return {
    increment: function() {
      count++;
    },
    getCount: function() {
      return count;
    }
  };
}

const counter1 = makeCounter();
const counter2 = makeCounter();

counter1.increment();
counter1.increment();
counter2.increment();

console.log(counter1.getCount());
console.log(counter2.getCount());

// Question: What will be logged to the console?
