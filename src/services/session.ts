import { valid } from "@/lib/brand";
import { type Location } from "@/models/location";
import { PlayerId } from "@/models/player";
import { SessionId, type Session } from "@/models/session";

const URL = "http://localhost:8000/sessions";

export async function getAll() {
    const response = await fetch(URL, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) throw new Error("Failed to get sessions");
    return response.json() as Promise<Session[]>;
}

export async function create(player: PlayerId) {
    if (!valid(player)) throw new Error("Player is invalid");

    const response = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ player }),
    });

    if (!response.ok) throw new Error("Failed to create session");
    return response.json() as Promise<Session>;
}

export async function join(session: string, player: PlayerId) {
    if (!valid(player)) throw new Error("Player is invalid");

    const response = await fetch(`${URL}/${session}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ player }),
    });

    if (!response.ok) throw new Error("Failed to join session");
    return response.json() as Promise<Session>;
}

export async function leave(session: SessionId, player: PlayerId) {
    if (!valid(player)) throw new Error("Player is invalid");
    if (!valid(session)) throw new Error("Session is invalid");

    const response = await fetch(`${URL}/${session}/leave`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ player }),
    });

    if (!response.ok) throw new Error("Failed to leave session");
}

export function send(
    socket: React.RefObject<WebSocket | null>,
    location: Location,
): void {
    if (socket.current?.readyState !== WebSocket.OPEN) return;
    socket.current.send(JSON.stringify({ x: location.x, z: location.z }));
}

export async function kill(session: SessionId, target: PlayerId, killer: PlayerId) {
    if (!valid(session)) throw new Error("Target is invalid");
    if (!valid(target)) throw new Error("Killer is invalid");
    if (!valid(killer)) throw new Error("Session is invalid");

    await fetch(`${URL}/${session}/kill`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, killer }),
    });
}