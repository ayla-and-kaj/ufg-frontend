import View from "@/ui/components/view";
import Input from "@/ui/components/input";
import Button from "@/ui/components/button";
import { useState } from "react";
import Card from "@/ui/components/card";
import { VehicleKey } from "@/models/vehicle";
import { play as login } from "@/services/player";
import usePlayer from "@/stores/player";
import { useNotifications } from "@/stores/notification";
import { NotificationType } from "../components/notification/type";

export default function PlayerView() {
    const store = usePlayer();
    const { notify } = useNotifications();
    const [model, setModel] = useState(VehicleKey.PLANE as VehicleKey);
    const [username, setUsername] = useState("");

    async function play() {
        try {
            const player = await login(username);
            store.loadPlayer(player);

            setUsername("");
            setModel(VehicleKey.PLANE);
        } catch (error) {
            const message = (error as Error).message;
            notify({
                type: NotificationType.ERROR,
                title: "Player could not be added",
                message: message,
                duration: 3000,
            });
        }
    }

    return (
        <View
            title="Untitled Flying Game"
            subtitle="Please select a vehicle and enter a username!"
        >
            <section className="grid sm:grid-cols-4 gap-2">
                {Object.values(VehicleKey).map((key: VehicleKey) => {
                    return (
                        <Card
                            key={key}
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
                    placeholder="Enter username here..."
                />

                <Button onClick={play}>Play</Button>
            </fieldset>
        </View>
    );
}
