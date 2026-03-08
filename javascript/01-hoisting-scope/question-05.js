// 🔴 Difficulty: Hard
// Topic: Block scope with let

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);
}

// Question: What will be logged to the console?
