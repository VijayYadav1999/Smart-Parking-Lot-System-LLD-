import type { VehicleType } from "./Vehicle.js";
export declare class ParkingSpot {
    id: string;
    type: VehicleType;
    isOccupied: boolean;
    currentVehicleId?: string | undefined;
    constructor(id: string, type: VehicleType, isOccupied?: boolean, currentVehicleId?: string | undefined);
}
//# sourceMappingURL=ParkingSpot.d.ts.map