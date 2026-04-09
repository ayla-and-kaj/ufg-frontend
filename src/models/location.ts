import { type Player } from "@/models/player";
import { type Location } from "@/models/location";

export interface Location {
    x: number;
    z: number;
}

export interface PlayerLocation {
    player: Player;
    location: Location;
}
