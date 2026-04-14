import { Vehicle, type Vehicle as VehicleType } from "@/models/vehicle";
import { useGLTF } from "@react-three/drei";

export interface VehicleConfig {
    modelPath: string;
    scale: number;
    position: [number, number, number];
    cameraOffset: [number, number, number];
    cameraTargetOffsetY: number;
}

export const VEHICLE_CONFIGS: Record<VehicleType, VehicleConfig> = {
    [Vehicle.AMBULANCE]: {
        modelPath: "/models/cars/ambulance.glb",
        scale: 0.65,
        position: [0, -0.5, 0],
        cameraOffset: [0, 2, -3],
        cameraTargetOffsetY: 0.5,
    },
    [Vehicle.PLANE]: {
        modelPath: "/models/plane.glb",
        scale: 1,
        position: [0, -0.5, 0],
        cameraOffset: [0, 2, -3],
        cameraTargetOffsetY: 0.5,
    },
    [Vehicle.BOAT]: {
        modelPath: "/models/boats/ship-pirate-large.glb",
        scale: 0.15,
        position: [0, -0.5, 0],
        cameraOffset: [0, 2, -3],
        cameraTargetOffsetY: 0.7,
    },
    [Vehicle.TRAIN]: {
        modelPath: "/models/trains/train-locomotive-b.glb",
        scale: 0.6,
        position: [0, -0.5, 0],
        cameraOffset: [0, 2, -3],
        cameraTargetOffsetY: 0.5,
    },
};

Object.values(VEHICLE_CONFIGS).forEach((config) =>
    useGLTF.preload(config.modelPath),
);
