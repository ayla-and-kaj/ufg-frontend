import { useAnimations, useGLTF, useKeyboardControls } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three"
import { useFitCameraToModel } from "../hooks/useFitCameraToModel"
import { useVehicleControls } from "../hooks/useVehicleControls";
import { useFollowCamera } from "../hooks/useFollowCamera";

export default function Vehicle() {
    const { scene, animations } = useGLTF("/models/plane.glb")
    const modelRef = useRef<THREE.Group>(null);
    const { actions, names } = useAnimations(animations, modelRef);

    useEffect(() => {
        const action = actions[names[0]];
        if (action) {
            action.reset().play();
        }
    }, [actions, names])
    
    useVehicleControls(modelRef);
    useFollowCamera(modelRef);
    useFitCameraToModel(modelRef, { distanceMultiplier: 0.5, offsetY: 0 });

    return (
        <>
            <primitive
                ref={modelRef}
                object={scene}
                scale={1}
                position={[0, -0.5, 0]}
            />
        </>
    )
}