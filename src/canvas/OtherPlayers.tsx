import { useOtherPlayerStore } from "@/stores/other-players";
import OtherVehicle from "./OtherVehicle.tsx";
import { PlayerId } from "@/models/player.ts";

export default function OtherPlayers() {
    const players = useOtherPlayerStore((state) => state.players);
    const setRef = useOtherPlayerStore((state) => state.setRef);

    return (
        <>
            {Object.entries(players).map(([id, playerData]) => (
                <OtherVehicle
                    key={id}
                    id={id as PlayerId}
                    vehicle={playerData.vehicle}
                    position={playerData.currentPosition}
                    rotation={playerData.currentRotation}
                    setRef={setRef}
                />
            ))}
        </>
    );
}