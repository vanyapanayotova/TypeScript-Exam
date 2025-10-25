"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Glider = void 0;
class Glider {
    maxHeight;
    static liftCoefficient = 0.6;
    descentSpeed;
    constructor(maxHeight, descentSpeed) {
        this.maxHeight = maxHeight;
        this.descentSpeed = descentSpeed;
    }
    getAltitudeChange(_ = { liftingPower: 0 }, altitude = 0) {
        const descent = this.descentSpeed * (1 - Glider.liftCoefficient);
        return -Math.min(descent, altitude);
    }
}
exports.Glider = Glider;
//# sourceMappingURL=glider.js.map