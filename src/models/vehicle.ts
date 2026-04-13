export const VehicleKey = {
    PLANE: "plane",
    AMBULANCE: "ambulance",
    BOAT: "boat",
    TRAIN: "train",
} as const;

export type VehicleKey = (typeof VehicleKey)[keyof typeof VehicleKey];
