# TypeScript Tutorials: Enums, Union Types, and Intersection Types

## Enums

Enums allow you to define a set of named constants. They make code more readable and intent clear, especially for sets of related values.

### Example

}
```typescript
enum Status {
  Valid = "VALID",
  Invalid = "INVALID"
}

type Result = {
  value: number | string;
  status: Status;
};

function checkValue(val: number | string): Result {
  if (typeof val === "number") {
    return {
      value: val,
      status: val > 0 ? Status.Valid : Status.Invalid
    };
  } else {
    return {
      value: val,
      status: val.length > 0 ? Status.Valid : Status.Invalid
    };
  }
}
```
let color: Color = Color.Blue;
```

#### Enum with Function
```typescript
function getStatusMessage(status: Status): string {
  return status === Status.Success ? "Operation succeeded" : "Operation failed";
}
```

### Use Cases
- Representing states (e.g., loading, success, error)
- Defining options (e.g., user roles, access levels)

---

## Union Types

Union types let you specify that a variable can be one of several types.

### Example

```typescript
function printId(id: number | string) {
  console.log("ID:", id);
}

printId(101);
printId("abc");
```

#### Union with Arrays
```typescript
let values: (number | string)[] = [1, "two", 3, "four"];
```

#### Union in Function Return Type
```typescript
function getValue(flag: boolean): number | string {
  return flag ? 42 : "forty-two";
}
```

#### Union in Object Property
```typescript
type ApiResponse = {
  data: string | null;
  error: string | null;
};
```

### Use Cases
- Handling multiple input types
- Flexible function parameters

---

## Intersection Types

Intersection types combine multiple types into one. The resulting type has all properties of the intersected types.

### Example

```typescript
type Person = {
  name: string;
};

type Employee = {
  employeeId: number;
};

// Intersection type
const staff: Person & Employee = {
  name: "Alice",
  employeeId: 123
};
```

#### Intersection with Interfaces
```typescript
interface Drivable {
  drive(): void;
}

interface Flyable {
  fly(): void;
}

type FlyingCar = Drivable & Flyable;

const myFlyingCar: FlyingCar = {
  drive() {
    console.log("Driving...");
  },
  fly() {
    console.log("Flying...");
  }
};
```

#### Intersection for React Props
```typescript
type WithLoading = {
  loading: boolean;
};

type WithData<T> = {
  data: T;
};

type Props = WithLoading & WithData<string[]>;

const props: Props = {
  loading: false,
  data: ["a", "b"]
};
```

### Use Cases
- Composing objects with multiple roles
- Extending interfaces or types

---

## Summary
- **Enums**: Named constants for sets of values
- **Union Types**: Variable can be one of several types
- **Intersection Types**: Variable must satisfy multiple types


Use these features to write expressive, type-safe TypeScript code.

---

## Assessment Test: Enums, Union Types, and Intersection Types

Test your understanding of the concepts covered above.

### 1. Multiple Choice

**Which of the following is a valid union type declaration in TypeScript?**

A) `let value: number & string;`

B) `let value: number | string;`

C) `let value: number, string;`

D) `let value: number or string;`

<details>
<summary>Answer</summary>

B) `let value: number | string;`

</details>

### 2. Code Output

What will be the output of the following code?

```typescript
enum Status {
  Ready = "READY",
  Waiting = "WAITING"
}

function printStatus(status: Status) {
  console.log(status);
}

printStatus(Status.Waiting);
```

<details>
<summary>Answer</summary>

WAITING

</details>

### 3. Short Answer

### 4. Code Test

Write a TypeScript function that takes a parameter of type `number | string` and returns an object that includes the original value and a status from the following enum:

```typescript
enum Status {
  Valid = "VALID",
  Invalid = "INVALID"
}
```

The function should return an object of type:

```typescript
type Result = {
  value: number | string;
  status: Status;
};
```

If the value is a non-empty string or a positive number, status should be `Status.Valid`, otherwise `Status.Invalid`.

#### Example usage:
```typescript
checkValue(5); // { value: 5, status: Status.Valid }
checkValue(0); // { value: 0, status: Status.Invalid }
checkValue("hello"); // { value: "hello", status: Status.Valid }
checkValue(""); // { value: "", status: Status.Invalid }
```


How does an intersection type differ from a union type in TypeScript?

<details>
<summary>Answer</summary>

An intersection type (`&`) combines multiple types into one, requiring all properties to be present. A union type (`|`) allows a value to be any one of the specified types.

</details>
