# Closures - Answers

## Question 01
**Answer:**
```
1
2
3
```

**Explanation:**
- `inner` function forms a closure over the `count` variable
- Each call to `counter()` increments the same `count` variable
- The `count` variable persists between calls due to closure

---

## Question 02
**Answer:**
```
3
3
3
```

**Explanation:**
- All three functions share the same `i` variable (due to `var`)
- By the time any function is called, the loop has completed and `i` is `3`
- Each function logs the current value of `i`, which is `3`
- This is a classic closure gotcha with `var` in loops

---

## Question 03
**Answer:**
```
0
1
2
```

**Explanation:**
- IIFE (Immediately Invoked Function Expression) creates a new scope for each iteration
- Each IIFE captures its own copy of `i` (passed as parameter `x`)
- The returned function closes over its specific `x` value
- This is the classic solution to the closure-in-loop problem (pre-ES6)

---

## Question 04
**Answer:**
```
2
1
```

**Explanation:**
- Each call to `makeCounter()` creates a new execution context with its own `count`
- `counter1` and `counter2` have independent `count` variables
- `counter1` is incremented twice: 0 → 1 → 2
- `counter2` is incremented once: 0 → 1
- This demonstrates that closures maintain separate state
