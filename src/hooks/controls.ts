import { useEffect, useRef } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useVehicleStore } from "@/stores/vehicle";
import useSession from "@/stores/session";
import usePlayer from "@/stores/player";
import { useOtherPlayerStore } from "@/stores/other-players";
import { LocationMessage, LocationSocket } from "@/services/socket/locations";

const TURN_SPEED = 1;
const MAX_SPEED = 7;

export function useVehicleControls(modelRef: React.RefObject<THREE.Group | null>) {
    const velocityRef = useRef(0);
    const socketRef = useRef<LocationSocket | null>(null);
    const [, getKeys] = useKeyboardControls();

    const session = useSession((state) => state.session);
    const player = usePlayer((state) => state.player);
    const lastSentRef = useRef({ x: 0, z: 0, rotation: 0 });
    const pendingRespawn = useRef<{ x: number; z: number } | null>(null);

    useEffect(() => {
        if (!session?.id || !player?.id) return;

        const socket = new LocationSocket();
        socketRef.current = socket;
        socket.connect(session.id, player.id);

        socket.onMessage((data: LocationMessage[]) => {
            data.forEach((location) => {
                if (location.id === player.id) {
                    const model = modelRef.current;
                    if (!model) return;

                    const dx = location.position.x - model.position.x;
                    const dz = location.position.z - model.position.z;

                    const distSq = dx * dx + dz * dz;

                    if (distSq > 20 * 20) pendingRespawn.current = location.position;
                    return;
                }


                useOtherPlayerStore.getState().updatePlayer(location);
            });
        });

        return () => {
            socket.disconnect();
            socketRef.current = null;
            useOtherPlayerStore.getState().clearPlayers();
        };
    }, [session?.id, player?.id]);

    useFrame((_, delta) => {
        if (!modelRef.current || !socketRef.current) return;

        if (pendingRespawn.current) {
            const { x, z } = pendingRespawn.current;

            modelRef.current.position.set(x, 0, z);
            modelRef.current.rotation.set(0, 0, 0);
            velocityRef.current = 0;

            lastSentRef.current = { x, z, rotation: 0 };
            pendingRespawn.current = null;
        }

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

        const position = modelRef.current.position;
        const currentRotation = modelRef.current.rotation.y;

        const positionChanged = Math.abs(position.x - lastSentRef.current.x) > 0.5 ||
            Math.abs(position.z - lastSentRef.current.z) > 0.5;
        const rotationChanged = Math.abs(currentRotation - lastSentRef.current.rotation) > 0.05;

        if (positionChanged || rotationChanged) {
            if (!player) return;

            socketRef.current.sendMessage({
                player: player.id,
                position: { x: position.x, z: position.z },
                rotation: currentRotation,
            });

            lastSentRef.current = {
                x: position.x,
                z: position.z,
                rotation: currentRotation,
            };
        }

        useVehicleStore.getState().setVehiclePosition(modelRef.current.position.clone());
    });
}