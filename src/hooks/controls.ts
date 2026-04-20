import { useEffect, useRef } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useVehicleStore } from "@/stores/vehicle";
import { SimpleWebSocket } from "@/lib/websocket";
import useSession from "@/stores/session";
import usePlayer from "@/stores/player";
import { useOtherPlayerStore } from "@/stores/other-players";
import { PlayerLocation } from "@/types/websocket";

const TURN_SPEED = 1;
const MAX_SPEED = 7;

const ws = new SimpleWebSocket();

export function useVehicleControls(modelRef: React.RefObject<THREE.Group | null>) {
    const velocityRef = useRef(0);
    const [, getKeys] = useKeyboardControls();

    const session = useSession((state) => state.session);
    const player = usePlayer((state) => state.player);
    const lastSentPos = useRef({ x: 0, z: 0 });

    useEffect(() => {
        if (session?.id && player?.id) {
            ws.connect(session.id, player.id);

            ws.onPositionUpdate((locations: PlayerLocation[]) => {
                const otherPlayers = useOtherPlayerStore.getState();
                locations.forEach((location) => {
                    // Don't update our own position
                    if (location.player.id !== player.id) {
                        otherPlayers.updatePlayer(
                            location.player.id,
                            location.player.name,
                            location.location.x,
                            location.location.z
                        );
                    }
                });
            });
        }

        return () => {
            ws.disconnect();
            useOtherPlayerStore.getState().clearPlayers();
        };
    }, [session?.id, player?.id]);

    useFrame((_, delta) => {
        if (!modelRef.current) return;
        const { forward, backward, left, right } = getKeys();

        const targetVelocity = forward ? MAX_SPEED : backward ? -MAX_SPEED : 0;
        velocityRef.current = THREE.MathUtils.damp(
            velocityRef.current,
            targetVelocity,
            0.5,
            delta
        );

        modelRef.current.translateZ(velocityRef.current * delta);

        if (Math.abs(velocityRef.current) > 0.1) {
            if (left) modelRef.current.rotation.y += TURN_SPEED * delta;
            if (right) modelRef.current.rotation.y -= TURN_SPEED * delta;
        }

        const pos = modelRef.current.position;
        if (Math.abs(pos.x - lastSentPos.current.x) > 0.5 ||
            Math.abs(pos.z - lastSentPos.current.z) > 0.5) {
            ws.sendPosition(pos.x, pos.y, pos.z);
            lastSentPos.current = { x: pos.x, z: pos.z };
        }

        useVehicleStore.getState().setVehiclePosition(modelRef.current.position.clone());
    });
}