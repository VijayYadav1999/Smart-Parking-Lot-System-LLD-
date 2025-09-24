import { ParkingSpot } from "../models/ParkingSpot.js";
import { Vehicle } from "../models/Vehicle.js";

export class SpotAllocationService {
    constructor(private spots: ParkingSpot[]) {}

    findAvailableSpot(vehicle: Vehicle): ParkingSpot | null {
        return this.spots.find(
            spot => !spot.isOccupied && spot.type === vehicle.type
        ) || null;
    }
}
