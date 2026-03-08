# Type Coercion & Operators - Answers

## Question 01
**Answer:**
```
true
false
true
false
```

**Explanation:**
- `==` performs type coercion, `===` does not
- `1 == '1'` → true (string '1' coerced to number)
- `1 === '1'` → false (different types, no coercion)
- `null == undefined` → true (special case in spec)
- `null === undefined` → false (different types)

---

## Question 02
**Answer:**
```
false
true
false
true
true
false
```

**Explanation:**
- Falsy values: `false`, `0`, `''`, `null`, `undefined`, `NaN`
- `Boolean('')` → false (empty string is falsy)
- `Boolean('0')` → true (non-empty string is truthy)
- `Boolean(0)` → false (zero is falsy)
- `Boolean([])` → true (empty array is truthy!)
- `Boolean({})` → true (empty object is truthy!)
- `Boolean(null)` → false (null is falsy)

---

## Question 03
**Answer:**
```
33
123
123
```

**Explanation:**
- `+` operator: numbers add, then concatenate with string
- `1 + 2 + '3'` → `3 + '3'` → '33'
- `'1' + 2 + 3` → `'12' + 3` → '123' (left-to-right evaluation)
- `1 + '2' + 3` → `'12' + 3` → '123'

---

## Question 04
**Answer:**
```
1
0
1
2
0
0
0
```

**Explanation:**
- `||` returns first truthy value (or last value)
- `&&` returns first falsy value (or last value)
- `??` (nullish coalescing) only checks for null/undefined
- `0 || 1` → 1 (0 is falsy)
- `0 && 1` → 0 (0 is falsy, short-circuits)
- `1 || 2` → 1 (first truthy)
- `1 && 2` → 2 (1 is truthy, returns second)
- `null ?? 0` → 0 (null is nullish)
- `undefined ?? 0` → 0 (undefined is nullish)
- `0 ?? 1` → 0 (0 is NOT nullish, so return it)

---

## Question 05
**Answer:**
```
true
true
true
true
true
```

**Explanation:**
- These are tricky coercion edge cases!
- `[] == ![]` → `[] == false` → `'' == false` → `0 == 0` → true
  - `![]` is false (array is truthy, negated)
  - Array converts to empty string, then to 0
- `[] == false` → true (same as above)
- `'' == false` → `0 == 0` → true
- `0 == false` → true (false coerces to 0)
- `'0' == false` → `0 == 0` → true
