import View from "@/ui/components/view";
import Input from "@/ui/components/input";
import { useState } from "react";
import Card from "@/ui/components/card";
import { VehicleKey } from "@/config/key";
import { play as login } from "@/services/player";
import usePlayer from "@/stores/player";

export default function PlayerView() {
    const store = usePlayer();
    const [model, setModel] = useState(VehicleKey.PLANE as VehicleKey);
    const [username, setUsername] = useState("");

    async function play() {
        try {
            const player = await login(username);
            store.loadPlayer(player);
        } catch (error) {
            alert(error);
        }
    }

    return (
        <View title="Welcome" subtitle="Welcome to our untitled flying game!">
            <section className="grid sm:grid-cols-4 gap-2">
                {Object.values(VehicleKey).map((key: VehicleKey) => {
                    return (
                        <Card
                            title={key}
                            image={key}
                            selected={model === key}
                            select={() => setModel(key)}
                        />
                    );
                })}
            </section>

            <fieldset className="grid grid-cols-[80%_20%] gap-2">
                <Input
                    value={username}
                    onChange={setUsername}
                    placeholder="Username"
                />

                <button
                    className="bg-neutral-400 text-neutral-100 hover:bg-neutral-500 cursor-pointer transition-colors duration-75 rounded-md uppercase"
                    onClick={play}
                >
                    Play
                </button>
            </fieldset>
        </View>
    );
}
