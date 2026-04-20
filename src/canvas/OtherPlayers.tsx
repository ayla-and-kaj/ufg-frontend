import { useOtherPlayerStore } from "@/stores/other-players";

export default function OtherPlayers() {
    const players = useOtherPlayerStore((state) => state.players);

    return (
        <>
            {Array.from(players.entries()).map(([id, player]) => (
                <mesh
                    key={id}
                    position={[player.currentPosition.x, player.currentPosition.y, player.currentPosition.z]}
                >
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="blue" />
                </mesh>
            ))}
        </>
    );
}