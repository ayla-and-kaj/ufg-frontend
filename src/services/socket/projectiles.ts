import { PlayerId } from "@/models/player";
import { SessionId } from "@/models/session";
import { Socket } from "@/services/socket/socket";

interface ProjectileMessage {
    id: PlayerId;
    position: {
        x: number;
        z: number;
    },
    rotation: number;
}

interface ProjectilePayload {
    id: PlayerId;
    position: {
        x: number;
        z: number;
    },
    rotation: number;
}

export class ProjectileSocket extends Socket<ProjectileMessage, ProjectilePayload> {
    protected getPath(session: SessionId, player: PlayerId): string {
        return `ws://localhost:8000/wss/${session}/projectiles/${player}`;
    }

    protected handleMessage(data: ProjectileMessage[]) {
        super.handleMessage(data);
    }

    sendMessage(payload: ProjectilePayload) {
        this.send(payload);
    }
}