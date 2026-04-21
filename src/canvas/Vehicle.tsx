import { useAnimations, useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFitCameraToModel } from "@/hooks/fit-camera";
import { useVehicleControls } from "@/hooks/controls";
import { useFollowCamera } from "@/hooks/follow-camera";
import { VEHICLE_CONFIGS } from "@/config/vehicles";
import { Vehicle as Model } from "@/models/vehicle";
import usePlayer from "@/stores/player";
import Projectiles from "@/canvas/Projectiles";
import { useProjectiles } from "@/hooks/projectiles";
import { useInterpolation } from "@/hooks/interpolation.ts";
import Explosions from "@/canvas/Explosions.tsx";


export default function Vehicle() {
    const vehicle = usePlayer((store) => store.player?.vehicle ?? Model.PLANE);
    const config = VEHICLE_CONFIGS[vehicle];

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
    useProjectiles(modelRef);
    useFitCameraToModel(modelRef, { distanceMultiplier: 0.5, offsetY: 0 });
    useInterpolation();

    return (
        <>
            <primitive
                ref={modelRef}
                key={vehicle}
                object={scene}
                scale={config.scale}
                position={[0, 0, 0]}
            />
            <Projectiles />
            <Explosions />
        </>
    );
}
