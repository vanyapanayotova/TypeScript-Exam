import { LiftingGas } from "./contracts/gasses/liftingGas";
import { PassiveLift } from "./contracts/lift/passiveLift";


export class Glider implements PassiveLift {
  public readonly maxHeight: number;
  public static readonly liftCoefficient: number = 0.6;
  private descentSpeed: number;

  constructor(maxHeight: number, descentSpeed: number) {
    this.maxHeight = maxHeight;
    this.descentSpeed = descentSpeed;
  }

  getAltitudeChange(_: LiftingGas = { liftingPower: 0 }, altitude: number = 0): number {
    const descent = this.descentSpeed * (1 - Glider.liftCoefficient);
    return -Math.min(descent, altitude);
  }
}
