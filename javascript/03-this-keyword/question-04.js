// 🔴 Difficulty: Hard
// Topic: this with call, apply, bind

function greet() {
  console.log(this.name);
}

const person1 = { name: 'Alice' };
const person2 = { name: 'Bob' };

greet.call(person1);
greet.apply(person2);

const boundGreet = greet.bind(person1);
boundGreet();

// Question: What will be logged to the console?
