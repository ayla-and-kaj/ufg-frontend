import { create } from "zustand";
import { Vehicle } from "../config/vehicles";

type VehicleStore = {
    activeVehicle: Vehicle;
    setActiveVehicle: (key: Vehicle) => void;
};

export const useVehicleStore = create<VehicleStore>((set) => ({
    activeVehicle: "plane",
    setActiveVehicle: (key) => set({ activeVehicle: key }),
}));
