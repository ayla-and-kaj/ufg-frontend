import { type Player } from "@/models/player";
import { Branded } from "@/lib/brand.ts";

export type SessionId = Branded<"SessionId">;

export interface Session {
    id: SessionId;
    code: string;
    players: Player[];
}
