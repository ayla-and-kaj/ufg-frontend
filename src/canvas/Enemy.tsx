import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTargetStore } from "@/stores/target";

interface Props {
    id: number;
    position: [number, number, number];
}

export default function Enemy({ id, position }: Props) {
    const ref = useRef<THREE.Group>(null);
    const addRefToMap = useTargetStore((s) => s.addRefToMap);
    const removeRefFromMap = useTargetStore((s) => s.removeRefFromMap);

    useEffect(() => {
        if (ref.current) addRefToMap(id, ref.current);
        return () => removeRefFromMap(id);
    }, [id]);

    return (
        <group ref={ref} position={position}>
            <mesh>
                <boxGeometry args={[1, 1, 1]} />
                <meshStandardMaterial color="red" />
            </mesh>
        </group>
    );
}