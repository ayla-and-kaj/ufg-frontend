import { create } from "zustand";
import * as THREE from "three";

export interface Explosion {
    id: number;
    position: THREE.Vector3;
}

interface ExplosionStore {
    explosions: Explosion[];
    spawnExplosion: (position: THREE.Vector3) => void;
    removeExplosion: (id: number) => void;
}

let nextId = 0;

export const useExplosionStore = create<ExplosionStore>((set) => ({
    explosions: [],

    spawnExplosion: (position) =>
        set((state) => ({
            explosions: [...state.explosions, { id: nextId++, position: position.clone() }],
        })),

    removeExplosion: (id) =>
        set((state) => ({
            explosions: state.explosions.filter((e) => e.id !== id),
        })),
}));