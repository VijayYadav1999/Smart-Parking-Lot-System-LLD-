import { Vehicle } from "../models/Vehicle.js";
import { ParkingSpot } from "../models/ParkingSpot.js";
import { SpotAllocationService } from "./SpotAllocationService.js";
import { FeeService } from "./FeeService.js";
export declare class ParkingLotService {
    private spots;
    private spotAllocator;
    private feeService;
    private transactions;
    private lock;
    constructor(spots: ParkingSpot[], spotAllocator: SpotAllocationService, feeService: FeeService);
    checkIn(vehicle: Vehicle): Promise<string>;
    checkOut(vehicleId: string): Promise<string>;
    getAvailableSpots(): ParkingSpot[];
}
//# sourceMappingURL=ParkingLotService.d.ts.map