import { create } from "zustand";
import * as THREE from "three";

interface OtherPlayer {
    id: string;
    name: string;
    position: THREE.Vector3;
}

interface OtherPlayerStore {
    players: Map<string, OtherPlayer>;
    updatePlayer: (playerId: string, name: string, x: number, z: number) => void;
    removePlayer: (playerId: string) => void;
    clearPlayers: () => void;
}

export const useOtherPlayerStore = create<OtherPlayerStore>((set) => ({
    players: new Map(),

    updatePlayer: (playerId: string, name: string, x: number, z: number) => {
        set((state) => {
            const newPlayers = new Map(state.players);
            newPlayers.set(playerId, {
                id: playerId,
                name: name,
                position: new THREE.Vector3(x, 0, z)
            });
            return { players: newPlayers };
        });
    },

    removePlayer: (playerId: string) => {
        set((state) => {
            const newPlayers = new Map(state.players);
            newPlayers.delete(playerId);
            return { players: newPlayers };
        });
    },

    clearPlayers: () => set({ players: new Map() })
}));