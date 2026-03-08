// 🔴 Difficulty: Hard
// Topic: Generic constraints

interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(value: T): void {
  console.log(value.length);
}

logLength('hello');
logLength([1, 2, 3]);
logLength({ length: 10, name: 'test' });

// Question: What will be logged to the console?
