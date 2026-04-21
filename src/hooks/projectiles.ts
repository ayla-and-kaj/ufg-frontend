import { useRef } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useProjectileStore } from "@/stores/projectile";
import {playShootSound} from "@/lib/sounds.ts";

const CHARGE_RATE = 1.2;
const DRAIN_RATE = 0.6;

export function useProjectiles(modelRef: React.RefObject<THREE.Group | null>) {
    const chargeRef = useRef(0);
    const wasHoldingRef = useRef(false);
    const [, getKeys] = useKeyboardControls();
    const { addProjectile, updateProjectiles, setCharge } = useProjectileStore();

    useFrame((_, delta) => {
        if (!modelRef.current) return;

        const holding = getKeys().shoot;

        if (holding) {
            chargeRef.current = Math.min(1, chargeRef.current + delta * CHARGE_RATE);
        } else if (wasHoldingRef.current && chargeRef.current >= 1) {
            const direction = new THREE.Vector3(0, 0, 1);
            direction.applyQuaternion(modelRef.current.quaternion);

            addProjectile({
                position: modelRef.current.position.clone(),
                direction,
            });

            playShootSound();

            chargeRef.current = 0;
        } else {
            chargeRef.current = Math.max(0, chargeRef.current - delta * DRAIN_RATE);
        }

        wasHoldingRef.current = holding;
        setCharge(chargeRef.current);

        updateProjectiles(delta);
    });
}