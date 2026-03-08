# Quick Start Guide

## 🚀 Getting Started

### Installation

```bash
cd js-ts-interview-questions
npm install
```

### Running Questions

#### JavaScript Questions
```bash
# Run any JavaScript question
node javascript/01-hoisting-scope/question-01.js
node javascript/02-closures/question-01.js
node javascript/05-async-programming/question-04.js
```

#### TypeScript Questions
```bash
# Run any TypeScript question
npx ts-node typescript/01-type-system/question-01.ts
npx ts-node typescript/02-generics/question-01.ts
```

## 📖 How to Practice

### Step-by-Step Approach

1. **Choose a topic** based on what you want to practice
2. **Read the code** carefully without running it
3. **Write down your prediction** of what will be logged
4. **Run the code** to verify your answer
5. **Check the answer file** for detailed explanation
6. **Understand the concept** - don't just memorize the output

### Example Workflow

```bash
# 1. Read the question
cat javascript/01-hoisting-scope/question-01.js

# 2. Think about it and write your answer

# 3. Run it
node javascript/01-hoisting-scope/question-01.js

# 4. Check the explanation
cat answers/javascript/01-hoisting-scope-answers.md
```

## 📂 Repository Structure

```
javascript/
├── 01-hoisting-scope/      # var, let, const, TDZ
├── 02-closures/             # Closure patterns and gotchas
├── 03-this-keyword/         # Context binding, arrow functions
├── 04-prototypes-classes/   # Inheritance, ES6 classes
├── 05-async-programming/    # Promises, async/await, event loop
├── 06-objects-arrays/       # Destructuring, spread, mutation
├── 07-coercion-operators/   # Type coercion, truthy/falsy
└── 08-advanced-concepts/    # Currying, generators, proxies

typescript/
├── 01-type-system/          # Types, unions, assertions
├── 02-generics/             # Generic functions and constraints
└── 03-advanced-types/       # Intersection, mapped, conditional

answers/
├── javascript/              # Detailed explanations for JS
└── typescript/              # Detailed explanations for TS
```

## 🎯 Recommended Learning Path

### Beginner Path
1. Hoisting & Scope (Easy questions)
2. Objects & Arrays (Easy questions)
3. This Keyword (Easy questions)
4. Type Coercion (Easy questions)

### Intermediate Path
1. Closures (All questions)
2. Prototypes & Classes
3. Async Programming (Questions 1-3)
4. TypeScript Type System

### Advanced Path
1. Event Loop (Questions 4-6)
2. Advanced Concepts (All)
3. TypeScript Generics & Advanced Types

## 💡 Tips for Success

- **Don't rush**: Take time to understand each concept
- **Run the code**: Seeing output helps solidify understanding
- **Read explanations**: Even if you got it right, read why
- **Practice regularly**: Consistency beats cramming
- **Test yourself**: Try to explain concepts to others

## 🔥 Common Interview Topics

Most frequently asked concepts:
- Event Loop & Microtasks vs Macrotasks
- Closures in loops
- `this` binding and arrow functions
- Promise chaining and async/await
- Hoisting with var/let/const
- Type coercion edge cases

## 📝 Track Your Progress

Create a simple checklist:
```markdown
## JavaScript
- [ ] Hoisting & Scope (5 questions)
- [ ] Closures (4 questions)
- [ ] This Keyword (5 questions)
- [ ] Prototypes & Classes (4 questions)
- [ ] Async Programming (6 questions)
- [ ] Objects & Arrays (5 questions)
- [ ] Coercion & Operators (5 questions)
- [ ] Advanced Concepts (5 questions)

## TypeScript
- [ ] Type System (4 questions)
- [ ] Generics (3 questions)
- [ ] Advanced Types (3 questions)
```

## 🤝 Need Help?

- Check the answer files for detailed explanations
- Review the CONTRIBUTING.md for question format
- Open an issue if you find errors or have suggestions

Happy learning! 🎉
