// 🔴 Difficulty: Hard
// Topic: Nested object destructuring

const user = {
  name: 'Alice',
  address: {
    city: 'NYC',
    country: 'USA'
  }
};

const { name, address: { city }, address } = user;

console.log(name);
console.log(city);
console.log(address);

// Question: What will be logged to the console?
