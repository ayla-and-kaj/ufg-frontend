import { Projectile } from "@/stores/projectile";
import { TargetEntity, useTargetStore } from "@/stores/target";
import * as THREE from "three"

const PROJECTILE_LIFETIME = 2;
const PROJECTILE_SPEED = 20;
const raycaster = new THREE.Raycaster();

function getAllTargetMeshes(targets: TargetEntity[], refs: Map<number, THREE.Group>) {
    const meshes: THREE.Object3D[] = [];
    const meshToTargetId = new Map<THREE.Object3D, number>();

    for (const target of targets) {
        if (!target.alive) continue;

        const targetGroup = refs.get(target.id);
        if (!targetGroup) continue;

        targetGroup.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                meshes.push(child);
                meshToTargetId.set(child, target.id);
            }
        });
    }

    return { meshes, meshToTargetId };
}

function checkForHitAndDestroy(
    projectilePos: THREE.Vector3,
    projectileDir: THREE.Vector3,
    stepDistance: number,
    meshes: THREE.Object3D[],
    meshToTargetId: Map<THREE.Object3D, number>
): boolean {
    raycaster.set(projectilePos, projectileDir);
    raycaster.far = stepDistance + 1.5;

    const hits = raycaster.intersectObjects(meshes, false);

    if (hits.length === 0) return false;

    const hitTargetId = meshToTargetId.get(hits[0].object);
    if (hitTargetId !== undefined) {
        const { hitTarget } = useTargetStore.getState();
        hitTarget(hitTargetId);
    }

    return true;
}

function moveProjectile(projectile: Projectile, delta: number): Projectile {
    const distance = PROJECTILE_SPEED * delta;
    const newPosition = projectile.position.clone().addScaledVector(projectile.direction, distance);
    const newAge = projectile.age + delta;

    return {
        ...projectile,
        position: newPosition,
        age: newAge
    };
}

export function processProjectiles(
    projectiles: Projectile[],
    delta: number
): Projectile[] {
    const { targets, refs } = useTargetStore.getState();

    const { meshes, meshToTargetId } = getAllTargetMeshes(targets, refs);
    const stepDistance = PROJECTILE_SPEED * delta;

    const survivors: Projectile[] = [];

    for (const projectile of projectiles) {
        const movedProjectile = moveProjectile(projectile, delta);

        const hadCollision = checkForHitAndDestroy(
            projectile.position,
            projectile.direction,
            stepDistance,
            meshes,
            meshToTargetId
        );

        const isTooOld = movedProjectile.age >= PROJECTILE_LIFETIME;

        if (!hadCollision && !isTooOld) {
            survivors.push(movedProjectile);
        }
    }

    return survivors;
}