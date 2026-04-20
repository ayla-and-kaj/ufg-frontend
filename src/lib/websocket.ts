import { PlayerLocation } from "@/types/websocket";

export class SimpleWebSocket {
    private socket: WebSocket | null = null;

    connect(sessionId: string, playerId: string): void {
        const url = `ws://localhost:8000/wss/${sessionId}?player=${playerId}`;
        console.log('Connecting to WebSocket:', url);
        this.socket = new WebSocket(url);

        this.socket.onopen = () => console.log('Connected');
        this.socket.onerror = (error) => console.error('Error:', error);
        this.socket.onclose = () => console.log('Disconnected');
    }

    sendPosition(x: number, y: number, z: number): void {
        if (this.socket?.readyState === WebSocket.OPEN) {
            const message = { x, y, z };
            console.log(`Sending position: x=${x.toFixed(2)}, y=${y.toFixed(2)}, z=${z.toFixed(2)}`);
            this.socket.send(JSON.stringify(message));
        }
    }

    onPositionUpdate(callback: (locations: PlayerLocation[]) => void): void {
        if (this.socket) {
            this.socket.onmessage = (event) => {
                const data = JSON.parse(event.data) as PlayerLocation[];
                console.log(`Parsed ${data.length} locations:`, data);
                callback(data);
            };
        }
    }

    disconnect(): void {
        console.log('Disconnecting WebSocket');
        this.socket?.close();
        this.socket = null;
    }
}