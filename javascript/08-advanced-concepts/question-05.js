// 🔴 Difficulty: Hard
// Topic: Symbol and object keys

const sym1 = Symbol('key');
const sym2 = Symbol('key');

const obj = {
  [sym1]: 'value1',
  [sym2]: 'value2',
  regular: 'value3'
};

console.log(obj[sym1]);
console.log(obj[sym2]);
console.log(sym1 === sym2);
console.log(Object.keys(obj));
console.log(Object.getOwnPropertySymbols(obj).length);

// Question: What will be logged to the console?
