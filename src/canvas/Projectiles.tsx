import { useProjectileStore } from "@/stores/projectile";

export default function Projectiles() {
    const projectiles = useProjectileStore((state) => state.projectiles);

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