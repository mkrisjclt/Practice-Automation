import { test, expect } from "@playwright/test";
import { Animal } from "../../classes/animal";
import { Dog } from "../../classes/dog";

test.describe("Animal Class Tests", () => {
  test("should create an instance of Animal", () => {
    const cat = new Animal("Garfield", "Cat", 4);
    expect(cat.name).toBe("Garfield");
    expect(cat.species).toBe("Cat");
    expect(cat.makeSound()).toBe("Garfield makes a sound.");
    expect(cat.getLegs()).toBe(4);
  });

  test("should test dog barking", () => {
    const dog = new Dog("Buddy", "Dog", 4);
    expect(dog.bark()).toBe("Buddy barks! Woof!");
  });

  test("should create an instance of a mouse", () => {
    const mouse = new Animal("Jerry", "mouse", 4)
    expect(mouse.name).toBe("Jerry");
    expect(mouse.species).toBe("Cat");
    expect(mouse.makeSound()).toBe("Jerry makes a sound.");
    expect(mouse.getLegs()).toBe(4);
    expect(mouse.secretMethod()).toBe('This is a secret method that cannot be accessed outside the class.')
  });

});