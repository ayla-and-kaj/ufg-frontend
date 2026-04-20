import { Player } from "@/models/player";
import { Location } from "@/models/location";

export interface PlayerLocation {
    player: Player;
    location: Location;
}

export interface WebSocketLocationMessage {
    x: number;
    y: number;
    z: number;
}