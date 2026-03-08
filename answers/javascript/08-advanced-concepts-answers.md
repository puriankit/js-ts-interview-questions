# Advanced Concepts - Answers

## Question 01
**Answer:**
```
6
6
```

**Explanation:**
- Currying transforms a function with multiple arguments into nested functions
- `curry(1)(2)(3)` → 1 + 2 + 3 = 6
- Partial application: `add1 = curry(1)` fixes first argument
- `add1And2 = add1(2)` fixes second argument
- `add1And2(3)` provides final argument → 6

---

## Question 02
**Answer:**
```
Computing
3
From cache
3
Computing
5
```

**Explanation:**
- Memoization caches function results based on arguments
- First `add(1, 2)`: not in cache, computes → logs 'Computing', returns 3
- Second `add(1, 2)`: in cache → logs 'From cache', returns 3
- `add(2, 3)`: different args, not in cache → logs 'Computing', returns 5

---

## Question 03
**Answer:**
```
Start
1
After 1
2
After 2
3
```

**Explanation:**
- Generator functions pause execution at `yield` statements
- First `next()`: runs until first yield → logs 'Start', returns 1
- Second `next()`: resumes, logs 'After 1', yields 2
- Third `next()`: resumes, logs 'After 2', yields 3
- Generators enable lazy evaluation and iteration control

---

## Question 04
**Answer:**
```
Getting name
Alice
Setting age to 26
Getting age
26
```

**Explanation:**
- Proxy intercepts operations on objects
- `get` trap intercepts property access
- `set` trap intercepts property assignment
- `proxy.name` → triggers get trap → logs 'Getting name', returns 'Alice'
- `proxy.age = 26` → triggers set trap → logs 'Setting age to 26'
- `proxy.age` → triggers get trap → logs 'Getting age', returns 26

---

## Question 05
**Answer:**
```
value1
value2
false
['regular']
2
```

**Explanation:**
- Symbols are unique, even with same description
- `sym1 === sym2` → false (different symbols)
- Symbol properties are not enumerable by `Object.keys()`
- `Object.keys(obj)` → ['regular'] (only string keys)
- `Object.getOwnPropertySymbols(obj).length` → 2 (sym1 and sym2)
- Symbols are useful for creating truly private object properties
