import {PlayerLocation} from "@/models/location.ts";

export class SimpleWebSocket {
    private ws: WebSocket | null = null;

    connect(sessionId: string, playerId: string) {
        const url = `ws://localhost:8000/wss/${sessionId}?player=${playerId}`;
        this.ws = new WebSocket(url);

        this.ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (this.onPositionUpdateCallback) {
                this.onPositionUpdateCallback(data);
            }
        };
    }

    sendPosition(x: number, y: number, z: number, rotation: { x: number; y: number; z: number }) {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;

        this.ws.send(JSON.stringify({
            position: { x, y, z },
            rotation: rotation
        }));
    }

    private onPositionUpdateCallback: ((locations: PlayerLocation[]) => void) | null = null;

    onPositionUpdate(callback: (locations: PlayerLocation[]) => void) {
        this.onPositionUpdateCallback = callback;
    }

    disconnect() {
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
    }
}