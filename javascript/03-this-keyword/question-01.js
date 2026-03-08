// 🟢 Difficulty: Easy
// Topic: this in object method

const obj = {
  name: 'Alice',
  greet: function() {
    console.log(this.name);
  }
};

obj.greet();

// Question: What will be logged to the console?
