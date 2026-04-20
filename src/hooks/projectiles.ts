import { useRef } from "react";
import { useKeyboardControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useProjectileStore } from "@/stores/projectile";

export function useProjectiles(modelRef: React.RefObject<THREE.Group | null>) {
    const cooldownRef = useRef(0);
    const [, getKeys] = useKeyboardControls();
    const { addProjectile, updateProjectiles } = useProjectileStore();

    useFrame((_, delta) => {
        if (!modelRef.current) return;

        cooldownRef.current -= delta;

        if (getKeys().shoot && cooldownRef.current <= 0) {
            cooldownRef.current = 0.1;

            const direction = new THREE.Vector3(0, 0, 1);
            direction.applyQuaternion(modelRef.current.quaternion);

            addProjectile({
                position: modelRef.current.position.clone(),
                direction,
            });
        }

        updateProjectiles(delta);
    });
}