// 🟡 Difficulty: Medium
// Topic: Union types

type StringOrNumber = string | number;

function print(value: StringOrNumber) {
  if (typeof value === 'string') {
    console.log('String:', value.toUpperCase());
  } else {
    console.log('Number:', value.toFixed(2));
  }
}

print('hello');
print(42);

// Question: What will be logged to the console?
