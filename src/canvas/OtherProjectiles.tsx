import { useFrame } from "@react-three/fiber";
import { useOtherProjectileStore } from "@/stores/other-projectiles";

export default function OtherProjectiles() {
    const projectiles = useOtherProjectileStore((state) => state.projectiles);
    const updateProjectiles = useOtherProjectileStore((state) => state.updateProjectiles);

    useFrame((_, delta) => updateProjectiles(delta));

    return (
        <>
            {projectiles.map((p) => (
                <mesh key={p.id} position={p.position}>
                    <sphereGeometry args={[0.1]} />
                    <meshStandardMaterial color="red" emissive="orange" emissiveIntensity={1} />
                </mesh>
            ))}
        </>
    );
}