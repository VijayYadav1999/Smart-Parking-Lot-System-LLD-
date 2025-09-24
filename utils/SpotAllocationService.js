import { ParkingSpot } from "../models/ParkingSpot.js";
import { Vehicle } from "../models/Vehicle.js";
export class SpotAllocationService {
    spots;
    constructor(spots) {
        this.spots = spots;
    }
    findAvailableSpot(vehicle) {
        return this.spots.find(spot => !spot.isOccupied && spot.type === vehicle.type) || null;
    }
}
//# sourceMappingURL=SpotAllocationService.js.map