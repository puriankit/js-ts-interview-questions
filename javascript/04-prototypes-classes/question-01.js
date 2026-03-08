// 🟢 Difficulty: Easy
// Topic: Prototype chain

function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  console.log(this.name + ' makes a sound');
};

const dog = new Animal('Dog');
dog.speak();

// Question: What will be logged to the console?
