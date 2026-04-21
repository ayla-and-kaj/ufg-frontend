import { type Player } from "@/models/player";

export interface Location {
    x: number;
    y: number;
    z: number;
}

export interface PlayerLocation {
    player: Player;
    position: Location;
    rotation: Location
}
