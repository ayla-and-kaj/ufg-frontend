import { create } from "zustand";
import * as THREE from "three";

export interface TargetEntity {
    id: number;
    position: THREE.Vector3;
    alive: boolean;
}

type NewType = {
    targets: TargetEntity[];
    refs: Map<number, THREE.Group>;
    hitTarget: (id: number) => void;
    resetTargets: () => void;
    addRefToMap: (id: number, ref: THREE.Group) => void;
    removeRefFromMap: (id: number) => void;
};

type TargetStore = NewType;

const makeTargets = (): TargetEntity[] => [
    { id: 0, position: new THREE.Vector3(0, -0.2, 20), alive: true },
    { id: 1, position: new THREE.Vector3(-6, -0.2, 25), alive: true },
    { id: 2, position: new THREE.Vector3(6, -0.2, 25), alive: true },
];

export const useTargetStore = create<TargetStore>((set) => ({
    targets: makeTargets(),
    refs: new Map(),

    hitTarget: (id) =>
        set((state) => ({
            targets: state.targets.map((t) =>
                t.id === id ? { ...t, alive: false } : t
            ),
        })),

    resetTargets: () =>
        set((state) => ({
            targets: makeTargets(),
            refs: state.refs,
        })),

    addRefToMap: (id, ref) =>
        set((state) => {
            const refs = new Map(state.refs);
            refs.set(id, ref);
            return { refs };
        }),

    removeRefFromMap: (id) =>
        set((state) => {
            const refs = new Map(state.refs);
            refs.delete(id);
            return { refs };
        }),
}));