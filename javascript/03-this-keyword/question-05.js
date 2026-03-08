// 🔴 Difficulty: Hard
// Topic: this in constructor

function Person(name) {
  this.name = name;
  
  setTimeout(function() {
    console.log(this.name);
  }, 0);
  
  setTimeout(() => {
    console.log(this.name);
  }, 0);
}

new Person('Alice');

// Question: What will be logged to the console?
