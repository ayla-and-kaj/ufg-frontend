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


    return (
        <section className="absolute right-2 bottom-2">
            <Button onClick={leave}>Leave Session</Button>
        </section>
    )
}