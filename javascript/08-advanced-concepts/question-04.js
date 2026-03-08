// 🔴 Difficulty: Hard
// Topic: Proxy

const target = {
  name: 'Alice',
  age: 25
};

const handler = {
  get(target, prop) {
    console.log(`Getting ${prop}`);
    return target[prop];
  },
  set(target, prop, value) {
    console.log(`Setting ${prop} to ${value}`);
    target[prop] = value;
    return true;
  }
};

const proxy = new Proxy(target, handler);

console.log(proxy.name);
proxy.age = 26;
console.log(proxy.age);

// Question: What will be logged to the console?
