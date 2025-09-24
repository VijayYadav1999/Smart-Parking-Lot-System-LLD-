// filepath: c:\Users\vijay\OneDrive\Desktop\Personal Projects\Parking_Lot_System\smart-parking\src\controllers\ParkingController.ts
import { Vehicle } from "../models/Vehicle.js";
import { ParkingLotService } from "../utils/ParkingLotService.js";

export class ParkingController {
    constructor(private parkingLotService: ParkingLotService) {}

    async checkIn(vehicleId: string, vehicleType: string) {
        const vehicle = new Vehicle(vehicleId, vehicleType as any);
        return await this.parkingLotService.checkIn(vehicle);
    }

    async checkOut(vehicleId: string) {
        return await this.parkingLotService.checkOut(vehicleId);
    }

    getAvailableSpots() {
        return this.parkingLotService.getAvailableSpots();
    }
}
