import { test, expect } from "@playwright/test";

enum Status {
  Valid = "VALID",
  Invalid = "INVALID",
}

type Result = {
  value: number | string;
  status: Status;
};


function checkValue(value: number | string): Result {
  let status: Status;

  if (typeof value === "string") {
    if (value.trim().length > 0) {
      status = Status.Valid;
    } else {
      status = Status.Invalid;
    }
  } else if (typeof value === "number") {
    if (value > 0) {
      status = Status.Valid;
    } else {
      status = Status.Invalid;
    }
  } else {
    status = Status.Invalid;
  }

  return {
    value,
    status
  };
}


// ------- Tests -------
test.describe("checkValue()", () => {
  test("returns Valid for positive numbers", () => {
    expect(checkValue(5)).toEqual({ value: 5, status: Status.Valid });
  });

  test("returns Invalid for zero or negative numbers", () => {
    expect(checkValue(0)).toEqual({ value: 0, status: Status.Invalid });
    expect(checkValue(-1)).toEqual({ value: -1, status: Status.Invalid });
  });

  test("returns Valid for non-empty strings", () => {
    expect(checkValue("hello")).toEqual({ value: "hello", status: Status.Valid });
  });

  test("returns Invalid for empty strings", () => {
    expect(checkValue("")).toEqual({ value: "", status: Status.Invalid });
  });
});


