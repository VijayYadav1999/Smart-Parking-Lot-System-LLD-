import type { VehicleType } from "../models/Vehicle.js";

const rates: Record<VehicleType, number> = {
    "Motorcycle": 10,
    "Car": 20,
    "Bus": 50
};

export class FeeService {
    calculateFee(vehicleType: VehicleType, durationInHours: number): number {
        return rates[vehicleType] * durationInHours;
    }
}
