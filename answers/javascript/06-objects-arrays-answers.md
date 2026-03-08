# Objects & Arrays - Answers

## Question 01
**Answer:**
```
20
20
```

**Explanation:**
- Objects are reference types
- `obj2 = obj1` creates a reference, not a copy
- Both variables point to the same object in memory
- Modifying `obj2.value` also changes `obj1.value`
- Both log 20

---

## Question 02
**Answer:**
```
1
2
undefined
```

**Explanation:**
- Destructuring extracts properties from objects
- `a` exists in obj → 1
- `b` doesn't exist, uses default value → 2
- `c` doesn't exist and has no default → undefined

---

## Question 03
**Answer:**
```
{ a: 1, b: 3, c: 4 }
```

**Explanation:**
- Spread operator merges objects left to right
- `obj1` contributes `a: 1, b: 2`
- `obj2` contributes `b: 3, c: 4`
- Property `b` from `obj2` overwrites `b` from `obj1`
- Final result: `{ a: 1, b: 3, c: 4 }`

---

## Question 04
**Answer:**
```
4
[1, 2, 3, 4]
[2, 4, 6, 8]
[1, 2, 3, 4]
[2, 3]
[1, 4]
```

**Explanation:**
- `push()` mutates array, returns new length → 4, arr is [1,2,3,4]
- `map()` doesn't mutate, returns new array → [2,4,6,8], arr unchanged
- `splice(1, 2)` mutates array, removes elements at index 1-2
  - Returns removed elements → [2, 3]
  - arr becomes [1, 4]

---

## Question 05
**Answer:**
```
Alice
NYC
{ city: 'NYC', country: 'USA' }
```

**Explanation:**
- Nested destructuring extracts values at different levels
- `name` extracts from top level → 'Alice'
- `address: { city }` extracts `city` from nested object → 'NYC'
- `address` also extracts the entire address object
- You can extract both the nested property and the parent object
