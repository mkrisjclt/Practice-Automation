export class Animal {
    name: string; // property to hold the name of the animal
    species: string; // property to hold the species of the animal

    // encapsulation - using a private property to hide the internal state of the number of legs
    private numberOfLegs: number; // property to hold the number of legs the animal has

    // constructor to initialize the properties of the Animal class
    constructor(name: string, species: string, numberOfLegs: number) {
        this.name = name;
        this.species = species;
        this.numberOfLegs = numberOfLegs;
    }

    // method to get the number of legs the animal has
    getLegs(): number {
        return this.numberOfLegs;
    }

    // method to simulate the sound made by the animal
    makeSound(): string {
        return `${this.name} makes a sound.`;
    }

    speciesInfo(): string {
        return `${this.name} is a ${this.species}.`;
    }

    private secretMethod(): string {
        return "This is a secret method that cannot be accessed outside the class.";
    }
}