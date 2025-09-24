// This file was renamed from ParkinController.ts to ParkingController.ts for consistency.
import { ParkingLotService } from "../utils/ParkingLotService.js";
import { Vehicle } from "../models/Vehicle.js";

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
