
import { ParkingSpot } from "../models/ParkingSpot";
import { SpotAllocationService } from "../utils/SpotAllocationService";
import { FeeService } from "../utils/FeeService";
import { ParkingLotService } from "../utils/ParkingLotService";
import { ParkingController } from "./ParkingController";

const spots = [
    new ParkingSpot("S1", "Car"),
    new ParkingSpot("S2", "Car"),
    new ParkingSpot("S3", "Motorcycle"),
    new ParkingSpot("S4", "Bus")
];

const spotAllocator = new SpotAllocationService(spots);
const feeService = new FeeService();
const parkingLotService = new ParkingLotService(spots, spotAllocator, feeService);
const controller = new ParkingController(parkingLotService);

(async () => {
    console.log(await controller.checkIn("V1", "Car"));
    console.log(await controller.checkIn("V2", "Car"));
    console.log(await controller.checkIn("V3", "Bus"));
    console.log(await controller.getAvailableSpots());

    // Simulate exit after 2 hours
    setTimeout(async () => {
        console.log(await controller.checkOut("V1"));
        console.log(await controller.getAvailableSpots());
    }, 2000);
})();
