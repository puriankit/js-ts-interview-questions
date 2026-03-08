# This Keyword - Answers

## Question 01
**Answer:**
```
Alice
```

**Explanation:**
- When a method is called on an object, `this` refers to that object
- `obj.greet()` sets `this` to `obj`
- Therefore `this.name` is `'Alice'`

---

## Question 02
**Answer:**
```
undefined
```

**Explanation:**
- When a function is assigned to a variable and called standalone, it loses its context
- `greetFunc()` is called without an object context
- In non-strict mode, `this` becomes the global object (window/global)
- Global object doesn't have a `name` property, so it's `undefined`
- In strict mode, this would throw an error as `this` would be `undefined`

---

## Question 03
**Answer:**
```
Alice
```

**Explanation:**
- Arrow functions don't have their own `this` binding
- They inherit `this` from the enclosing lexical scope
- `inner` is an arrow function, so it uses `this` from `greet`
- When `obj.greet()` is called, `this` in `greet` is `obj`
- Therefore, `this` in `inner` is also `obj`

---

## Question 04
**Answer:**
```
Alice
Bob
Alice
```

**Explanation:**
- `call()` invokes the function with a specified `this` value
- `greet.call(person1)` sets `this` to `person1` → logs 'Alice'
- `apply()` works the same as `call()` (difference is in additional arguments)
- `greet.apply(person2)` sets `this` to `person2` → logs 'Bob'
- `bind()` creates a new function with `this` permanently bound
- `boundGreet()` always has `this` set to `person1` → logs 'Alice'

---

## Question 05
**Answer:**
```
undefined
Alice
```

**Explanation:**
- First `setTimeout` uses a regular function
  - Regular functions in setTimeout lose their context
  - `this` becomes the global object (or undefined in strict mode)
  - `this.name` is `undefined`
- Second `setTimeout` uses an arrow function
  - Arrow functions inherit `this` from the constructor
  - `this` refers to the newly created Person instance
  - `this.name` is 'Alice'
