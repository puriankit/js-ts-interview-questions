// 🔴 Difficulty: Hard
// Topic: Intersection types

type Person = {
  name: string;
  age: number;
};

type Employee = {
  employeeId: number;
  department: string;
};

type PersonEmployee = Person & Employee;

const employee: PersonEmployee = {
  name: 'Alice',
  age: 30,
  employeeId: 123,
  department: 'Engineering'
};

console.log(employee.name);
console.log(employee.employeeId);

// Question: What will be logged to the console?
