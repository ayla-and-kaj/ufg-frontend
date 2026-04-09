import { create } from "zustand";
import { VehicleKey } from "../config/vehicles"

type VehicleStore = {
    activeVehicle: VehicleKey;
    setActiveVehicle: (key: VehicleKey) => (void);
}

export const useVehicleStore = create<VehicleStore>((set) => ({
    activeVehicle: "plane",
    setActiveVehicle: (key) => set({ activeVehicle: key })
}));