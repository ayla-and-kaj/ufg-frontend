import { create } from "zustand";
import * as THREE from "three";
import {ProjectileMessage} from "@/services/socket/projectiles.ts";

export interface OtherProjectile {
    id: number;
    position: THREE.Vector3;
    direction: THREE.Vector3;
    age: number;
}

const PROJECTILE_SPEED = 20;
const PROJECTILE_LIFETIME = 2;
let nextId = 0;

interface OtherProjectileStore {
    projectiles: OtherProjectile[];
    spawnProjectile: (message: ProjectileMessage) => void;
    updateProjectiles: (delta: number) => void;
}

export const useOtherProjectileStore = create<OtherProjectileStore>((set) => ({
    projectiles: [],

    spawnProjectile: (message) =>
        set((state) => ({
            projectiles: [
                ...state.projectiles,
                {
                    id: nextId++,
                    position: new THREE.Vector3(message.position.x, message.position.y, message.position.z),
                    direction: new THREE.Vector3(message.direction.x, message.direction.y, message.direction.z),
                    age: 0,
                },
            ],
        })),

    updateProjectiles: (delta) =>
        set((state) => ({
            projectiles: state.projectiles
                .map((p) => ({
                    ...p,
                    position: p.position.clone().addScaledVector(p.direction, PROJECTILE_SPEED * delta),
                    age: p.age + delta,
                }))
                .filter((p) => p.age < PROJECTILE_LIFETIME),
        })),
}));