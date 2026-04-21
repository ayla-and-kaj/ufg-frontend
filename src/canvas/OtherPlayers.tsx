import { useFrame } from "@react-three/fiber";
import { useShallow } from "zustand/shallow";
import { useOtherPlayerStore } from "@/stores/other-players";
import OtherVehicle from "@/canvas/OtherVehicle.tsx";
import { PlayerId } from "@/models/player.ts";
import { Vehicle } from "@/models/vehicle.ts";

export default function OtherPlayers() {
    const playerIds = useOtherPlayerStore(
        useShallow((state) => Object.keys(state.players) as PlayerId[])
    );

    const setRef = useOtherPlayerStore((state) => state.setRef);
    const updatePositions = useOtherPlayerStore((state) => state.updatePositions);

    useFrame((_, delta) => updatePositions(delta));

    return (
        <>
            {playerIds.map((id) => (
                <OtherVehicle
                    key={id}
                    id={id}
                    vehicle={Vehicle.PLANE}
                    setRef={setRef}
                />
            ))}
        </>
    );
}