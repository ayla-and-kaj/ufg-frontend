import { create } from "zustand";
import * as THREE from "three";
import { kill } from "@/services/session";
import {Player, PlayerId} from "@/models/player";
import usePlayer from "@/stores/player";
import useSession from "@/stores/session";
import {Vehicle} from "@/models/vehicle.ts";

export interface OtherPlayer {
    id: PlayerId;
    name: string;
    vehicle: Vehicle;
    currentPosition: THREE.Vector3;
    targetPosition: THREE.Vector3;
    currentRotation: THREE.Euler;
    targetRotation: THREE.Euler;
}

interface OtherPlayerStore {
    players: Record<PlayerId, OtherPlayer>;
    refs: Map<PlayerId, THREE.Group>;
    setRef: (id: PlayerId, ref: THREE.Group | null) => void;
    updatePlayer: (player: Player, position: {x: number, y: number, z: number}, rotation: {x: number, y: number, z: number}) => void;
    removePlayer: (id: PlayerId) => void;
    hitPlayer: (id: PlayerId) => Promise<void>;
    clearPlayers: () => void;
    updatePositions: (deltaTime: number) => void;
}

export const useOtherPlayerStore = create<OtherPlayerStore>((set) => ({
    players: {},

    refs: new Map(),

    setRef: (id: PlayerId, ref: THREE.Group | null) => {
        set((state) => {
            const refs = new Map(state.refs);

            if (ref) {
                refs.set(id, ref);
                return { refs }
            }

            refs.delete(id);
            return { refs };
        });
    },

    updatePlayer: (player, position, rotation) => {
        set((state) => {
            const existing = state.players[player.id];

            if (existing) {
                return {
                    players: {
                        ...state.players,
                        [player.id]: {
                            ...existing,
                            targetPosition: new THREE.Vector3(position.x, position.y, position.z),
                            targetRotation: new THREE.Euler(rotation.x, rotation.y, rotation.z),
                        }
                    }
                };
            } else {
                const pos = new THREE.Vector3(position.x, position.y, position.z);
                const rot = new THREE.Euler(rotation.x, rotation.y, rotation.z);
                return {
                    players: {
                        ...state.players,
                        [player.id]: {
                            id: player.id,
                            name: player.name,
                            vehicle: player.vehicle,
                            currentPosition: pos.clone(),
                            targetPosition: pos.clone(),
                            currentRotation: rot.clone(),
                            targetRotation: rot.clone(),
                        }
                    }
                };
            }
        });
    },

    updatePositions: (deltaTime: number) => {
        set((state) => {
            const newPlayers = { ...state.players };
            const SMOOTHING_SPEED = 8.0;

            for (const [id, playerData] of Object.entries(newPlayers)) {
                const t = SMOOTHING_SPEED * deltaTime;

                const newPos = new THREE.Vector3(
                    playerData.currentPosition.x + (playerData.targetPosition.x - playerData.currentPosition.x) * t,
                    playerData.currentPosition.y + (playerData.targetPosition.y - playerData.currentPosition.y) * t,
                    playerData.currentPosition.z + (playerData.targetPosition.z - playerData.currentPosition.z) * t,
                );

                const newRot = new THREE.Euler(
                    playerData.currentRotation.x + (playerData.targetRotation.x - playerData.currentRotation.x) * t,
                    playerData.currentRotation.y + (playerData.targetRotation.y - playerData.currentRotation.y) * t,
                    playerData.currentRotation.z + (playerData.targetRotation.z - playerData.currentRotation.z) * t,
                );

                newPlayers[id as PlayerId] = { ...playerData, currentPosition: newPos, currentRotation: newRot };
            }
            return { players: newPlayers };
        });
    },

    removePlayer: (playerId) => {
        set((state) => {
            const newPlayers = { ...state.players };
            delete newPlayers[playerId];
            return { players: newPlayers };
        });
    },

    clearPlayers: () => set({ players: {} }),

    hitPlayer: async (id) => {
        const playerStore = usePlayer.getState();
        const sessionStore = useSession.getState();
        if (!playerStore.player || !sessionStore.session) return;
        await kill(sessionStore.session.id, id, playerStore.player.id);
    },
}));