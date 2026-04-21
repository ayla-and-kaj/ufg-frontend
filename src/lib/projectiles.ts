import { PlayerId } from "@/models/player";
import { useOtherPlayerStore } from "@/stores/other-players";
import { Projectile } from "@/stores/projectile";
import * as THREE from "three"

const PROJECTILE_LIFETIME = 2;
const PROJECTILE_SPEED = 20;
const HIT_RADIUS = 1;
const raycaster = new THREE.Raycaster();

function getAllPlayerMeshes(refs: Map<PlayerId, THREE.Group>) {
    const meshes: THREE.Object3D[] = [];
    const meshToPlayerId = new Map<THREE.Object3D, PlayerId>();

    for (const [playerId, group] of refs) {
        group.updateWorldMatrix(true, true);

        group.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
                meshes.push(child);
                meshToPlayerId.set(child, playerId);
            }
        });
    }

    return { meshes, meshToPlayerId };
}

function checkProximityHit(
    projectilePos: THREE.Vector3,
    refs: Map<PlayerId, THREE.Group>
): PlayerId | null {
    let closestId: PlayerId | null = null;
    let closestDist = HIT_RADIUS;

    for (const [playerId, group] of refs) {
        const dist = projectilePos.distanceTo(group.position);
        if (dist < closestDist) {
            closestDist = dist;
            closestId = playerId;
        }
    }

    return closestId;
}

function checkForHitAndDestroy(
    projectilePos: THREE.Vector3,
    projectileDir: THREE.Vector3,
    stepDistance: number,
    meshes: THREE.Object3D[],
    meshToPlayerId: Map<THREE.Object3D, PlayerId>,
    refs: Map<PlayerId, THREE.Group>
): boolean {
    raycaster.set(projectilePos, projectileDir);
    raycaster.far = stepDistance + HIT_RADIUS;

    const hits = raycaster.intersectObjects(meshes, false);
    if (hits.length > 0) {
        const id = meshToPlayerId.get(hits[0].object);
        if (id !== undefined) {
            useOtherPlayerStore.getState().hitPlayer(id);
            return true;
        }

        return true;
    }

    const proximityId = checkProximityHit(projectilePos, refs);
    if (proximityId !== null) {
        useOtherPlayerStore.getState().hitPlayer(proximityId);
        return true;
    }

    return false;
}

function moveProjectile(projectile: Projectile, delta: number): Projectile {
    const distance = PROJECTILE_SPEED * delta;
    const position = projectile.position.clone().addScaledVector(projectile.direction, distance);
    const age = projectile.age + delta;

    return { ...projectile, position, age };
}

export function processProjectiles(
    projectiles: Projectile[],
    delta: number
): Projectile[] {
    const { refs } = useOtherPlayerStore.getState();

    const { meshes, meshToPlayerId } = getAllPlayerMeshes(refs);
    const stepDistance = PROJECTILE_SPEED * delta;

    const survivors: Projectile[] = [];

    for (const projectile of projectiles) {
        const movedProjectile = moveProjectile(projectile, delta);

        const hadCollision = checkForHitAndDestroy(
            projectile.position,
            projectile.direction,
            stepDistance,
            meshes,
            meshToPlayerId,
            refs
        );

        const isTooOld = movedProjectile.age >= PROJECTILE_LIFETIME;
        if (!hadCollision && !isTooOld) survivors.push(movedProjectile);
    }

    return survivors;
}