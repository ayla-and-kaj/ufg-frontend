import View from "@/ui/components/view";
import Input from "@/ui/components/input";
import Button from "@/ui/components/button";
import { useState } from "react";
import Card from "@/ui/components/card";
import { Vehicle } from "@/models/vehicle";
import { play as login } from "@/services/player";
import usePlayer from "@/stores/player";
import { useNotifications } from "@/stores/notification";
import { NotificationType } from "@/ui/components/notification/type";

export default function PlayerView() {
    const store = usePlayer();
    const { notify } = useNotifications();
    const [name, setUsername] = useState("");
    const [vehicle, setVehicle] = useState(Vehicle.PLANE as Vehicle);

    async function play(event: React.SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            const player = await login(name, vehicle);
            store.loadPlayer(player);

            notify({
                type: NotificationType.INFO,
                title: "Login was succesful!",
                message: `Logged in as "${player.name}"`,
                duration: 3000,
            });

            setUsername("");
            setVehicle(Vehicle.PLANE);
        } catch (error) {
            const message = (error as Error).message;
            notify({
                type: NotificationType.ERROR,
                title: "Something went wrong!",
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
            <form className="flex flex-col gap-2" onSubmit={play}>
                <section className="grid sm:grid-cols-4 gap-2">
                    {Object.values(Vehicle).map((key: Vehicle) => {
                        return (
                            <Card
                                key={key}
                                title={key}
                                image={key}
                                selected={vehicle === key}
                                select={() => setVehicle(key)}
                            />
                        );
                    })}
                </section>

                <fieldset className="grid grid-cols-[80%_20%] gap-2">
                    <Input
                        value={name}
                        onChange={setUsername}
                        placeholder="Enter username here..."
                    />

                    <Button>Play</Button>
                </fieldset>
            </form>
        </View>
    );
}
