export class ParkingSpot {
    id;
    type;
    isOccupied;
    currentVehicleId;
    constructor(id, type, isOccupied = false, currentVehicleId) {
        this.id = id;
        this.type = type;
        this.isOccupied = isOccupied;
        this.currentVehicleId = currentVehicleId;
    }
}
//# sourceMappingURL=ParkingSpot.js.map