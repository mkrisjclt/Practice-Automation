import { test, expect } from '@playwright/test';

// Test for Enums, Union, and Intersection Types

enum Status {
  Archived = 1,
  NonArchived = 0
}

type ApiResponse = {
  data: string | null;
  error: string | null;
};

type Person = {
  name: string;
};

type Employee = {
  employeeId: number;
};

const staff: Person & Employee = {
  name: 'Alice',
  employeeId: 123
};

test('should handle enums, union, and intersection types', async () => {
  // Enum usage
  const status: Status = Status.Archived;
  expect(status).toBe(0);

  // Union type usage
  const response: ApiResponse = { data: 'result', error: null };
  expect(typeof response.data === 'string' || response.data === null).toBeTruthy();
  expect(response.error).toBeNull();

  // Intersection type usage
  expect(staff.name).toBe('Alice');
  expect(staff.employeeId).toBe(123);
});

enum Status1 {
  Valid = "VALID",
  Invalid = "INVALID"
}

type Result1 = {
  value: number | string;
  status: Status1;
};

function checkValue(val: number | string): Result1 {
  if (typeof val === "number") {
    return {
      value: val,
      status: val > 0 ? Status1.Valid : Status1.Invalid
    };
  } else {
    return {
      value: val,
      status: val.length > 0 ? Status1.Valid : Status1.Invalid
    };
  }
}

test ('should check value and return correct status', async () => {
  const result1 = checkValue(5);
  expect(result1.value).toBe('');
  expect(result1.status).toBe(Status1.Invalid);
}); 