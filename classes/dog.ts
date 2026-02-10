import { Animal } from "./animal";

//inheritance - Dog class extends the Animal class, inheriting its properties and methods
export class Dog extends Animal {
    bark(): string {
        return `${this.name} barks! Woof!`;
    }

    //polymorphism - overriding the speciesInfo method to provide a more specific implementation for dogs
    speciesInfo(): string {
        return `${this.name} is a ${this.species} and loves to bark.`;
    }
}