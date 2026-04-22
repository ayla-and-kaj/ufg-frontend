import {useAnimations, useGLTF} from "@react-three/drei";
import {useEffect, useMemo, useRef} from "react";
import * as THREE from "three";
import {VEHICLE_CONFIGS} from "@/config/vehicles";
import {Vehicle} from "@/models/vehicle";
import {type PlayerId} from "@/models/player";
import {useOtherPlayerStore} from "@/stores/other-players";

interface Props {
    id: PlayerId;
    vehicle: string;
    setRef: (id: PlayerId, ref: THREE.Object3D | null) => void;
}

export default function OtherVehicle({id, vehicle, setRef}: Props) {
    const config = VEHICLE_CONFIGS[vehicle as Vehicle] ?? VEHICLE_CONFIGS[Vehicle.PLANE];
    const {scene, animations} = useGLTF(config.modelPath);
    const sceneRef = useRef<THREE.Object3D>(null);
    const clonedScene = useMemo(() => scene.clone(true), [scene]);
    const {actions, names} = useAnimations(animations, sceneRef);

    useEffect(() => {
        actions[names[0]]?.reset().play();
    }, [actions, names]);

    useEffect(() => {
        if (!sceneRef.current) return;

        const player = useOtherPlayerStore.getState().players[id];
        if (player) {
            sceneRef.current.position.copy(player.targetPosition);
            sceneRef.current.rotation.set(0, player.targetRotation.y, 0);
        }

        setRef(id, sceneRef.current);
        return () => setRef(id, null);
    }, [id, setRef]);

    return (
        <primitive ref={sceneRef} object={clonedScene} scale={config.scale}/>
    );
}