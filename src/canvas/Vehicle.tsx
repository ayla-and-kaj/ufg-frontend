import { useAnimations, useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFitCameraToModel } from "@/hooks/fit-camera";
import { useVehicleControls } from "@/hooks/controls";
import { useFollowCamera } from "@/hooks/follow-camera";
import { VEHICLE_CONFIGS } from "@/config/vehicles";
import { useVehicleStore } from "@/stores/vehicle";
import { VehicleKey } from "@/models/vehicle";

export default function Vehicle() {
    const activeVehicle = useVehicleStore((s) => s.activeVehicle);
    const config = VEHICLE_CONFIGS[activeVehicle as VehicleKey];

    const { scene, animations } = useGLTF(config.modelPath);
    const modelRef = useRef<THREE.Group>(null);
    const { actions, names } = useAnimations(animations, modelRef);

    useEffect(() => {
        const action = actions[names[0]];
        if (!action) return;
        action.reset().play();
    }, [actions, names, scene]);

    useVehicleControls(modelRef);
    useFollowCamera(modelRef, config);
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
        </>
    );
}
