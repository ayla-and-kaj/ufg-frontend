import { type Player } from "@/models/player";

export interface Location {
    x: number;
    z: number;
}

export interface PlayerLocation {
    player: Player;
    location: Location;
}
