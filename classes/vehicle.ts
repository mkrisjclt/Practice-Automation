import { IVehicle } from "../interfaces/IVehicle";

// Concrete implementation of the Vehicle interface
export class Car implements IVehicle {
    constructor(
        public brand: string,
        public model: string,
        private fuelType: string
    ) {}

    start(): void {
        console.log(`${this.brand} ${this.model} engine started with ${this.fuelType}`);
    }

    stop(): void {
        console.log(`${this.brand} ${this.model} engine stopped`);
    }

    getInfo(): string {
        return `Car: ${this.brand} ${this.model} (${this.fuelType})`;
    }
}

// Another implementation showing different behavior
export class Bicycle implements IVehicle {
    constructor(
        public brand: string,
        public model: string,
        private gears: number
    ) {}

    start(): void {
        console.log(`${this.brand} ${this.model} - Start pedaling!`);
    }

    stop(): void {
        console.log(`${this.brand} ${this.model} - Apply brakes and stop pedaling`);
    }

    getInfo(): string {
        return `Bicycle: ${this.brand} ${this.model} (${this.gears} gears)`;
    }
}

// Function that works with any IVehicle - demonstrating abstraction
export function operateVehicle(vehicle: IVehicle): void {
    console.log(vehicle.getInfo());
    vehicle.start();
    vehicle.stop();
}
