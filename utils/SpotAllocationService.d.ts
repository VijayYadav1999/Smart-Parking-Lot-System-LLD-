import { ParkingSpot } from "../models/ParkingSpot.js";
import { Vehicle } from "../models/Vehicle.js";
export declare class SpotAllocationService {
    private spots;
    constructor(spots: ParkingSpot[]);
    findAvailableSpot(vehicle: Vehicle): ParkingSpot | null;
}
//# sourceMappingURL=SpotAllocationService.d.ts.map