// Interface defines the abstraction - what a vehicle MUST do
export interface IVehicle {
    brand: string;
    model: string;
    start(): void;
    stop(): void;
    getInfo(): string;
}
