import Button from "@/ui/components/button";
import Header from "@/ui/components/header";
import Input from "@/ui/components/input";
import View from "@/ui/components/view";
import Link from "@/ui/components/link";
import usePlayer from "@/stores/player";
import { NotificationType } from "@/ui/components/notification/type";
import { useNotifications } from "@/stores/notification";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { create as createSession, join as joinSession } from "@/services/session"
import useSession from "@/stores/session";

export default function SessionView() {
    const playerStore = usePlayer();
    const sessionStore = useSession();
    const navigate = useNavigate();
    const { notify } = useNotifications();

    const [code, setCode] = useState("");

    useEffect(() => {
        if (!playerStore.player) navigate({ to: "/player" });
        if (sessionStore.session) navigate({ to: "/play" });
    }, [playerStore, sessionStore])

    function logout() {
        try {
            const player = playerStore.player;
            if (!player) throw new Error("Not logged in!");

            playerStore.unLoadPlayer();

            notify({
                type: NotificationType.INFO,
                title: "Logout was succesful!",
                message: `Logged out from "${player.name}"`,
                duration: 3000,
            });

            navigate({ to: "/player" });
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

    async function create() {
        try {
            const player = playerStore.player;
            if (!player) throw new Error("Not logged in!");

            const session = await createSession(player.id)
            sessionStore.loadSession(session);

            notify({
                type: NotificationType.INFO,
                title: "Created session!",
                message: `Created session as "${player.name}"`,
                duration: 3000,
            });

            navigate({ to: "/play" });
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

    async function join(event: React.SyntheticEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            const player = playerStore.player;
            if (!player) throw new Error("Not logged in!");

            const session = await joinSession(code, player.id)
            sessionStore.loadSession(session);

            notify({
                type: NotificationType.INFO,
                title: "Joined session!",
                message: `Joined session as "${player.name}"`,
                duration: 3000,
            });

            navigate({ to: "/play" });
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
            <Header title="Session" subtitle="Join or create a session!" />

            <form onSubmit={join}>
                <fieldset className="grid md:grid-cols-[1fr_auto] gap-2">
                    <Input
                        value={code}
                        onChange={setCode}
                        placeholder="Enter code here..."
                    />

                    <Button>Join</Button>
                </fieldset>
            </form>


            <section className="flex flex-row justify-center gap-2">
                <Link onClick={async () => await create()}>Create a session</Link> or
                <Link onClick={() => logout()}>Log out</Link>
            </section>
        </View>
    );
}
