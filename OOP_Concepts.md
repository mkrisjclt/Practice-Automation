# Object-Oriented Programming (OOP) Concepts

This document explains the four fundamental OOP concepts as demonstrated in this TypeScript/Playwright project.

---

## 1. Encapsulation

**Definition:** Encapsulation is the bundling of data (properties) and methods that operate on that data within a single unit (class), while restricting direct access to some of the object's components.

### Benefits:
- Data hiding and protection
- Controlled access to internal state
- Prevents unintended modifications
- Improves maintainability

### Example from Project:

**File:** [classes/animal.ts](classes/animal.ts)

```typescript
export class Animal {
    name: string;
    species: string;
    private numberOfLegs: number; // Private property - cannot be accessed directly

    constructor(name: string, species: string, numberOfLegs: number) {
        this.name = name;
        this.species = species;
        this.numberOfLegs = numberOfLegs;
    }

    // Public method provides controlled access to private property
    getLegs(): number {
        return this.numberOfLegs;
    }
}
```

**Key Points:**
- `numberOfLegs` is marked as `private`, making it inaccessible from outside the class
- The `getLegs()` method provides controlled, read-only access to the private property
- This prevents external code from directly modifying the number of legs

---

## 2. Inheritance

**Definition:** Inheritance allows a class (child/derived class) to inherit properties and methods from another class (parent/base class), promoting code reuse and establishing hierarchical relationships.

### Benefits:
- Code reusability
- Logical hierarchy
- Extensibility
- Reduces redundancy

### Example from Project:

**File:** [classes/dog.ts](classes/dog.ts)

```typescript
import { Animal } from "./animal";

// Dog class extends Animal, inheriting all its properties and methods
export class Dog extends Animal {
    // New method specific to Dog
    bark(): string {
        return `${this.name} barks! Woof!`;
    }

    // Override inherited method (Polymorphism)
    speciesInfo(): string {
        return `${this.name} is a ${this.species} and loves to bark.`;
    }
}
```

**Key Points:**
- `Dog` extends `Animal` using the `extends` keyword
- Dog inherits `name`, `species`, `numberOfLegs`, `getLegs()`, and `makeSound()` from Animal
- Dog adds its own method `bark()`
- Dog can access inherited properties like `this.name` and `this.species`

**Usage:**
```typescript
const myDog = new Dog("Buddy", "Golden Retriever", 4);
myDog.makeSound();     // Inherited from Animal
myDog.bark();          // Specific to Dog
myDog.getLegs();       // Returns 4 (inherited method)
```

---

## 3. Polymorphism

**Definition:** Polymorphism allows objects of different types to be treated uniformly while maintaining their specific behaviors. It enables method overriding and interface implementation.

### Types:
1. **Method Overriding:** Subclass provides specific implementation of a method defined in parent class
2. **Interface Implementation:** Different classes implement the same interface with different behaviors

### Benefits:
- Flexibility in code design
- Easier to extend functionality
- Reduces code duplication
- Enables dynamic behavior

### Example from Project:

#### Method Overriding (Runtime Polymorphism)

**File:** [classes/dog.ts](classes/dog.ts)

```typescript
export class Dog extends Animal {
    // Polymorphism - overriding the speciesInfo method
    speciesInfo(): string {
        return `${this.name} is a ${this.species} and loves to bark.`;
    }
}
```

**Original method in Animal:**
```typescript
speciesInfo(): string {
    return `${this.name} is a ${this.species}.`;
}
```

**Key Points:**
- Dog overrides the `speciesInfo()` method from Animal
- Same method name, but different implementation
- When called on a Dog instance, the Dog's version executes

#### Interface Polymorphism

**Files:** [interfaces/IVehicle.ts](interfaces/IVehicle.ts) and [classes/vehicle.ts](classes/vehicle.ts)

```typescript
// Multiple classes implement the same interface differently
export class Car implements IVehicle {
    start(): void {
        console.log(`${this.brand} ${this.model} engine started`);
    }
}

export class Bicycle implements IVehicle {
    start(): void {
        console.log(`${this.brand} ${this.model} - Start pedaling!`);
    }
}

// Same method signature, different implementations
function operateVehicle(vehicle: IVehicle): void {
    vehicle.start(); // Calls appropriate implementation based on actual type
}
```

---

## 4. Abstraction

**Definition:** Abstraction means hiding complex implementation details and showing only the essential features of an object. In TypeScript, this is achieved through interfaces and abstract classes.

### Benefits:
- Reduces complexity
- Increases code flexibility
- Enables loose coupling
- Defines clear contracts

### Example from Project:

**File:** [interfaces/IVehicle.ts](interfaces/IVehicle.ts)

```typescript
// Interface defines the abstraction - what a vehicle MUST do
export interface IVehicle {
    brand: string;
    model: string;
    start(): void;
    stop(): void;
    getInfo(): string;
}
```

**Implementations:** [classes/vehicle.ts](classes/vehicle.ts)

```typescript
// Car implements the interface
export class Car implements IVehicle {
    constructor(
        public brand: string,
        public model: string,
        private fuelType: string
    ) {}

    start(): void {
        console.log(`${this.brand} ${this.model} engine started with ${this.fuelType}`);
    }

    stop(): void {
        console.log(`${this.brand} ${this.model} engine stopped`);
    }

    getInfo(): string {
        return `Car: ${this.brand} ${this.model} (${this.fuelType})`;
    }
}

// Bicycle implements the same interface differently
export class Bicycle implements IVehicle {
    constructor(
        public brand: string,
        public model: string,
        private gears: number
    ) {}

    start(): void {
        console.log(`${this.brand} ${this.model} - Start pedaling!`);
    }

    stop(): void {
        console.log(`${this.brand} ${this.model} - Apply brakes and stop pedaling`);
    }

    getInfo(): string {
        return `Bicycle: ${this.brand} ${this.model} (${this.gears} gears)`;
    }
}
```

**Using Abstraction:**

```typescript
// Function works with any IVehicle - doesn't care about implementation
export function operateVehicle(vehicle: IVehicle): void {
    console.log(vehicle.getInfo());
    vehicle.start();
    vehicle.stop();
}

// Usage
const car = new Car("Toyota", "Camry", "Gasoline");
const bike = new Bicycle("Trek", "FX 3", 21);

operateVehicle(car);   // Works with Car
operateVehicle(bike);  // Works with Bicycle
```

**Key Points:**
- `IVehicle` interface defines a contract (what methods must exist)
- Both `Car` and `Bicycle` must implement all interface methods
- `operateVehicle()` function doesn't need to know the specific type
- New vehicle types can be added without changing existing code

---

## Summary Table

| Concept | Purpose | Example in Project |
|---------|---------|-------------------|
| **Encapsulation** | Hide internal data, control access | `private numberOfLegs` in Animal class |
| **Inheritance** | Reuse code, create hierarchies | Dog extends Animal |
| **Polymorphism** | Same interface, different implementations | Dog overrides `speciesInfo()`, IVehicle implementations |
| **Abstraction** | Hide complexity, define contracts | IVehicle interface with Car/Bicycle implementations |

---

## Testing OOP Concepts

The project includes comprehensive tests demonstrating these concepts:

- **[tests/testAnimal.spec.ts](tests/testAnimal.spec.ts)** - Tests encapsulation and basic class structure
- **[tests/testVehicle.spec.ts](tests/testVehicle.spec.ts)** - Tests abstraction, polymorphism, and interface implementation

Run tests with:
```bash
npx playwright test
```

---

## Real-World Benefits

1. **Maintainability:** Changes to internal implementation don't affect external code
2. **Scalability:** Easy to add new classes (e.g., new vehicle types)
3. **Reusability:** Inherited methods don't need to be rewritten
4. **Flexibility:** Swap implementations without changing calling code
5. **Security:** Private members prevent unauthorized access

---

*Last Updated: February 11, 2026*