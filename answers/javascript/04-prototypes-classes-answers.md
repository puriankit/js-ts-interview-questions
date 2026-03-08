# Prototypes & Classes - Answers

## Question 01
**Answer:**
```
Dog makes a sound
```

**Explanation:**
- Constructor function creates an object with `name` property
- `speak` method is added to the prototype
- `dog.speak()` finds the method on the prototype chain
- `this.name` refers to the instance's `name` property

---

## Question 02
**Answer:**
```
Buddy barks
true
true
```

**Explanation:**
- `Dog.prototype = Object.create(Animal.prototype)` sets up inheritance
- `Dog` overrides the `speak` method
- `dog.speak()` calls Dog's version → 'Buddy barks'
- `dog instanceof Dog` → true (dog is created from Dog constructor)
- `dog instanceof Animal` → true (Dog.prototype inherits from Animal.prototype)

---

## Question 03
**Answer:**
```
Buddy makes a sound
Buddy barks
```

**Explanation:**
- ES6 classes are syntactic sugar over prototypes
- `super.speak()` calls the parent class's `speak` method
- First line: Animal's speak method → 'Buddy makes a sound'
- Second line: Dog's additional code → 'Buddy barks'

---

## Question 04
**Answer:**
```
3.14159
5
6
undefined
TypeError: math.add is not a function
```

**Explanation:**
- Static properties/methods belong to the class itself, not instances
- `MathUtils.PI` → 3.14159 (static property)
- `MathUtils.add(2, 3)` → 5 (static method)
- `math.multiply(2, 3)` → 6 (instance method)
- `math.PI` → undefined (static properties not on instances)
- `math.add(2, 3)` → TypeError (static methods not on instances)
