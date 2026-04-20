import View from "@/ui/components/View";
import Input from "@/ui/components/Input";
import Button from "@/ui/components/Button";
import { useEffect, useState } from "react";
import { getEmoji, Vehicle, Vehicles } from "@/models/vehicle";
import { play as login } from "@/services/player";
import usePlayer from "@/stores/player";
import { useNotifications } from "@/stores/notification";
import { NotificationType } from "@/ui/components/notification/type";
import NextIcon from "@/ui/components/icons/Next";
import PreviousIcon from "@/ui/components/icons/Previous";
import IconButton from "@/ui/components/IconButton";
import Header from "@/ui/components/Header";
import { useNavigate } from "@tanstack/react-router";
import VehicleCard from "@/ui/views/player/components/Vehicle";

export default function PlayerView() {
    const store = usePlayer();
    const navigate = useNavigate();
    const { notify } = useNotifications();
    const [name, setUsername] = useState("");
    const [vehicle, setVehicle] = useState(Vehicle.PLANE as Vehicle);
    const [window, setWindow] = useState(0);

    useEffect(() => {
        if (!store.player) return;
        navigate({ to: "/session" });
    }, [store]);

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
            navigate({ to: "/session" })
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
        <View>
            <Header
                title="Untitled Flying Game"
                subtitle="Please select a vehicle and enter a username!"
            />

            <form className="flex flex-col gap-2" onSubmit={play}>
                <section className="flex flex-col gap-1">
                    {Vehicles.length > 3 && (
                        <section className="flex flex-row justify-end">
                            <IconButton
                                onClick={() => setWindow(window - 3)}
                                disabled={window <= 0}
                            >
                                <PreviousIcon />
                            </IconButton>

                            <IconButton
                                onClick={() => setWindow(window + 3)}
                                disabled={window + 3 >= Vehicles.length}
                            >
                                <NextIcon />
                            </IconButton>
                        </section>
                    )}
                    <section className="grid grid-cols-3 gap-2 relative">
                        {Vehicles.slice(window, window + 3).map(
                            (option: Vehicle) => {
                                return (
                                    <VehicleCard
                                        key={option}
                                        title={getEmoji(option)}
                                        selected={vehicle === option}
                                        onSelect={() => setVehicle(option)}
                                    />
                                );
                            },
                        )}
                    </section>
                </section>

                <fieldset className="grid md:grid-cols-[1fr_auto] gap-2">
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
