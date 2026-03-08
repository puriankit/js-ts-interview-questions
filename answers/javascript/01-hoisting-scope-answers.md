# Hoisting & Scope - Answers

## Question 01
**Answer:**
```
undefined
5
```

**Explanation:**
- `var` declarations are hoisted to the top of their scope, but the initialization is not
- The code is interpreted as:
  ```javascript
  var x;
  console.log(x); // undefined
  x = 5;
  console.log(x); // 5
  ```

---

## Question 02
**Answer:**
```
ReferenceError: Cannot access 'a' before initialization
```

**Explanation:**
- `let` and `const` are hoisted but remain in the "Temporal Dead Zone" (TDZ) until initialization
- Accessing them before declaration throws a ReferenceError
- This is different from `var` which returns `undefined`

---

## Question 03
**Answer:**
```
Hello
TypeError: bar is not a function
```

**Explanation:**
- Function declarations are fully hoisted (both declaration and definition)
- `foo()` works because the entire function is hoisted
- `bar` is a variable assigned a function expression
- Only the variable declaration is hoisted (as `undefined`), not the function assignment
- Calling `bar()` tries to invoke `undefined`, causing a TypeError

---

## Question 04
**Answer:**
```
undefined
2
1
```

**Explanation:**
- Inside `test()`, `var x` is hoisted to the top of the function scope
- The function sees its own `x` variable (shadowing the global one)
- First `console.log(x)` prints `undefined` (hoisted but not initialized)
- After `x = 2`, it prints `2`
- Global `x` remains `1`

---

## Question 05
**Answer:**
```
3
3
3
0
1
2
```

**Explanation:**
- `var` has function scope, not block scope
- All closures in the first loop reference the same `i` variable
- By the time setTimeout callbacks execute, `i` is already `3`
- `let` has block scope - each iteration creates a new `j` binding
- Each closure captures its own `j` value (0, 1, 2)
