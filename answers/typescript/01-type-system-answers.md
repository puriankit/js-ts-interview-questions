# TypeScript Type System - Answers

## Question 01
**Answer:**
```
number
```

**Explanation:**
- TypeScript infers `x` as type `number` from the initial value `10`
- `typeof` is a JavaScript operator that returns the runtime type
- At runtime, `x` is a number, so `typeof x` returns 'number'

---

## Question 02
**Answer:**
```
String: HELLO
Number: 42.00
```

**Explanation:**
- Union type `StringOrNumber` allows either string or number
- Type narrowing with `typeof` checks the actual type at runtime
- First call: `value` is string → calls `toUpperCase()` → 'HELLO'
- Second call: `value` is number → calls `toFixed(2)` → '42.00'

---

## Question 03
**Answer:**
```
5
string
```

**Explanation:**
- Type assertion tells TypeScript to treat `value` as a string
- `(value as string).length` → 5 (length of 'Hello')
- `typeof value` returns the actual runtime type → 'string'
- Type assertions don't change runtime behavior, only compile-time checking

---

## Question 04
**Answer:**
```
Loading...
Done!
```

**Explanation:**
- Literal types create a type from specific values
- `Status` can only be 'pending', 'success', or 'error'
- First call: status is 'pending' → logs 'Loading...'
- Second call: status is 'success' → logs 'Done!'
- TypeScript ensures only valid status values are passed
