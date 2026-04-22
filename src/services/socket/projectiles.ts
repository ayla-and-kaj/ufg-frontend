import { PlayerId } from "@/models/player";
import { SessionId } from "@/models/session";
import { Socket } from "@/services/socket/socket";

export interface ProjectileMessage {
    shooter: PlayerId;
    position: { x: number; y: number; z: number };
    direction: { x: number; y: number; z: number };
}

export class ProjectileSocket extends Socket<ProjectileMessage, ProjectileMessage> {
    protected getPath(session: SessionId, player: PlayerId): string {
        return `ws://localhost:8000/wss/${session}/projectiles/${player}`;
    }

    sendMessage(payload: ProjectileMessage) {
        this.send(payload);
    }
}