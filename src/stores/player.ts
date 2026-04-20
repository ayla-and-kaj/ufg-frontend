import { create } from "zustand";
import { persist } from "zustand/middleware";
import { type Player } from "@/models/player";

type PlayerStore = {
    player: Player | null;
    loadPlayer: (value: Player) => void;
    unLoadPlayer: () => void;
};

const usePlayer = create<PlayerStore>()(
    persist(
        (set) => ({
            player: null,
            loadPlayer: (value: Player) => set({ player: value }),
            unLoadPlayer: () => set({ player: null }),
        }),
        {
            name: "player-storage",
        },
    ),
);

export default usePlayer;
