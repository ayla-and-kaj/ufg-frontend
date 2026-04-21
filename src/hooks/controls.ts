import { useEffect, useRef } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useVehicleStore } from "@/stores/vehicle";
import { SimpleWebSocket } from "@/services/socket";
import useSession from "@/stores/session";
import usePlayer from "@/stores/player";
import { useOtherPlayerStore } from "@/stores/other-players";
import { PlayerLocation } from "@/models/location";

const TURN_SPEED = 1;
const MAX_SPEED = 7;

const ws = new SimpleWebSocket();

export function useVehicleControls(modelRef: React.RefObject<THREE.Group | null>) {
    const velocityRef = useRef(0);
    const [, getKeys] = useKeyboardControls();

    const session = useSession((state) => state.session);
    const player = usePlayer((state) => state.player);
    const lastSentRef = useRef({ x: 0, z: 0, rotation: 0 });

    useEffect(() => {
        if (session?.id && player?.id) {
            ws.connect(session.id, player.id);

            ws.onPositionUpdate((locations: PlayerLocation[]) => {
                const otherPlayerStore = useOtherPlayerStore.getState();

                locations.forEach((location) => {
                    if (location.player.id === player.id) return;

                    otherPlayerStore.updatePlayer(
                        location.player,
                        location.position,
                        location.rotation
                    );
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
        const currentRotation = modelRef.current.rotation.y;

        const positionChanged = Math.abs(pos.x - lastSentRef.current.x) > 0.5 ||
            Math.abs(pos.z - lastSentRef.current.z) > 0.5;
        const rotationChanged = Math.abs(currentRotation - lastSentRef.current.rotation) > 0.05;

        if (positionChanged || rotationChanged) {
            ws.sendPosition(
                pos.x,
                pos.y,
                pos.z,
                { x: 0, y: currentRotation, z: 0 }
            );
            lastSentRef.current = {
                x: pos.x,
                z: pos.z,
                rotation: currentRotation
            };
        }

        useVehicleStore.getState().setVehiclePosition(modelRef.current.position.clone());
    });
}