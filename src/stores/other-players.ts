import { create } from "zustand";
import * as THREE from "three";
import { kill } from "@/services/session";
import { PlayerId } from "@/models/player";
import usePlayer from "@/stores/player";
import useSession from "@/stores/session";
import { LocationMessage } from "@/services/socket/locations";
import {useExplosionStore} from "@/stores/explosions.ts";
import {playHitSound} from "@/lib/sounds.ts";

export interface OtherPlayer {
    id: PlayerId;
    targetPosition: THREE.Vector3;
    targetRotation: THREE.Euler;
}

interface OtherPlayerStore {
    players: Record<PlayerId, OtherPlayer>;
    refs: Map<PlayerId, THREE.Group>;
    setRef: (id: PlayerId, ref: THREE.Group | null) => void;
    updatePlayer: (message: LocationMessage) => void;
    removePlayer: (id: PlayerId) => void;
    hitPlayer: (id: PlayerId) => Promise<void>;
    clearPlayers: () => void;
    updatePositions: (deltaTime: number) => void;
}

const TELEPORT_THRESHOLD = 20;

export const useOtherPlayerStore = create<OtherPlayerStore>((set, get) => ({
    players: {},
    refs: new Map(),

    setRef: (id, ref) => {
        set((state) => {
            const refs = new Map(state.refs);

            if (ref) {
                refs.set(id, ref);
                return { refs };
            }

            refs.delete(id);
            return { refs };
        });
    },

    updatePlayer: (message: LocationMessage) => {
        set((state) => {
            const { id, position, rotation } = message;
            const existing = state.players[id];

            const targetPosition = new THREE.Vector3(position.x, 0, position.z);
            const targetRotation = new THREE.Euler(0, rotation, 0);

            if (existing) {
                const distance = existing.targetPosition.distanceTo(targetPosition);
                const shouldTeleport = distance > TELEPORT_THRESHOLD;

                if (shouldTeleport) {
                    const ref = get().refs.get(message.id);
                    if (ref) {
                        ref.position.set(position.x, 0, position.z);
                        ref.rotation.set(0, rotation, 0);
                    }
                }

                return {
                    players: {
                        ...state.players,
                        [id]: { ...existing, targetPosition, targetRotation },
                    },
                };
            }

            return {
                players: {
                    ...state.players,
                    [id]: { id, targetPosition, targetRotation },
                },
            };
        });
    },

    updatePositions: (deltaTime: number) => {
        const { players, refs } = get();
        const SMOOTHING_SPEED = 8.0;
        const time = Math.min(SMOOTHING_SPEED * deltaTime, 1);

        for (const [id, playerData] of Object.entries(players)) {
            const ref = refs.get(id as PlayerId);
            if (!ref) continue;

            ref.position.x += (playerData.targetPosition.x - ref.position.x) * time;
            ref.position.z += (playerData.targetPosition.z - ref.position.z) * time;

            ref.rotation.y += (playerData.targetRotation.y - ref.rotation.y) * time;
        }
    },


    removePlayer: (id: PlayerId) => {
        set((state) => {
            const newPlayers = { ...state.players };
            delete newPlayers[id];
            return { players: newPlayers };
        });
    },

    clearPlayers: () => set({ players: {} }),

    hitPlayer: async (id: PlayerId) => {
        const { player } = usePlayer.getState();
        const { session } = useSession.getState();
        if (!player || !session) return;

        const ref = get().refs.get(id);
        if (ref) {
            useExplosionStore.getState().spawnExplosion(ref.position);
            playHitSound();
        }

        await kill(session.id, id, player.id);
    },
}));