import { Canvas } from "@react-three/fiber";
import Vehicle from "@/canvas/Vehicle";
import { KeyboardControls } from "@react-three/drei";
import usePlayer from "@/stores/player";
import useSession from "@/stores/session";
import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import TileMap from "@/canvas/TileMap";
import OtherPlayers from "@/canvas/OtherPlayers.tsx";
import OtherProjectiles from "@/canvas/OtherProjectiles.tsx";

export default function Scene() {
    const playerStore = usePlayer();
    const sessionStore = useSession();
    const navigate = useNavigate();

    useEffect(() => {
        if (!playerStore.player) navigate({ to: "/player" });
        if (sessionStore.session) navigate({ to: "/play" });
    }, [playerStore, sessionStore])

    return (
        <KeyboardControls
            map={[
                { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
                { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
                { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
                { name: 'right', keys: ['ArrowRight', 'KeyD'] },
                { name: 'shoot', keys: ['Space'] }
            ]}
        >
            <Canvas
                camera={{ fov: 50, near: 0.1, far: 200 }}
                gl={{ antialias: true }}
            >
                <ambientLight intensity={0.6} />
                <directionalLight position={[10, 15, -10]} castShadow />
                <Vehicle />
                <TileMap />
                <OtherPlayers />
                <OtherProjectiles />
            </Canvas>
        </KeyboardControls>
    );
}
