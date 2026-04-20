import { useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { VehicleConfig } from "../config/vehicles";

export function useFollowCamera(
    modelRef: React.RefObject<THREE.Group | null>,
    config: VehicleConfig
) {
    const [smoothedPosition] = useState(() => new THREE.Vector3(10, 10, 10));
    const [smoothedTarget] = useState(() => new THREE.Vector3());

    useFrame((state, delta) => {
        if (!modelRef.current) return;

        const modelPosition = modelRef.current.position;

        const offset = new THREE.Vector3(...config.cameraOffset);
        offset.applyQuaternion(modelRef.current.quaternion);

        const cameraPosition = new THREE.Vector3()
            .copy(modelPosition)
            .add(offset);

        const cameraTarget = new THREE.Vector3()
            .copy(modelPosition)
            .setY(modelPosition.y + config.cameraTargetOffsetY);

        smoothedPosition.lerp(cameraPosition, 5 * delta);
        smoothedTarget.lerp(cameraTarget, 5 * delta);

        state.camera.position.copy(smoothedPosition);
        state.camera.lookAt(smoothedTarget);
    });
}