import { create } from "zustand";
import * as THREE from "three";

interface OtherPlayer {
    id: string;
    name: string;
    currentPosition: THREE.Vector3;
    targetPosition: THREE.Vector3;
}

interface OtherPlayerStore {
    players: Map<string, OtherPlayer>;
    updatePlayer: (playerId: string, name: string, x: number, z: number) => void;
    removePlayer: (playerId: string) => void;
    clearPlayers: () => void;
    updatePositions: (deltaTime: number) => void;
}

export const useOtherPlayerStore = create<OtherPlayerStore>((set) => ({
    players: new Map(),

    updatePlayer: (playerId: string, name: string, x: number, z: number) => {
        set((state) => {
            const newPlayers = new Map(state.players);
            const existing = newPlayers.get(playerId);

            if (existing) {
                existing.targetPosition = new THREE.Vector3(x, 0, z);
                newPlayers.set(playerId, existing);
            } else {
                const position = new THREE.Vector3(x, 0, z);
                newPlayers.set(playerId, {
                    id: playerId,
                    name: name,
                    currentPosition: position.clone(),
                    targetPosition: position.clone()
                });
            }
            return { players: newPlayers };
        });
    },

    updatePositions: (deltaTime: number) => {
        set((state) => {
            const newPlayers = new Map(state.players);
            const SMOOTHING_SPEED = 8.0;

            for (const [id, player] of newPlayers) {
                const newX = player.currentPosition.x + (player.targetPosition.x - player.currentPosition.x) * SMOOTHING_SPEED * deltaTime;
                const newZ = player.currentPosition.z + (player.targetPosition.z - player.currentPosition.z) * SMOOTHING_SPEED * deltaTime;

                const snapped =
                    Math.abs(newX - player.targetPosition.x) < 0.01 &&
                    Math.abs(newZ - player.targetPosition.z) < 0.01;

                newPlayers.set(id, {
                    ...player,
                    currentPosition: new THREE.Vector3(
                        snapped ? player.targetPosition.x : newX,
                        player.currentPosition.y,
                        snapped ? player.targetPosition.z : newZ,
                    ),
                });
            }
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