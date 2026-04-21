import * as THREE from "three";

const SPEED = 6;

export interface Particle {
    direction: THREE.Vector3;
    speed: number;
    size: number;
}

export function generateParticles(count: number): Particle[] {
    return Array.from({ length: count }, () => ({
        direction: new THREE.Vector3(
            (Math.random() - 0.5) * 2,
            Math.random(),
            (Math.random() - 0.5) * 2,
        ).normalize(),
        speed: SPEED * (0.5 + Math.random()),
        size: 0.1 + Math.random() * 0.2,
    }));
}

export function updateParticle(mesh: THREE.Mesh, particle: Particle, origin: THREE.Vector3, age: number, t: number) {
    mesh.position.copy(origin).addScaledVector(particle.direction, particle.speed * age * (1 - t * 0.5));
    mesh.scale.setScalar(particle.size * Math.sin(t * Math.PI));

    const mat = mesh.material as THREE.MeshStandardMaterial;
    mat.opacity = 1 - t;
    mat.color.setRGB(1, Math.max(0, 1 - t * 1.5), 0);
    mat.emissive.setRGB(1, Math.max(0, 0.6 - t), 0);
    mat.emissiveIntensity = (1 - t) * 2;
}