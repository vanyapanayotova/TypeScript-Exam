import { Flyer } from "./contracts/flyer";
import { LiftingGas } from "./contracts/gasses/liftingGas";
import { Propellant } from "./contracts/gasses/propellant";
import { ActiveLift } from "./contracts/lift/activeLift";
import { PassiveLift } from "./contracts/lift/passiveLift";

type FlyingType = "Active" | "Passive";

type Lift<T extends FlyingType> = T extends "Active" ? ActiveLift : PassiveLift;
type Gas<T extends FlyingType> = T extends "Active" ? Propellant : LiftingGas;

export class FlyingMachine<T extends FlyingType> implements Flyer {
  private static totalMoved: number = 0;
  static get TotalMetersMoved(): number {
    return this.totalMoved;
  }

  private readonly liftDevice: Lift<T>;
  private readonly gas: Gas<T>;
  private readonly baseWeight: number;
  private _altitude: number;

  constructor(
    liftDevice: Lift<T>,
    gas: Gas<T>,
    baseWeight: number,
    altitude: number
  ) {
    this.liftDevice = liftDevice;
    this.gas = gas;
    this.baseWeight = baseWeight;

    if (altitude < 0) {
      this._altitude = 0;
    } else if (this.isPassive()) {
      const passiveLiftDevice = this.liftDevice as PassiveLift;
      if (altitude > passiveLiftDevice.maxHeight) {
        this._altitude = passiveLiftDevice.maxHeight;
      } else {
        this._altitude = altitude;
      }
    } else {
      this._altitude = altitude;
    }
  }

  private isActive(): this is FlyingMachine<"Active"> {
    return "fuelAmount" in this.gas;
  }

  private isPassive(): this is FlyingMachine<"Passive"> {
    return "liftingPower" in this.gas;
  }

  get weight(): number {
    return this.baseWeight + (this.isActive() ? this.gas.fuelWeight : 0);
  }

  get altitude(): number {
    return this._altitude;
  }

  move(): string {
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
    } else if (this.isPassive()) {
      const passiveLiftDevice = this.liftDevice as PassiveLift;
      if (newAltitude > passiveLiftDevice.maxHeight) {
        newAltitude = passiveLiftDevice.maxHeight;
        change = newAltitude - oldAltitude;
      }
    }

    this._altitude = newAltitude;

    const absChange = Math.abs(change);
    FlyingMachine.totalMoved += absChange;

    if (absChange === 0) return "Flyer stayed in place";
    direction = change > 0 ? "up" : "down";
    return `Flyer moved ${absChange.toFixed(2)} meters ${direction}`;
  }

  checkStatus(): string {
    const altitudeInt = Math.floor(this.altitude);
    const weight = this.weight;

    if (this.isActive()) {
      return `Flyer altitude: ${altitudeInt} meters\nFlyer weight: ${weight}\nFuel left: ${this.gas.fuelAmount}`;
    } else {
      return `Flyer altitude: ${altitudeInt} meters\nFlyer weight: ${weight}\nMax height: ${(this.liftDevice as PassiveLift).maxHeight}`;
    }
  }
}
