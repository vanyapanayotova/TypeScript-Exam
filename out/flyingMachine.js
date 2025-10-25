"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlyingMachine = void 0;
class FlyingMachine {
    static totalMoved = 0;
    static get TotalMetersMoved() {
        return this.totalMoved;
    }
    liftDevice;
    gas;
    baseWeight;
    _altitude;
    constructor(liftDevice, gas, baseWeight, altitude) {
        this.liftDevice = liftDevice;
        this.gas = gas;
        this.baseWeight = baseWeight;
        if (altitude < 0) {
            this._altitude = 0;
        }
        else if (this.isPassive()) {
            const passiveLiftDevice = this.liftDevice;
            if (altitude > passiveLiftDevice.maxHeight) {
                this._altitude = passiveLiftDevice.maxHeight;
            }
            else {
                this._altitude = altitude;
            }
        }
        else {
            this._altitude = altitude;
        }
    }
    isActive() {
        return "fuelAmount" in this.gas;
    }
    isPassive() {
        return "liftingPower" in this.gas;
    }
    get weight() {
        return this.baseWeight + (this.isActive() ? this.gas.fuelWeight : 0);
    }
    get altitude() {
        return this._altitude;
    }
    move() {
        let change = 0;
        let direction = "";
        if (this.isActive()) {
            if (this.gas.fuelAmount >= this.liftDevice.fuelConsumptionRate) {
                change = this.liftDevice.getAltitudeChange(this.weight);
                this.gas.fuelAmount -= this.liftDevice.fuelConsumptionRate;
            }
        }
        if (this.isPassive()) {
            const gas = this.gas;
            const altitude = this._altitude;
            change = this.liftDevice.getAltitudeChange(gas, altitude);
        }
        const oldAltitude = this._altitude;
        let newAltitude = oldAltitude + change;
        if (newAltitude < 0) {
            newAltitude = 0;
            change = newAltitude - oldAltitude;
        }
        else if (this.isPassive()) {
            const passiveLiftDevice = this.liftDevice;
            if (newAltitude > passiveLiftDevice.maxHeight) {
                newAltitude = passiveLiftDevice.maxHeight;
                change = newAltitude - oldAltitude;
            }
        }
        this._altitude = newAltitude;
        const absChange = Math.abs(change);
        FlyingMachine.totalMoved += absChange;
        if (absChange === 0)
            return "Flyer stayed in place";
        direction = change > 0 ? "up" : "down";
        return `Flyer moved ${absChange.toFixed(2)} meters ${direction}`;
    }
    checkStatus() {
        const altitudeInt = Math.floor(this.altitude);
        const weight = this.weight;
        if (this.isActive()) {
            return `Flyer altitude: ${altitudeInt} meters\nFlyer weight: ${weight}\nFuel left: ${this.gas.fuelAmount}`;
        }
        else {
            return `Flyer altitude: ${altitudeInt} meters\nFlyer weight: ${weight}\nMax height: ${this.liftDevice.maxHeight}`;
        }
    }
}
exports.FlyingMachine = FlyingMachine;
//# sourceMappingURL=flyingMachine.js.map