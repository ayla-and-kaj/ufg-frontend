import { create } from "zustand";
import * as THREE from "three";
import { processProjectiles } from "@/lib/projectiles";

export interface Projectile {
    id: number;
    position: THREE.Vector3;
    direction: THREE.Vector3;
    age: number;
}

type ProjectileStore = {

    projectiles: Projectile[];
    charge: number;
    setCharge: (charge: number) => void;
    addProjectile: (p: Omit<Projectile, "id" | "age">) => void;
    updateProjectiles: (delta: number) => void;
};

let nextId = 0;

export const useProjectileStore = create<ProjectileStore>((set) => ({
    projectiles: [],
    charge: 0,

    setCharge: (charge) => set({ charge }),

    addProjectile: ({ position, direction }) =>
        set((state) => ({
            projectiles: [
                ...state.projectiles,
                { id: nextId++, position, direction, age: 0 },
            ],
        })),

    updateProjectiles: (delta) =>
        set((state) => ({
            projectiles: processProjectiles(state.projectiles, delta),
        })),
}));