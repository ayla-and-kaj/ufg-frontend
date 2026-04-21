import { useAnimations, useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { VEHICLE_CONFIGS } from "@/config/vehicles";
import { Vehicle as Model } from "@/models/vehicle";
import { type PlayerId } from "@/models/player";

interface Props {
    id: PlayerId;
    vehicle: string;
    position: THREE.Vector3;
    rotation: THREE.Euler;
    setRef: (id: PlayerId, ref: THREE.Group | null) => void;
}

export default function OtherVehicle({ id, vehicle, position, rotation, setRef }: Props) {
    const config = VEHICLE_CONFIGS[vehicle as Model] ?? VEHICLE_CONFIGS[Model.PLANE];
    const { scene, animations } = useGLTF(config.modelPath);

    const clonedScene = useMemo(() => scene.clone(true), [scene]);
    const modelRef = useRef<THREE.Group>(null);
    const { actions, names } = useAnimations(animations, modelRef);

    useEffect(() => {
        const action = actions[names[0]];
        if (!action) return;
        action.reset().play();
    }, [actions, names]);

    useEffect(() => {
        if (modelRef.current) {
            setRef(id, modelRef.current);
        }
        return () => {
            setRef(id, null);
        };
    }, [id, setRef]);

    return (
        <primitive
            ref={modelRef}
            object={clonedScene}
            scale={config.scale}
            position={[position.x, position.y, position.z]}
            rotation={[rotation.x, rotation.y, rotation.z]}
        />
    );
}