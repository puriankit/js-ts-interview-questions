# TypeScript Advanced Types - Answers

## Question 01
**Answer:**
```
Alice
123
```

**Explanation:**
- Intersection type `Person & Employee` combines both types
- The resulting type has all properties from both Person and Employee
- `employee` object must have: name, age, employeeId, department
- Accessing `employee.name` → 'Alice'
- Accessing `employee.employeeId` → 123

---

## Question 02
**Answer:**
```
Alice
['name', 'age', 'email']
```

**Explanation:**
- Mapped type creates a new type by transforming each property
- `readonly [K in keyof User]` makes all properties readonly
- At runtime, the object behaves normally
- `user.name` → 'Alice'
- `Object.keys(user)` → ['name', 'age', 'email']
- Readonly is a compile-time constraint, not runtime

---

## Question 03
**Answer:**
```
yes
no
```

**Explanation:**
- Conditional types enable type-level logic
- `IsString<T>` checks if T extends string
- `IsString<string>` → 'yes' (string extends string)
- `IsString<number>` → 'no' (number doesn't extend string)
- Variables `a` and `b` are assigned their respective literal types
- At runtime, they're just string values
