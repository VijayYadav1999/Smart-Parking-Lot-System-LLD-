import type { VehicleType } from "./Vehicle.js";

export class ParkingSpot {
    constructor(
        public id: string,
        public type: VehicleType,
        public isOccupied: boolean = false,
        public currentVehicleId?: string
    ) {}
}
