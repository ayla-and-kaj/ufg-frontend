import { leave as leaveSession } from "@/services/session";
import { useNotifications } from "@/stores/notification";
import usePlayer from "@/stores/player";
import useSession from "@/stores/session";
import Button from "@/ui/components/Button";
import { NotificationType } from "@/ui/components/notification/type";
import { useNavigate } from "@tanstack/react-router";

export default function Options() {
    const playerStore = usePlayer();
    const sessionStore = useSession();
    const navigate = useNavigate();
    const { notify } = useNotifications();

    async function leave() {
        try {
            const player = playerStore.player;
            if (!player) throw new Error("Not logged in!");

            const session = sessionStore.session;
            if (!session) throw new Error("Not in session!");

            await leaveSession(session.id, player.id);

            sessionStore.unLoadSession();

            notify({
                type: NotificationType.INFO,
                title: "Succesfully left session!",
                message: `Left session "${session.code}"`,
                duration: 3000,
            });

            navigate({ to: "/session" });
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

    async function reset() {
        try {
            const player = playerStore.player;
            if (!player) throw new Error("Not logged in!");

            const session = sessionStore.session;
            if (!session) throw new Error("Not in session!");

            playerStore.unLoadPlayer();
            sessionStore.unLoadSession();

            notify({
                type: NotificationType.INFO,
                title: "Succesfully resetted!",
                message: `Left session "${session.code}"`,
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



    function copy() {
        if (!sessionStore.session) return;

        navigator.clipboard.writeText(sessionStore.session.code);
        notify({
            type: NotificationType.ERROR,
            title: "Copied code!",
            message: `Copied code '${sessionStore.session.code}' to clipboard`,
            duration: 3000,
        });
    }

    if (!playerStore.player || !sessionStore.session) return null;

    return (
        <section className="absolute right-2 bottom-2 rounded-md p-4 flex flex-col gap-2">
            <p
                className="bg-neutral-200 placeholder:text-neutral-500 w-full px-3 h-10 rounded-md flex items-center"
            >
                {`Username: ${playerStore.player.name}`}
            </p>

            <button
                className="bg-neutral-200 text-left hover:bg-neutral-300 cursor-pointer transition-colors duration-75 placeholder:text-neutral-500 w-full min-w-48 px-3 h-10 rounded-md select-none"
                onClick={() => copy()}
            >
                {`Code: ${sessionStore.session.code}`}
            </button>

            <Button onClick={leave}>Leave Session</Button>
            <Button onClick={reset}>Debug Reset</Button>
        </section >
    )
}