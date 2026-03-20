import { test, expect } from "@playwright/test";
import { Calculator } from "../../classes/calculator";

test.describe("Calculator Test", () => {
  test("Add two numbers", () => {
    const calc = new Calculator();
    const addTwoNumbers = calc.add(2, 2);
    expect(addTwoNumbers).toBe(4);
  });

  // create methods for the following:
  // - - subtraction
  // * - multiplication
  // / - division
  // create tests for each method

  test("Odd or even", () => {
    const calc = new Calculator();
    expect(calc.oddOrEven(5)).toBe("ODD");
    expect(calc.fruits("B")).toBe("Banana");
    calc.exam("passed");
  });

  //create method that takes a number
  //return greater than 100 or less than 100
  // > - greater than
  // < - less than
  // >= - greater than or equal to
  // <= - less than or equal to
  // == - equal
  // != - not equal
});
