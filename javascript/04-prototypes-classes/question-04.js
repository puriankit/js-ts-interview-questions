// 🔴 Difficulty: Hard
// Topic: Static methods and properties

class MathUtils {
  static PI = 3.14159;
  
  static add(a, b) {
    return a + b;
  }
  
  multiply(a, b) {
    return a * b;
  }
}

console.log(MathUtils.PI);
console.log(MathUtils.add(2, 3));

const math = new MathUtils();
console.log(math.multiply(2, 3));
console.log(math.PI);
console.log(math.add(2, 3));

// Question: What will be logged to the console?
