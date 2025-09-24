export type VehicleType = "Motorcycle" | "Car" | "Bus";

export class Vehicle {
    constructor(
        public id: string,
        public type: VehicleType
    ) {}
}
