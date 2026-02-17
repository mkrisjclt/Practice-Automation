# Logical Operators in TypeScript

Logical operators are used to combine multiple boolean expressions or values and return a single boolean result. TypeScript supports the same logical operators as JavaScript.

## 1. Logical AND (`&&`)
- Returns `true` if both operands are true.

**Example:**
```typescript
const a = true;
const b = false;
console.log(a && b); // false
console.log(a && true); // true
```

## 2. Logical OR (`||`)
- Returns `true` if at least one operand is true.

**Example:**
```typescript
const a = false;
const b = true;
console.log(a || b); // true
console.log(false || false); // false
```

## 3. Logical NOT (`!`)
- Returns `true` if the operand is false, and vice versa.

**Example:**
```typescript
const a = true;
console.log(!a); // false
console.log(!false); // true
```

## 4. Combining Logical Operators
You can combine logical operators to form complex expressions.

**Example:**
```typescript
const x = 5;
const y = 10;
const z = 15;

console.log((x < y) && (y < z)); // true
console.log((x > y) || (z > y)); // true
console.log(!(x === 5)); // false
```

## 5. Short-circuit Evaluation
Logical operators use short-circuit evaluation:
- `&&` stops and returns the first falsy value.
- `||` stops and returns the first truthy value.

**Example:**
```typescript
function sayHello() {
  console.log('Hello!');
  return true;
}

false && sayHello(); // 'sayHello' is not called
true || sayHello();  // 'sayHello' is not called
```

---

Logical operators are essential for control flow and decision-making in TypeScript programs. Use them to write clear and concise boolean logic.
