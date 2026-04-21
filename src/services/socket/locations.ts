import { PlayerId } from "@/models/player";
import { SessionId } from "@/models/session";
import { Socket } from "@/services/socket/socket";

export interface LocationMessage {
    id: PlayerId;
    position: {
        x: number;
        z: number;
    },
    rotation: number;
}

interface LocationPayload {
    player: PlayerId;
    position: {
        x: number;
        z: number;
    },
    rotation: number;
}

export class LocationSocket extends Socket<LocationMessage, LocationPayload> {
    protected getPath(session: SessionId, player: PlayerId): string {
        return `ws://localhost:8000/wss/${session}/locations/${player}`;
    }

    protected handleMessage(data: LocationMessage[]) {
        super.handleMessage(data);
    }

    sendMessage(payload: LocationPayload) {
        this.send(payload);
    }
}