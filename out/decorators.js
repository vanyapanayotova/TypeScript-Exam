"use strict";
// type Constructor<T = {}> = new (...args: any[]) => T;
Object.defineProperty(exports, "__esModule", { value: true });
exports.decorator1 = decorator1;
exports.decorator2 = decorator2;
exports.decorator3 = decorator3;
exports.decorator4 = decorator4;
function decorator1(target, propertyKey, descriptor) {
}
function decorator2(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (weight) {
        if (this._optimalWeight !== undefined && weight !== undefined && weight > this._optimalWeight) {
            return originalMethod.call(this, weight) / 2;
        }
        return originalMethod.call(this, weight);
    };
    return descriptor;
}
function decorator3(constructor) {
    return class extends constructor {
        _optimalWeight;
        constructor(...args) {
            super(...args);
            this._optimalWeight = args[2];
        }
    };
}
function decorator4(target, propertyKey, descriptor) {
}
//# sourceMappingURL=decorators.js.map