// type Constructor<T = {}> = new (...args: any[]) => T;

export function decorator1(target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) {
  
}

export function decorator2(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
): PropertyDescriptor {
  const originalMethod = descriptor.value;

  descriptor.value = function(this: { _optimalWeight?: number }, weight?: number): number {
    if (this._optimalWeight !== undefined && weight !== undefined && weight > this._optimalWeight) {
      return originalMethod.call(this, weight) / 2;
    }
    return originalMethod.call(this, weight);
  };

  return descriptor;
}

export function decorator3<T extends { new (...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    _optimalWeight?: number;

    constructor(...args: any[]) {
      super(...args);
      this._optimalWeight = args[2]; 
    }
  };
}

export function decorator4(target: Object, propertyKey: string | symbol, descriptor: PropertyDescriptor) {
  
}
