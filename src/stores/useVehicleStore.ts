import { create } from "zustand";
import * as THREE from "three";

type VehicleStore = {
  activeVehicle: string;
  setActiveVehicle: (v: string) => void;
  vehiclePosition: THREE.Vector3;
  setVehiclePosition: (p: THREE.Vector3) => void;
};

export const useVehicleStore = create<VehicleStore>((set) => ({
  activeVehicle: "plane",
  setActiveVehicle: (v) => set({ activeVehicle: v }),
  vehiclePosition: new THREE.Vector3(),
  setVehiclePosition: (p) => set({ vehiclePosition: p }),
}));