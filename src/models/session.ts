import { type Player } from "@/models/player";

export interface Session {
    id: string;
    code: string;
    players: Player[];
}
