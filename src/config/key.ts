export const VehicleKey = {
    AMBULANCE: "ambulance",
    PLANE: "plane",
    BOAT: "boat",
    TRAIN: "train",
} as const;

export type VehicleKey = (typeof VehicleKey)[keyof typeof VehicleKey];
