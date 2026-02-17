/**
 * Arrays and Loops in TypeScript
 * Demonstrates various array operations and different loop types
 */

// ============================================
// 1. BASIC ARRAY DECLARATION AND INITIALIZATION
// ============================================

export class ArrayExamples {
    // Basic array of numbers
    numbers: number[] = [1, 2, 3, 4, 5];

    // Array of strings
    fruits: string[] = ["apple", "banana", "orange", "grape"];

    // Array with mixed types (not recommended, but possible)
    mixed: (string | number)[] = ["hello", 42, "world", 100];

    // Using Array generic syntax
    colors: Array<string> = ["red", "green", "blue"];

    // Empty array that will be populated
    emptyArray: number[] = [];

    // Array with initial values using Array constructor
    repeatedValues: number[] = Array(5).fill(0); // [0, 0, 0, 0, 0]

    // Array from a range
    range: number[] = Array.from({ length: 5 }, (_, i) => i + 1); // [1, 2, 3, 4, 5]
}

// ============================================
// 2. FOR LOOP
// ============================================

export function demonstrateForLoop(): void {
    console.log("--- FOR LOOP ---");
    
    // Basic for loop
    for (let i = 0; i <= 5; i++) {
        console.log(`Iteration ${i}`);
    }

    // For loop with array access
    const fruits = ["apple", "banana", "orange"];
    for (let i = 1; i <= fruits.length; i++) {
        console.log(`Fruit ${i}: ${fruits[i]}`);
    }

    // For loop with backwards iteration
    for (let i = fruits.length - 1; i >= 0; i--) {
        console.log(`Reverse fruit ${i}: ${fruits[i]}`);
    }

    // For loop with custom increment
    for (let i = 0; i < 10; i += 2) {
        console.log(`Even number: ${i}`);
    }
}

// ============================================
// 3. FOR...IN LOOP
// ============================================

export function demonstrateForInLoop(): void {
    console.log("--- FOR...IN LOOP ---");
    
    const person = { name: "John", age: 30, city: "New York" };
    
    // Iterates over property names (keys)
    for (const key in person) {
        console.log(`${key}: ${person[key as keyof typeof person]}`);
    }

    // For...in with array (not recommended - returns indices as strings)
    const colors = ["red", "green", "blue"];
    for (const index in colors) {
        console.log(`Index ${index}: ${colors[parseInt(index)]}`);
    }
}

// ============================================
// 4. FOR...OF LOOP
// ============================================

export function demonstrateForOfLoop(): void {
    console.log("--- FOR...OF LOOP ---");
    
    const numbers = [10, 20, 30, 40, 50];
    
    // Iterates over values (recommended for arrays)
    for (const num of numbers) {
        console.log(`Number: ${num}`);
    }

    // For...of with strings
    const word = "TypeScript";
    for (const char of word) {
        console.log(`Character: ${char}`);
    }

    // For...of with array entries (value and index)
    const fruits = ["apple", "banana", "orange"];
    for (const [index, fruit] of fruits.entries()) {
        console.log(`${index}: ${fruit}`);
    }
}

// ============================================
// 5. WHILE LOOP
// ============================================

export function demonstrateWhileLoop(): void {
    console.log("--- WHILE LOOP ---");
    
    let i = 0;
    while (i < 5) {
        console.log(`While iteration: ${i}`);
        i++;
    }

    // While loop with condition on array
    const items = ["a", "b", "c", "d"];
    let index = 0;
    while (index < items.length) {
        console.log(`Item: ${items[index]}`);
        index++;
    }
}

// ============================================
// 6. DO...WHILE LOOP
// ============================================

export function demonstrateDoWhileLoop(): void {
    console.log("--- DO...WHILE LOOP ---");
    
    let i = 0;
    do {
        console.log(`Do-while iteration: ${i}`);
        i++;
    } while (i < 5);

    // Do-while executes at least once, even if condition is false
    let value = 10;
    do {
        console.log(`Value: ${value}`);
        value++;
    } while (value < 5); // Executes once even though condition is false
}

// ============================================
// 7. ARRAY.FOREACH()
// ============================================

export function demonstrateForEach(): void {
    console.log("--- ARRAY.FOREACH() ---");
    
    const numbers = [1, 2, 3, 4, 5];
    
    // Basic forEach
    numbers.forEach((num) => {
        console.log(`Number: ${num}`);
    });

    // forEach with index
    const fruits = ["apple", "banana", "orange"];
    fruits.forEach((fruit, index) => {
        console.log(`${index}: ${fruit}`);
    });

    // forEach with array parameter
    numbers.forEach((num, index, arr) => {
        console.log(`Number ${num} is at index ${index} in array ${arr}`);
    });
}

// ============================================
// 8. ARRAY.MAP()
// ============================================

export function demonstrateMap(): number[] {
    console.log("--- ARRAY.MAP() ---");
    
    const numbers = [1, 2, 3, 4, 5];
    
    // Transform each element
    const doubled = numbers.map((num) => num * 2);
    console.log(`Doubled: ${doubled}`);
    
    return doubled;
}

// ============================================
// 9. ARRAY.FILTER()
// ============================================

export function demonstrateFilter(): number[] {
    console.log("--- ARRAY.FILTER() ---");
    
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    
    // Filter even numbers
    const evenNumbers = numbers.filter((num) => num % 2 === 0);
    console.log(`Even numbers: ${evenNumbers}`);
    
    return evenNumbers;
}

// ============================================
// 10. ARRAY.REDUCE()
// ============================================

export function demonstrateReduce(): number {
    console.log("--- ARRAY.REDUCE() ---");
    
    const numbers = [1, 2, 3, 4, 5];
    
    // Sum all elements
    const sum = numbers.reduce((accumulator, currentValue) => {
        return accumulator + currentValue;
    }, 0);
    console.log(`Sum: ${sum}`);
    
    return sum;
}

// ============================================
// 11. ARRAY.FIND() AND ARRAY.FINDINDEX()
// ============================================

export function demonstrateFindAndFindIndex(): void {
    console.log("--- ARRAY.FIND() AND ARRAY.FINDINDEX() ---");
    
    const users = [
        { id: 1, name: "John" },
        { id: 2, name: "Jane" },
        { id: 3, name: "Bob" }
    ];

    // Find first element that matches condition
    const user = users.find((u) => u.id === 2);
    console.log(`Found user: ${user?.name}`);

    // Find index of element
    const index = users.findIndex((u) => u.name === "Bob");
    console.log(`Bob is at index: ${index}`);
}

// ============================================
// 12. ARRAY.SOME() AND ARRAY.EVERY()
// ============================================

export function demonstrateSomeAndEvery(): void {
    console.log("--- ARRAY.SOME() AND ARRAY.EVERY() ---");
    
    const scores = [85, 92, 78, 95, 88];

    // some() - checks if at least one element matches
    const hasPassingScore = scores.some((score) => score >= 90);
    console.log(`Has score >= 90: ${hasPassingScore}`);

    // every() - checks if all elements match
    const allPassing = scores.every((score) => score >= 70);
    console.log(`All scores >= 70: ${allPassing}`);
}

// ============================================
// 13. NESTED LOOPS
// ============================================

export function demonstrateNestedLoops(): void {
    console.log("--- NESTED LOOPS ---");
    
    // Create multiplication table
    for (let i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            console.log(`${i} x ${j} = ${i * j}`);
        }
    }

    // Nested forEach
    const matrix = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9]
    ];

    matrix.forEach((row, rowIndex) => {
        row.forEach((element, colIndex) => {
            console.log(`Element at [${rowIndex}][${colIndex}]: ${element}`);
        });
    });
}

// ============================================
// 14. BREAK AND CONTINUE
// ============================================

export function demonstrateBreakAndContinue(): void {
    console.log("--- BREAK AND CONTINUE ---");
    
    // BREAK - exits the loop
    console.log("Using BREAK:");
    for (let i = 0; i < 10; i++) {
        if (i === 5) {
            console.log("Breaking out of loop");
            break; // Exits loop when i = 5
        }
        console.log(`i = ${i}`);
    }

    // CONTINUE - skips to next iteration
    console.log("Using CONTINUE:");
    for (let i = 0; i < 5; i++) {
        if (i === 2) {
            console.log("Skipping i = 2");
            continue; // Skips this iteration
        }
        console.log(`i = ${i}`);
    }

    // CONTINUE - skips to next iteration
    console.log("Using Return:");
    for (let i = 0; i < 5; i++) {
        if (i === 2) {
            console.log("Return i = 2");
            return; // Skips this iteration
        }
        console.log(`i = ${i}`);
    }
}

// ============================================
// 15. PRACTICAL EXAMPLE: ARRAY OPERATIONS
// ============================================

export class StudentGrades {
    students: { name: string; grade: number }[] = [
        { name: "Alice", grade: 85 },
        { name: "Bob", grade: 92 },
        { name: "Charlie", grade: 78 },
        { name: "Diana", grade: 95 },
        { name: "Eve", grade: 88 }
    ];

    // Get average grade
    getAverageGrade(): number {
        const sum = this.students.reduce((acc, student) => acc + student.grade, 0);
        return sum / this.students.length;
    }

    // Get students with grade above threshold
    getTopStudents(threshold: number): string[] {
        return this.students
            .filter((student) => student.grade > threshold)
            .map((student) => student.name);
    }

    // Check if all students passed (>= 70)
    allPassed(): boolean {
        return this.students.every((student) => student.grade >= 70);
    }

    // Print all grades
    printAllGrades(): void {
        this.students.forEach((student) => {
            console.log(`${student.name}: ${student.grade}`);
        });
    }
}
