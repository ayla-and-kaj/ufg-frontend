import { type Session } from "@/models/session";
import { type Location } from "@/models/location";

const URL = "http://localhost:8000/sessions";

export async function getAll() {
    const response = await fetch(URL, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error("Failed to get sessions");
    }

    return response.json() as Promise<Session[]>;
}

export async function create(player: string) {
    if (player.length <= 0) throw new Error("Player is invalid");

    const response = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ player }),
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error("Failed to create session");
    }

    return response.json() as Promise<Session>;
}

export async function join(session: string, player: string) {
    if (player.length <= 0) throw new Error("Player is invalid");
    if (session.length <= 0) throw new Error("Session is invalid");

    const response = await fetch(`${URL}/${session}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ player }),
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error("Failed to join session");
    }
}

export async function leave(session: string, player: string) {
    if (player.length <= 0) throw new Error("Player is invalid");
    if (session.length <= 0) throw new Error("Session is invalid");

    const response = await fetch(`${URL}/${session}/leave`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ player }),
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error("Failed to leave session");
    }
}

export function send(
    socket: React.RefObject<WebSocket | null>,
    location: Location,
): void {
    if (socket.current?.readyState !== WebSocket.OPEN) return;
    socket.current.send(JSON.stringify({ x: location.x, z: location.z }));
}
