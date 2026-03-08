# TypeScript Generics - Answers

## Question 01
**Answer:**
```
42
hello
number
string
```

**Explanation:**
- Generic function `identity<T>` preserves the type of its argument
- `identity(42)` → T is inferred as number → returns 42
- `identity('hello')` → T is inferred as string → returns 'hello'
- `typeof num` → 'number' (runtime type)
- `typeof str` → 'string' (runtime type)

---

## Question 02
**Answer:**
```
5
3
10
```

**Explanation:**
- Generic constraint `T extends HasLength` requires a `length` property
- String 'hello' has length property → 5
- Array [1, 2, 3] has length property → 3
- Object with length property → 10
- TypeScript ensures only types with `length` can be passed

---

## Question 03
**Answer:**
```
1
a
undefined
```

**Explanation:**
- Generic function returns first element or undefined
- `getFirst([1, 2, 3])` → returns first element → 1
- `getFirst(['a', 'b', 'c'])` → returns first element → 'a'
- `getFirst([])` → empty array, no first element → undefined
- Return type is `T | undefined` to handle empty arrays
