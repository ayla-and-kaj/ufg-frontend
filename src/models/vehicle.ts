export const Vehicle = {
    PLANE: "plane",
    AMBULANCE: "ambulance",
    BOAT: "boat",
    TRAIN: "train",
} as const;

export type Vehicle = (typeof Vehicle)[keyof typeof Vehicle];
