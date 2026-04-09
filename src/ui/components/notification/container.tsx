import {
    Notification,
    Props as NotificationProps,
} from "@/ui/components/notification/notification";
import { NotificationId } from "@/ui/components/notification/id";

interface Props {
    notifications: NotificationProps[];
}

export function NotificationContainer(props: Props) {
    const visible = props.notifications.slice(-5);

    return (
        <section
            aria-label="Notifications"
            className="absolute left-4 top-4 z-20 flex max-h-screen flex-col gap-4 overflow-y-auto"
        >
            {visible.map((notification) => (
                <article
                    key={notification.id}
                    style={{ animation: "slide 75ms ease forwards" }}
                >
                    <Notification {...notification} />
                </article>
            ))}
        </section>
    );
}
