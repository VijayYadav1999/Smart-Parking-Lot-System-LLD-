export class ParkingTransaction {
    constructor(
        public vehicleId: string,
        public spotId: string,
        public entryTime: Date,
        public exitTime?: Date,
        public fee?: number
    ) {}
}
