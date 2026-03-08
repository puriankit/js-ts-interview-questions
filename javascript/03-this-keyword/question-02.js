// 🟡 Difficulty: Medium
// Topic: this context loss

const obj = {
  name: 'Alice',
  greet: function() {
    console.log(this.name);
  }
};

const greetFunc = obj.greet;
greetFunc();

// Question: What will be logged to the console?
