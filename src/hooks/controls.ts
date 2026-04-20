import { useRef } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useVehicleStore } from "@/stores/vehicle";

const TURN_SPEED = 1;
const MAX_SPEED = 7;

export function useVehicleControls(modelRef: React.RefObject<THREE.Group | null>) {
    const velocityRef = useRef(0);
    const [, getKeys] = useKeyboardControls();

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
            if (left) modelRef.current.rotation.y += TURN_SPEED * delta
            if (right) modelRef.current.rotation.y -= TURN_SPEED * delta
        }

        useVehicleStore.getState().setVehiclePosition(modelRef.current.position.clone());
    });
}