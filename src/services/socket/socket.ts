import { PlayerLocation } from "@/models/location.ts";
import { PlayerId } from "@/models/player";
import { SessionId } from "@/models/session";

export class Socket<TIncoming = PlayerLocation[], TOutgoing = object> {
    protected socket: WebSocket | null = null;

    protected getPath(session: SessionId, player: PlayerId): string {
        return `${session}-${player}`;
    }

    connect(sessionId: SessionId, player: PlayerId) {
        const url = this.getPath(sessionId, player);
        this.socket = new WebSocket(url);

        this.socket.onmessage = (event) => {
            const data = JSON.parse(event.data);
            this.handleMessage(data);
        };
    }

    protected handleMessage(data: TIncoming[]) {
        if (this.onMessageCallback) {
            this.onMessageCallback(data);
        }
    }

    send(payload: TOutgoing) {
        if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return;
        this.socket.send(JSON.stringify(payload));
    }

    sendPosition(x: number, y: number, z: number, rotation: { x: number; y: number; z: number }) {
        this.send({ position: { x, y, z }, rotation } as TOutgoing);
    }

    protected onMessageCallback: ((data: TIncoming[]) => void) | null = null;

    onMessage(callback: (data: TIncoming[]) => void) {
        this.onMessageCallback = callback;
    }

    disconnect() {
        if (this.socket) {
            this.socket.close();
            this.socket = null;
        }
    }
}