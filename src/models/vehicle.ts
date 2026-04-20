export const Vehicle = {
    PLANE: "plane",
    AMBULANCE: "ambulance",
    BOAT: "boat",
    // TRAIN: "train",
} as const;

export type Vehicle = (typeof Vehicle)[keyof typeof Vehicle];
export const Vehicles = Object.values(Vehicle);

export function getPrevious(current: Vehicle): Vehicle {
    if (getIndex(current) <= 0) return current;
    return Vehicles[getIndex(current) - 1];
}

export function getNext(current: Vehicle): Vehicle {
    if (getIndex(current) >= Vehicles.length - 1) return current;
    return Vehicles[getIndex(current) + 1];
}

export function getIndex(vehicle: Vehicle): number {
    return Vehicles.indexOf(vehicle);
}

export function getEmoji(vehicle: Vehicle) {
    switch (vehicle) {
        case Vehicle.PLANE:
            return "✈️";
        case Vehicle.AMBULANCE:
            return "🚑";
        case Vehicle.BOAT:
            return "🚤";
        case Vehicle.TRAIN:
            return "🚂";
        default:
            return "";
    }
}
