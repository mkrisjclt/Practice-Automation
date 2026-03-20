import { test, expect } from "@playwright/test";
import {
    ArrayExamples,
    demonstrateForLoop,
    demonstrateForInLoop,
    demonstrateForOfLoop,
    demonstrateWhileLoop,
    demonstrateDoWhileLoop,
    demonstrateForEach,
    demonstrateMap,
    demonstrateFilter,
    demonstrateReduce,
    demonstrateFindAndFindIndex,
    demonstrateSomeAndEvery,
    demonstrateNestedLoops,
    demonstrateBreakAndContinue,
    StudentGrades
} from "../../classes/ArraysAndLoops";

test.describe("Arrays and Loops Examples", () => {
    
    test("demonstrateForLoop - basic for loop variations", () => {
        console.log("Testing FOR LOOP:");
        demonstrateForLoop();
        expect(true).toBe(true);
    });

    test("demonstrateForInLoop - iterating over object and array keys", () => {
        console.log("Testing FOR...IN LOOP:");
        demonstrateForInLoop();
        expect(true).toBe(true);
    });

    test("demonstrateForOfLoop - iterating over array values", () => {
        console.log("Testing FOR...OF LOOP:");
        demonstrateForOfLoop();
        expect(true).toBe(true);
    });

    test("demonstrateWhileLoop - basic while loop", () => {
        console.log("Testing WHILE LOOP:");
        demonstrateWhileLoop();
        expect(true).toBe(true);
    });

    test("demonstrateDoWhileLoop - do-while loop executes at least once", () => {
        console.log("Testing DO...WHILE LOOP:");
        demonstrateDoWhileLoop();
        expect(true).toBe(true);
    });

    test("demonstrateForEach - array forEach method", () => {
        console.log("Testing FOREACH:");
        demonstrateForEach();
        expect(true).toBe(true);
    });

    test("demonstrateMap - transform array elements", () => {
        console.log("Testing MAP:");
        const result = demonstrateMap();
        expect(result).toEqual([2, 4, 6, 8, 10]);
    });

    test("demonstrateFilter - filter array elements", () => {
        console.log("Testing FILTER:");
        const result = demonstrateFilter();
        expect(result).toEqual([2, 4, 6, 8, 10]);
        expect(result.length).toBe(5);
    });

    test("demonstrateReduce - sum array elements using reduce", () => {
        console.log("Testing REDUCE:");
        const result = demonstrateReduce();
        expect(result).toBe(15); // 1+2+3+4+5
    });

    test("demonstrateFindAndFindIndex - find elements and their indices", () => {
        console.log("Testing FIND AND FINDINDEX:");
        demonstrateFindAndFindIndex();
        expect(true).toBe(true);
    });

    test("demonstrateSomeAndEvery - check array conditions", () => {
        console.log("Testing SOME AND EVERY:");
        demonstrateSomeAndEvery();
        expect(true).toBe(true);
    });

    test("demonstrateNestedLoops - nested for loops and forEach", () => {
        console.log("Testing NESTED LOOPS:");
        demonstrateNestedLoops();
        expect(true).toBe(true);
    });

    test("demonstrateBreakAndContinue - break and continue statements", () => {
        console.log("Testing BREAK AND CONTINUE:");
        demonstrateBreakAndContinue();
        expect(true).toBe(true);
    });
});

test.describe("Practical Example: Student Grades", () => {
    let grades: StudentGrades;

    test.beforeEach(() => {
        grades = new StudentGrades();
    });

    test("calculate average grade correctly", () => {
        const average = grades.getAverageGrade();
        expect(average).toBeCloseTo(87.6, 1); // (85+92+78+95+88)/5
    });

    test("get top students above threshold", () => {
        const topStudents = grades.getTopStudents(90);
        expect(topStudents).toEqual(["Bob", "Diana"]);
    });

    test("verify all students passed", () => {
        const allPassed = grades.allPassed();
        expect(allPassed).toBe(true);
    });

    test("print all grades without errors", () => {
        // This test ensures the method runs without throwing an error
        expect(() => grades.printAllGrades()).not.toThrow();
    });

    test("filter and map grades in combination", () => {
        // Get names of students with grades above 85
        const highAchievers = grades.students
            .filter((student) => student.grade > 85)
            .map((student) => student.name);
        
        expect(highAchievers).toEqual(["Bob", "Diana", "Eve"]);
    });
});

test.describe("Array Declaration Examples", () => {
    test("create arrays with different syntax", () => {
        const arrayExample = new ArrayExamples();
        
        expect(arrayExample.numbers).toEqual([1, 2, 3, 4, 5]);
        console.log(arrayExample.numbers);
        expect(arrayExample.fruits).toEqual(["apple", "banana", "orange", "grape"]);
        console.log(arrayExample.fruits);
        expect(arrayExample.colors).toEqual(["red", "green", "blue"]);
        console.log(arrayExample.colors);
        expect(arrayExample.emptyArray).toEqual([]);
        console.log(arrayExample.emptyArray);
        expect(arrayExample.repeatedValues).toEqual([0, 0, 0, 0, 0]);
         console.log(arrayExample.repeatedValues);
    });

    test("create array with repeated values", () => {
        const arrayExample = new ArrayExamples();
        expect(arrayExample.repeatedValues).toEqual([0, 0, 0, 0, 0]);
    });

    test("create array from range", () => {
        const arrayExample = new ArrayExamples();
        expect(arrayExample.range).toEqual([1, 2, 3, 4, 5]);
    });

    test("work with mixed type array", () => {
        const arrayExample = new ArrayExamples();
        expect(arrayExample.mixed.length).toBe(4);
        expect(arrayExample.mixed[0]).toBe("hello");
        expect(arrayExample.mixed[1]).toBe(42);
    });

    //Problem 1.3
    test("while loop counting and multiplying", () => {
        let count = 1;
        while (count <= 5) {
            const result = count * 2;
            console.log(`${result}`);
            count++;
        }
        expect(true).toBe(true);
    });

    //Problem 4.3
    test("loop 1-20 with continue and break", () => {
        for (let i = 1; i <= 20; i++) {
            if (i % 3 === 0) {
                continue;
            }
            if (i > 15) {
                break;
            }
            console.log(i);
        }
        expect(true).toBe(true);
    });
});
