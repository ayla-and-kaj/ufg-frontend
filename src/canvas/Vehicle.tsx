import { useAnimations, useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three"
import { useFitCameraToModel } from "../hooks/useFitCameraToModel"
import { useVehicleControls } from "../hooks/useVehicleControls";
import { useFollowCamera } from "../hooks/useFollowCamera";
import { VEHICLE_CONFIGS } from "../config/vehicles";
import { useVehicleStore } from "../stores/useVehicleStore";
import Projectiles from "./Projectiles";
import { useProjectiles } from "../hooks/useProjectiles";


export default function Vehicle() {
    const activeVehicle = useVehicleStore((s) => s.activeVehicle);
    const config = VEHICLE_CONFIGS[activeVehicle];

    const { scene, animations } = useGLTF(config.modelPath)
    const modelRef = useRef<THREE.Group>(null);
    const { actions, names } = useAnimations(animations, modelRef);

    useEffect(() => {
        const action = actions[names[0]];
        console.log(scene)
        if (action) {
            action.reset().play();
        }
    }, [actions, names])

    useVehicleControls(modelRef);
    useFollowCamera(modelRef, config);
    useProjectiles(modelRef);
    useFitCameraToModel(modelRef, { distanceMultiplier: 0.5, offsetY: 0 });

    return (
        <>
            <primitive
                ref={modelRef}
                key={activeVehicle}
                object={scene}
                scale={config.scale}
                position={[0, -0.5, 0]}
            />
            <Projectiles />
        </>
    )
}