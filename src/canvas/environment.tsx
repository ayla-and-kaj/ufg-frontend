import { useGLTF } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three"

export default function Surroundings() {
    const { scene } = useGLTF("/models/cartoon_world_map.glb")
    const modelRef = useRef<THREE.Group>(null);

    return (
        <primitive
            ref={modelRef}
            object={scene}
            scale={[3, 1, 3]}
            position={[0, -1, 0]}
        />
    );
}