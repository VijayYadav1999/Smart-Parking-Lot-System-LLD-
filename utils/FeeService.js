const rates = {
    "Motorcycle": 10,
    "Car": 20,
    "Bus": 50
};
export class FeeService {
    calculateFee(vehicleType, durationInHours) {
        return rates[vehicleType] * durationInHours;
    }
}
//# sourceMappingURL=FeeService.js.map