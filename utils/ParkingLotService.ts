import { Vehicle } from "../models/Vehicle.js";
import { ParkingSpot } from "../models/ParkingSpot.js";
import { ParkingTransaction } from "../models/ParkingTransaction.js";
import { SpotAllocationService } from "./SpotAllocationService.js";
import { FeeService } from "./FeeService.js";
import { Lock } from "../utils/Lock.js";

export class ParkingLotService {
    private transactions: ParkingTransaction[] = [];
    private lock = new Lock();
    constructor(
        private spots: ParkingSpot[],
        private spotAllocator: SpotAllocationService,
        private feeService: FeeService
    ) {}

    async checkIn(vehicle: Vehicle): Promise<string> {
        await this.lock.acquire();
        try {
            const spot = this.spotAllocator.findAvailableSpot(vehicle);
            if (!spot) throw new Error("No spot available for this vehicle type");
            spot.isOccupied = true;
            spot.currentVehicleId = vehicle.id;
            this.transactions.push(new ParkingTransaction(vehicle.id, spot.id, new Date()));
            return `Vehicle ${vehicle.id} parked at spot ${spot.id}`;
        } finally {
            this.lock.release();
        }
    }

    async checkOut(vehicleId: string): Promise<string> {
        await this.lock.acquire();
        try {
            const transaction = this.transactions.find(
                t => t.vehicleId === vehicleId && !t.exitTime
            );
            if (!transaction) throw new Error("Vehicle not found or already checked out");

            const spot = this.spots.find(s => s.id === transaction.spotId);
            if (!spot) throw new Error("Spot not found");

            const exitTime = new Date();
            transaction.exitTime = exitTime;

            const durationHours = Math.ceil((exitTime.getTime() - transaction.entryTime.getTime()) / 1000 / 3600);
            const fee = this.feeService.calculateFee(spot.type, durationHours);
            transaction.fee = fee;

            spot.isOccupied = false;
            spot.currentVehicleId = undefined;

            return `Vehicle ${vehicleId} checked out. Fee: ₹${fee}`;
        } finally {
            this.lock.release();
        }
    }

    getAvailableSpots(): ParkingSpot[] {
        return this.spots.filter(s => !s.isOccupied);
    }

}
