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
        const error = await response.text();
        throw new Error("Could not create player");
    }

    return response.json() as Promise<Player>;
}
