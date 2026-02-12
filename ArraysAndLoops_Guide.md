# Arrays and Loops Guide

This document describes all the array types and loop mechanisms demonstrated in `ArraysAndLoops.ts`.

---

## Table of Contents
1. [Array Types](#array-types)
2. [Loop Types](#loop-types)
3. [Array Methods](#array-methods)
4. [Advanced Concepts](#advanced-concepts)

---

## Array Types

### 1. Basic Number Array
```typescript
numbers: number[] = [1, 2, 3, 4, 5];
```
- **Type**: Strongly typed array of numbers
- **Use Case**: Storing numeric values with type safety

### 2. String Array
```typescript
fruits: string[] = ["apple", "banana", "orange", "grape"];
```
- **Type**: Strongly typed array of strings
- **Use Case**: Storing text values

### 3. Mixed Type Array
```typescript
mixed: (string | number)[] = ["hello", 42, "world", 100];
```
- **Type**: Union type array (string OR number)
- **Use Case**: When array needs multiple data types
- **Note**: Not recommended - better to use typed arrays

### 4. Generic Array Syntax
```typescript
colors: Array<string> = ["red", "green", "blue"];
```
- **Type**: Generic Array<T> syntax (equivalent to string[])
- **Use Case**: Alternative syntax, more verbose

### 5. Empty Array
```typescript
emptyArray: number[] = [];
```
- **Type**: Empty numeric array ready for population
- **Use Case**: Arrays that will be populated later

### 6. Array with Repeated Values
```typescript
repeatedValues: number[] = Array(5).fill(0); // [0, 0, 0, 0, 0]
```
- **Type**: Array filled with identical values
- **Use Case**: Creating arrays with default/initial values

### 7. Array from Range
```typescript
range: number[] = Array.from({ length: 5 }, (_, i) => i + 1); // [1, 2, 3, 4, 5]
```
- **Type**: Array generated from a range
- **Use Case**: Creating sequential arrays without manual iteration

---

## Loop Types

### 1. FOR Loop
```typescript
for (let i = 0; i < 5; i++) {
    console.log(`Iteration ${i}`);
}
```
**Characteristics:**
- Classic C-style loop with initialization, condition, and increment
- Best for: Known number of iterations, index access needed
- Features:
  - Can access array by index
  - Allows backward iteration
  - Supports custom increments (i += 2)

**Examples:**
- Basic forward loop
- Array access with index
- Reverse iteration
- Even number iteration

### 2. FOR...IN Loop
```typescript
for (const key in person) {
    console.log(`${key}: ${person[key]}`);
}
```
**Characteristics:**
- Iterates over **property names (keys)**
- Best for: Objects
- ⚠️ **Not recommended for arrays** - returns indices as strings

**Examples:**
- Object property iteration
- Array indices as strings (not ideal)

### 3. FOR...OF Loop
```typescript
for (const num of numbers) {
    console.log(`Number: ${num}`);
}
```
**Characteristics:**
- Iterates over **values** (not keys)
- Best for: Arrays and iterables
- Cleaner syntax than FOR loop
- Can use destructuring with `.entries()`

**Examples:**
- Array value iteration
- String character iteration
- Array entries with index and value

### 4. WHILE Loop
```typescript
let i = 0;
while (i < 5) {
    console.log(`While iteration: ${i}`);
    i++;
}
```
**Characteristics:**
- Condition checked **before** each iteration
- Best for: Unknown number of iterations, conditional looping
- Requires manual increment

### 5. DO...WHILE Loop
```typescript
do {
    console.log(`Do-while iteration: ${i}`);
    i++;
} while (i < 5);
```
**Characteristics:**
- Code block executes **at least once** before condition check
- Best for: When at least one iteration is guaranteed
- Useful for user input validation loops

### 6. BREAK Statement
```typescript
for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break; // Exits loop immediately
    }
}
```
**Purpose**: Exit/terminate a loop prematurely

### 7. CONTINUE Statement
```typescript
for (let i = 0; i < 5; i++) {
    if (i === 2) {
        continue; // Skips to next iteration
    }
}
```
**Purpose**: Skip current iteration and jump to next

### 8. Nested Loops
```typescript
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }
}
```
**Characteristics:**
- Loop within a loop
- Best for: 2D arrays (matrix), multiplication tables
- Can also nest forEach with forEach

---

## Array Methods

### 1. forEach()
```typescript
numbers.forEach((num, index, arr) => {
    console.log(`Number: ${num}`);
});
```
- **Purpose**: Execute function for each array element
- **Parameters**: (element, index, array)
- **Returns**: undefined
- **Best for**: Side effects (logging, DOM updates)

### 2. map()
```typescript
const doubled = numbers.map((num) => num * 2);
```
- **Purpose**: Transform each element to create new array
- **Returns**: New array with transformed elements
- **Best for**: Data transformation

### 3. filter()
```typescript
const evenNumbers = numbers.filter((num) => num % 2 === 0);
```
- **Purpose**: Create array with elements matching condition
- **Returns**: New array with filtered elements
- **Best for**: Selecting subset of data

### 4. reduce()
```typescript
const sum = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0);
```
- **Purpose**: Combine all elements into single value
- **Parameters**: (accumulator, currentValue), initialValue
- **Returns**: Single accumulated value
- **Best for**: Sum, product, aggregation

### 5. find()
```typescript
const user = users.find((u) => u.id === 2);
```
- **Purpose**: Return first element matching condition
- **Returns**: Element or undefined
- **Best for**: Finding single item

### 6. findIndex()
```typescript
const index = users.findIndex((u) => u.name === "Bob");
```
- **Purpose**: Return index of first element matching condition
- **Returns**: Index or -1 if not found
- **Best for**: Finding position of item

### 7. some()
```typescript
const hasPassingScore = scores.some((score) => score >= 90);
```
- **Purpose**: Check if **at least one** element matches condition
- **Returns**: Boolean (true/false)
- **Best for**: Condition checking (OR logic)

### 8. every()
```typescript
const allPassing = scores.every((score) => score >= 70);
```
- **Purpose**: Check if **all** elements match condition
- **Returns**: Boolean (true/false)
- **Best for**: Validation checks (AND logic)

---

## Advanced Concepts

### Method Chaining
Multiple array methods can be chained together:

```typescript
return this.students
    .filter((student) => student.grade > threshold)
    .map((student) => student.name);
```

### Practical Example: StudentGrades Class
Demonstrates real-world usage with array methods:

| Method | Purpose |
|--------|---------|
| `reduce()` | Calculate average grade |
| `filter() + map()` | Get top students' names |
| `every()` | Verify all students passed |
| `forEach()` | Display all grades |

---

## Loop Selection Guide

| Loop Type | Use Case | Index Access | Early Exit |
|-----------|----------|--------------|-----------|
| **for** | Known iterations, need index | ✅ Yes | ✅ Yes (break) |
| **for...in** | Object properties | ❌ No | ❌ No |
| **for...of** | Array values, clean syntax | ❌ No | ✅ Yes (break) |
| **while** | Condition-based, unknown count | ❌ No | ✅ Yes |
| **do...while** | At least once guarantee | ❌ No | ✅ Yes |
| **forEach()** | Functional, no early exit | ✅ Optional | ❌ No |
| **map()** | Transform data | ✅ Optional | ❌ No |

---

## Summary

**Arrays** in TypeScript can hold different data types with strong typing.

**Loops** allow iteration:
- **Traditional loops** (for, while, do...while) offer control with break/continue
- **Iterator loops** (for...of) offer clean syntax for values
- **Array methods** (forEach, map, filter, reduce) offer functional programming style

Choose the right array type for your data and the right loop for your use case!

---

## Assessment & Practice Problems

### Level 1: Basic Arrays and Loops

#### Problem 1.1: Array Creation and FOR Loop
Create an array of numbers from 1 to 10 and use a for loop to print each number. Then modify it to print only even numbers.

**Expected Output:**
```
2
4
6
8
10
```

---

#### Problem 1.2: FOR...OF Loop with Strings
Given an array of colors: `["red", "blue", "green", "yellow"]`, use a for...of loop to print each color in uppercase.

**Expected Output:**
```
RED
BLUE
GREEN
YELLOW
```

---

#### Problem 1.3: WHILE Loop Counter
Write a while loop that counts from 1 to 5 and multiplies each number by 2. Print the result.

**Expected Output:**
```
2
4
6
8
10
```

---

### Level 2: Array Methods and Filtering

#### Problem 2.1: Using map()
Given an array of prices: `[10, 25, 30, 15, 50]`, use the `map()` method to apply a 10% discount to each price and return the new array.

**Function Signature:**
```typescript
function applyDiscount(prices: number[]): number[] {
    // Your code here
}
```

**Expected Output:** `[9, 22.5, 27, 13.5, 45]`

---

#### Problem 2.2: Using filter() and map() together
Given students array:
```typescript
const students = [
    { name: "Alice", score: 85 },
    { name: "Bob", score: 60 },
    { name: "Charlie", score: 92 },
    { name: "Diana", score: 78 },
    { name: "Eve", score: 55 }
];
```

Filter students with score >= 70, then map to get only their names.

**Function Signature:**
```typescript
function getPassingStudents(students: any[]): string[] {
    // Your code here
}
```

**Expected Output:** `["Alice", "Charlie", "Diana"]`

---

#### Problem 2.3: Using find() and findIndex()
Given the students array above, find the student with the highest score and return their name and score.

**Function Signature:**
```typescript
function topStudent(students: any[]): { name: string; score: number } | undefined {
    // Your code here
}
```

**Expected Output:** `{ name: "Charlie", score: 92 }`

---

### Level 3: Advanced Array Methods

#### Problem 3.1: Using reduce()
Given an array of numbers: `[5, 10, 15, 20, 25]`, use `reduce()` to calculate:
1. The sum of all numbers
2. The product of all numbers
3. An object with sum and product properties

**Function Signature:**
```typescript
function calculateStats(numbers: number[]): { sum: number; product: number } {
    // Your code here
}
```

**Expected Output:** `{ sum: 75, product: 375000 }`

---

#### Problem 3.2: Using some() and every()
Given the students array, write functions to:
1. Check if any student scored above 90
2. Check if all students scored above 50

**Function Signatures:**
```typescript
function hasTopScorer(students: any[]): boolean {
    // Your code here
}

function allPassed(students: any[]): boolean {
    // Your code here
}
```

**Expected Outputs:** 
- `hasTopScorer()`: `true`
- `allPassed()`: `false` (Eve scored 55, which is > 50, so actually true)

---

#### Problem 3.3: Complex Chain Operations
Given a products array:
```typescript
const products = [
    { name: "Laptop", price: 1000, inStock: true },
    { name: "Mouse", price: 25, inStock: false },
    { name: "Keyboard", price: 75, inStock: true },
    { name: "Monitor", price: 300, inStock: true },
    { name: "Headphones", price: 150, inStock: false }
];
```

Filter in-stock items, apply 15% discount, and return an array of objects with name and discounted price.

**Function Signature:**
```typescript
function getDiscountedProducts(products: any[]): { name: string; discountedPrice: number }[] {
    // Your code here
}
```

**Expected Output:**
```typescript
[
    { name: "Laptop", discountedPrice: 850 },
    { name: "Keyboard", discountedPrice: 63.75 },
    { name: "Monitor", discountedPrice: 255 }
]
```

---

### Level 4: Nested Loops and Complex Scenarios

#### Problem 4.1: Nested FOR Loops
Create a multiplication table (5x5) using nested for loops. Print in format: `2 x 3 = 6`

**Expected Output:**
```
1 x 1 = 1
1 x 2 = 2
1 x 3 = 3
...
5 x 5 = 25
```

---

#### Problem 4.2: Nested forEach with Matrix
Given a 2D array (matrix):
```typescript
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
```

Use nested forEach to:
1. Print each element
2. Find the maximum value
3. Calculate the sum of all elements

**Expected Outputs:**
1. All 9 numbers printed individually
2. Maximum: `9`
3. Sum: `45`

---

#### Problem 4.3: Break and Continue
Write a loop that prints numbers 1-20, but:
- Skip multiples of 3 (using continue)
- Stop at 15 (using break)

**Expected Output:**
```
1
2
4
5
7
8
10
11
13
14
```

---

### Level 5: Real-World Application

#### Problem 5.1: E-Commerce Cart System
Create a shopping cart system with the following requirements:

```typescript
interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

class ShoppingCart {
    items: CartItem[] = [
        { id: 1, name: "Laptop", price: 1000, quantity: 1 },
        { id: 2, name: "Mouse", price: 25, quantity: 2 },
        { id: 3, name: "Keyboard", price: 75, quantity: 1 }
    ];

    // TODO: Implement the following methods:
    
    // Calculate total price (price * quantity for each item, then sum)
    calculateTotal(): number {
        // Your code here
    }

    // Apply a 10% discount to all items
    applyDiscount(discountPercent: number): CartItem[] {
        // Your code here
    }

    // Find item by name
    findItem(name: string): CartItem | undefined {
        // Your code here
    }

    // Get all items with quantity > 1
    getMultipleQuantityItems(): CartItem[] {
        // Your code here
    }

    // Print cart summary
    printCartSummary(): void {
        // Use forEach to print: "Item: Laptop | Qty: 1 | Price: $1000 | Subtotal: $1000"
    }
}
```

**Expected Results:**
- `calculateTotal()`: `1200`
- `getMultipleQuantityItems()`: `[{ id: 2, name: "Mouse", ... }]`

---

### Answer Key Guidance

For each problem, verify:
1. **Correct array type** used for data storage
2. **Appropriate loop/method** selected for the task
3. **Expected output** matches requirements
4. **Code readability** with proper naming and formatting
5. **Edge cases** handled (empty arrays, null values, etc.)

**Tips for Assessment:**
- Level 1-2: Focus on syntax and basic method usage
- Level 3: Focus on method selection and chaining
- Level 4: Focus on complex logic and nested structures
- Level 5: Focus on real-world application and integration

---
