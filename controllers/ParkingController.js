// This file was renamed from ParkinController.ts to ParkingController.ts for consistency.
import { ParkingLotService } from "../utils/ParkingLotService.js";
import { Vehicle } from "../models/Vehicle.js";
export class ParkingController {
    parkingLotService;
    constructor(parkingLotService) {
        this.parkingLotService = parkingLotService;
    }
    async checkIn(vehicleId, vehicleType) {
        const vehicle = new Vehicle(vehicleId, vehicleType);
        return await this.parkingLotService.checkIn(vehicle);
    }
    async checkOut(vehicleId) {
        return await this.parkingLotService.checkOut(vehicleId);
    }
    getAvailableSpots() {
        return this.parkingLotService.getAvailableSpots();
    }
}
//# sourceMappingURL=ParkingController.js.map