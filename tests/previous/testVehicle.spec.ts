import { test, expect } from "@playwright/test";
import { IVehicle } from "../../interfaces/IVehicle";
import { Car, Bicycle, operateVehicle } from "../../classes/vehicle";

test.describe("Vehicle Interface Abstraction Tests", () => {
  test("should create a Car instance implementing IVehicle", () => {
    const car = new Car("Toyota", "Camry", "Gasoline");
    expect(car.brand).toBe("Toyota");
    expect(car.model).toBe("Camry");
    expect(car.getInfo()).toBe("Car: Toyota Camry (Gasoline)");
  });

  test("should create a Bicycle instance implementing IVehicle", () => {
    const bike = new Bicycle("Trek", "FX 3", 21);
    expect(bike.brand).toBe("Trek");
    expect(bike.model).toBe("FX 3");
    expect(bike.getInfo()).toBe("Bicycle: Trek FX 3 (21 gears)");
  });

  test("should work with any vehicle through abstraction", () => {
    const vehicles: IVehicle[] = [
      new Car("Honda", "Civic", "Hybrid"),
      new Bicycle("Giant", "Escape", 18),
      new Car("Tesla", "Model 3", "Electric"),
    ];

    // This demonstrates abstraction - we treat all vehicles the same way
    vehicles.forEach((vehicle) => {
      expect(vehicle.brand).toBeDefined();
      expect(vehicle.model).toBeDefined();
      expect(vehicle.getInfo()).toContain(vehicle.brand);
      vehicle.start();
      vehicle.stop();
    });
  });

  test("should operate any vehicle using the operateVehicle function", () => {
    const car = new Car("Ford", "Mustang", "Gasoline");
    const bike = new Bicycle("Specialized", "Sirrus", 24);

    operateVehicle(car);
    operateVehicle(bike);
  });
});
