import { create } from "zustand";
import { persist } from "zustand/middleware";
import { type Session } from "@/models/session";

type SessionStore = {
    session: Session | null;
    loadSession: (value: Session) => void;
    unLoadSession: () => void;
};

const useSession = create<SessionStore>()(
    persist(
        (set) => ({
            session: null,
            loadSession: (value: Session) => set({ session: value }),
            unLoadSession: () => set({ session: null }),
        }),
        {
            name: "session-storage",
        },
    ),
);

export default useSession;
