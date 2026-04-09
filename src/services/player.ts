import { type Player } from "@/models/player";

const URL = "http://localhost:8000/players";

export async function play(name: string) {
    if (name.length <= 0) throw new Error("Username is empty");

    const response = await fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
    });

    if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.message ?? "Something went wrong...");
    }

    return response.json() as Promise<Player>;
}
