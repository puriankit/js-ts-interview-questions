// 🟡 Difficulty: Medium
// Topic: Prototype inheritance

function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  console.log(this.name + ' makes a sound');
};

function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}

Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.speak = function() {
  console.log(this.name + ' barks');
};

const dog = new Dog('Buddy', 'Golden Retriever');
dog.speak();
console.log(dog instanceof Dog);
console.log(dog instanceof Animal);

// Question: What will be logged to the console?
