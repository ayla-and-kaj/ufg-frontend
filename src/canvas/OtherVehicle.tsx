import { useAnimations, useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { VEHICLE_CONFIGS } from "@/config/vehicles";
import { Vehicle as Model } from "@/models/vehicle";
import { type PlayerId } from "@/models/player";
import { useOtherPlayerStore } from "@/stores/other-players";

interface Props {
    id: PlayerId;
    vehicle: string;
    setRef: (id: PlayerId, ref: THREE.Group | null) => void;
}

export default function OtherVehicle({ id, vehicle, setRef }: Props) {
    const config = VEHICLE_CONFIGS[vehicle as Model] ?? VEHICLE_CONFIGS[Model.PLANE];
    const { scene, animations } = useGLTF(config.modelPath);

    const clonedScene = useMemo(() => scene.clone(true), [scene]);
    const groupRef = useRef<THREE.Group>(null);
    const { actions, names } = useAnimations(animations, groupRef);

    const position = useOtherPlayerStore.getState().players[id]?.targetPosition;
    const rotation = useOtherPlayerStore.getState().players[id]?.targetRotation;

    useEffect(() => {
        const action = actions[names[0]];
        if (!action) return;
        action.reset().play();
    }, [actions, names]);

    useEffect(() => {
        if (!groupRef.current) return;
        setRef(id, groupRef.current);
        return () => setRef(id, null);
    }, [id, setRef]);

    return (
        <group
            ref={groupRef}
            position={position ? [position.x, position.y, position.z] : [0, 0, 0]}
            rotation={rotation ? [rotation.x, rotation.y, rotation.z] : [0, 0, 0]}
        >
            <primitive object={clonedScene} scale={config.scale} />
        </group>
    );
}