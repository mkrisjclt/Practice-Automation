export enum Status {
  Valid = "VALID",
  Invalid = "INVALID",
}

export type Result = {
  value: number | string;
  status: Status;
};

export function checkValue(value: number | string): Result {
  const isValid =
    (typeof value === "string" && value.length > 0) ||
    (typeof value === "number" && value > 0);

  return {
    value,
    status: isValid ? Status.Valid : Status.Invalid,
  };
}