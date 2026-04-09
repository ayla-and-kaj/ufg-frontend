import { VEHICLE_CONFIGS, VehicleKey } from "../config/vehicles";
import { useVehicleStore } from "../stores/useVehicleStore";
import "../styles/VehicleSelector.css"


export default function VehicleSelector() {
    const { activeVehicle, setActiveVehicle } = useVehicleStore();

    return (
        <div className="absolute bottom-6 flex gap-2 w-full justify-center">
            {(Object.keys(VEHICLE_CONFIGS) as VehicleKey[]).map((key) => (
                <button
                    key={key}
                    onClick={() => setActiveVehicle(key)}
                    className={`selector-btn ${activeVehicle === key ? "active" : ""}`}
                >
                    {key}
                </button>
            ))}
        </div>
    );
}