import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Explosion, useExplosionStore } from "@/stores/explosions";
import {generateParticles, updateParticle} from "@/lib/particles.ts";

const PARTICLE_COUNT = 20;
const LIFETIME = 0.8;

export default function ExplosionBurst({ explosion }: { explosion: Explosion }) {
    const removeExplosion = useExplosionStore((s) => s.removeExplosion);
    const ageRef = useRef(0);
    const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
    const particles = useRef(generateParticles(PARTICLE_COUNT));

    useFrame((_, delta) => {
        ageRef.current += delta;
        const t = ageRef.current / LIFETIME;

        if (t >= 1) {
            removeExplosion(explosion.id);
            return;
        }

        meshRefs.current.forEach((mesh, i) => {
            if (!mesh) return;
            updateParticle(mesh, particles.current[i], explosion.position, ageRef.current, t);
        });
    });

    return (
        <>
            {Array.from({ length: PARTICLE_COUNT }, (_, i) => (
                <mesh key={i} ref={(el) => { meshRefs.current[i] = el; }} position={explosion.position}>
                    <boxGeometry args={[2, 2, 2]} />
                    <meshStandardMaterial color="white" emissive="orange" emissiveIntensity={2} transparent opacity={1} depthWrite={false} />
                </mesh>
            ))}
        </>
    );
}