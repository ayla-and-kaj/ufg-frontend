import { useProjectileStore } from "../stores/useProjectileStore";

export default function Projectiles() {
  const projectiles = useProjectileStore((state) => state.projectiles);

  return (
    <>
      {projectiles.map((p) => (
        <mesh key={p.id} position={p.position}>
          {/* <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} /> */}
          <sphereGeometry args={[0.1]}/>
          <meshStandardMaterial color="red"  emissive="orange" emissiveIntensity={1}/>
        </mesh>
      ))}
    </>
  );
}