import { useEffect, useRef } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useProjectileStore } from "@/stores/projectile";
import { useOtherProjectileStore } from "@/stores/other-projectiles";
import { ProjectileSocket } from "@/services/socket/projectiles";
import useSession from "@/stores/session";
import usePlayer from "@/stores/player";
import { playShootSound } from "@/lib/sounds";

const CHARGE_RATE = 1.2;
const DRAIN_RATE = 0.6;

export function useProjectiles(modelRef: React.RefObject<THREE.Group | null>) {
    const [, getKeys] = useKeyboardControls();
    const session = useSession((state) => state.session);
    const player = usePlayer((state) => state.player);

    const chargeRef = useRef(0);
    const wasHoldingRef = useRef(false);
    const socketRef = useRef<ProjectileSocket | null>(null);

    const { addProjectile, updateProjectiles, setCharge } = useProjectileStore();

    useEffect(() => {
        if (!session?.id || !player?.id) return;

        const socket = new ProjectileSocket();
        socketRef.current = socket;
        socket.connect(session.id, player.id);
        socket.onMessage((messages) => {
            messages.forEach((message) => {
                if (message.shooter === player.id) return;
                useOtherProjectileStore.getState().spawnProjectile(message);
            });
        });

        return () => {
            socket.disconnect();
            socketRef.current = null;
        };
    }, [session?.id, player?.id]);

    useFrame((_, delta) => {
        if (!modelRef.current) return;

        const holding = getKeys().shoot;

        if (holding) {
            chargeRef.current = Math.min(1, chargeRef.current + delta * CHARGE_RATE);
        } else if (wasHoldingRef.current && chargeRef.current >= 1) {
            const position = modelRef.current.position.clone();
            const direction = new THREE.Vector3(0, 0, 1).applyQuaternion(modelRef.current.quaternion);

            addProjectile({ position, direction });
            playShootSound();

            if (player) {
                socketRef.current?.sendMessage({
                    shooter: player.id,
                    position: { x: position.x, y: position.y, z: position.z },
                    direction: { x: direction.x, y: direction.y, z: direction.z },
                });
            }

            chargeRef.current = 0;
        } else {
            chargeRef.current = Math.max(0, chargeRef.current - delta * DRAIN_RATE);
        }

        wasHoldingRef.current = holding;
        setCharge(chargeRef.current);
        updateProjectiles(delta);
    });
}