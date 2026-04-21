import { type Player } from "@/models/player";
import { type Vehicle } from "@/models/vehicle";

const URL = "http://localhost:8000/players";

export async function play(name: string, vehicle: Vehicle) {
    if (name.length <= 0) throw new Error("Username is empty");

    const hash = name.split('').reduce((h, c) => (Math.imul(31, h) + c.charCodeAt(0)) | 0, 5381).toString();

    const response = await fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, hash, vehicle }),
    });

    if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.message ?? "Something went wrong...");
    }

    return response.json() as Promise<Player>;
}
