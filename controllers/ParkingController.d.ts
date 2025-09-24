import { ParkingLotService } from "../utils/ParkingLotService.js";
export declare class ParkingController {
    private parkingLotService;
    constructor(parkingLotService: ParkingLotService);
    checkIn(vehicleId: string, vehicleType: string): Promise<string>;
    checkOut(vehicleId: string): Promise<string>;
    getAvailableSpots(): import("../models/ParkingSpot.js").ParkingSpot[];
}
//# sourceMappingURL=ParkingController.d.ts.map