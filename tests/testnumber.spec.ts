import { test, expect } from "@playwright/test";
import { checkValue, Status } from "../classes/enum"; 

test.describe("checkValue()", () => {
  test("should return Valid for positive numbers", () => {
    const result = checkValue(5);
    expect(result).toEqual({
      value: 5,
      status: Status.Valid,
    });
  });

  test("should return Invalid for zero", () => {
    const result = checkValue(0);
    expect(result).toEqual({
      value: 0,
      status: Status.Invalid,
    });
  });

  test("should return Valid for non-empty strings", () => {
    const result = checkValue("hello");
    expect(result).toEqual({
      value: "hello",
      status: Status.Valid,
    });
  });

  test("should return Invalid for empty strings", () => {
    const result = checkValue("");
    expect(result).toEqual({
      value: "",
      status: Status.Invalid,
    });
  });

  test("should return Invalid for negative numbers", () => {
    const result = checkValue(-10);
    expect(result).toEqual({
      value: -10,
      status: Status.Invalid,
    });
  });
});