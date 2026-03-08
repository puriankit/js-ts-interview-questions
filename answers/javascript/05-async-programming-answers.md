# Async Programming - Answers

## Question 01
**Answer:**
```
Promise executor
Before then
After then
Success
```

**Explanation:**
- Promise executor runs synchronously immediately
- 'Before then' logs synchronously
- `.then()` callback is scheduled as a microtask
- 'After then' logs synchronously
- After synchronous code completes, microtask queue runs
- 'Success' logs from the `.then()` callback

---

## Question 02
**Answer:**
```
End
1
2
3
```

**Explanation:**
- Promise callbacks are microtasks, executed after synchronous code
- 'End' logs first (synchronous)
- Then the promise chain executes:
  - First `.then()` logs 1, returns 2
  - Second `.then()` logs 2, returns 3
  - Third `.then()` logs 3

---

## Question 03
**Answer:**
```
Before
Start
After
Async result
End
```

**Explanation:**
- 'Before' logs synchronously
- `test()` is called, starts executing
- 'Start' logs synchronously
- `await` pauses the async function, returns control
- 'After' logs synchronously (outside the async function)
- Microtask queue processes: 'Async result' and 'End' log

---

## Question 04
**Answer:**
```
1
4
3
2
```

**Explanation:**
- Synchronous code runs first: 1, 4
- Microtasks (Promises) run before macrotasks (setTimeout)
- Promise callback logs 3
- setTimeout callback logs 2
- **Key concept**: Microtask queue has higher priority than macrotask queue

---

## Question 05
**Answer:**
```
Start
End
Promise 2
Timeout 1
Promise 1
Timeout 2
```

**Explanation:**
1. Synchronous: 'Start', 'End'
2. Microtask queue: 'Promise 2' (scheduled first)
3. Macrotask queue: 'Timeout 1' executes
4. After 'Timeout 1', its Promise schedules 'Promise 1' as microtask
5. Microtask 'Promise 1' executes (microtasks have priority)
6. Finally 'Timeout 2' executes (was scheduled by Promise 2)

---

## Question 06
**Answer:**
```
Race: P2
All: ['P1', 'P2', 'P3']
```

**Explanation:**
- `Promise.race()` resolves with the first settled promise
- P2 resolves after 50ms (fastest) → 'Race: P2'
- `Promise.all()` waits for all promises to resolve
- After 150ms, all promises are resolved → 'All: ['P1', 'P2', 'P3']'
- Race logs first, then All logs after all complete
