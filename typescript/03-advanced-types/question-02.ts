// 🔴 Difficulty: Hard
// Topic: Mapped types

type User = {
  name: string;
  age: number;
  email: string;
};

type ReadonlyUser = {
  readonly [K in keyof User]: User[K];
};

const user: ReadonlyUser = {
  name: 'Alice',
  age: 30,
  email: 'alice@example.com'
};

console.log(user.name);
console.log(Object.keys(user));

// Question: What will be logged to the console?
