// filepath: c:\Users\vijay\OneDrive\Desktop\Personal Projects\Parking_Lot_System\smart-parking\src\controllers\ParkingController.ts
import { Vehicle } from "../models/Vehicle.js";
import { ParkingLotService } from "../utils/ParkingLotService.js";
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
//# sourceMappingURL=ParkinController.js.map