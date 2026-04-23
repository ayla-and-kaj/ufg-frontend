import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useVehicleStore } from "@/stores/vehicle";

const GRID = 5;
const SCALE: [number, number, number] = [3, 3, 3];

export default function TileMap() {
    const { scene } = useGLTF("/models/cartoon_world_map.glb");
    const vehiclePos = useVehicleStore((s) => s.vehiclePosition);

    const { tileW, tileD } = useMemo(() => {
        const box = new THREE.Box3().setFromObject(scene);
        const s = new THREE.Vector3();

        box.getSize(s);
        return { tileW: s.x * SCALE[0], tileD: s.z * SCALE[2] };
    }, [scene]);

    const tiles = useMemo(() =>
        Array.from({ length: GRID * GRID }, (_, i) => ({
            id: i,
            clone: scene.clone(true),
        })), [scene]);

    const tileRefs = useRef<THREE.Group[]>([]);

    useEffect(() => {
        tiles.forEach(({ clone }) => {
            clone.traverse((obj) => {
                obj.frustumCulled = true;
                if ((obj as THREE.Mesh).isMesh) {
                    (obj as THREE.Mesh).geometry.computeBoundingSphere();
                }
            });
        });
    }, [tiles]);

    useFrame(() => {
        const px = vehiclePos?.x;
        const pz = vehiclePos?.z;

        tileRefs.current.forEach((ref, i) => {
            if (!ref) return;
            const col = (i % GRID) - Math.floor(GRID / 2);
            const row = Math.floor(i / GRID) - Math.floor(GRID / 2);
            ref.position.x = Math.round(px / tileW) * tileW + col * tileW;
            ref.position.z = Math.round(pz / tileD) * tileD + row * tileD;
            ref.position.y = -2;
        });
    });

    return (
        <>
            {tiles.map(({ id, clone }, i) => (
                <primitive
                    key={id}
                    object={clone}
                    scale={SCALE}
                    ref={(el: THREE.Group | undefined) => {
                        if (el) tileRefs.current[i] = el as THREE.Group;
                    }}
                />
            ))}
        </>
    );
}