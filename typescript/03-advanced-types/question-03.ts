// 🔴 Difficulty: Hard
// Topic: Conditional types

type IsString<T> = T extends string ? 'yes' : 'no';

type A = IsString<string>;
type B = IsString<number>;

const a: A = 'yes';
const b: B = 'no';

console.log(a);
console.log(b);

// Question: What will be logged to the console?
