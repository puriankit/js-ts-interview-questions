// 🟡 Difficulty: Medium
// Topic: Arrow function and this

const obj = {
  name: 'Alice',
  greet: function() {
    const inner = () => {
      console.log(this.name);
    };
    inner();
  }
};

obj.greet();

// Question: What will be logged to the console?
