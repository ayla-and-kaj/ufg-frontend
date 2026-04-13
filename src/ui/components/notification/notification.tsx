import { NotificationType } from "@/ui/components/notification/type";
import { useEffect } from "react";
import { NotificationId } from "@/ui/components/notification/id";

export interface Props {
    id: NotificationId;
    type?: NotificationType;
    title: string;
    message?: string;
    duration?: number;
    onDismiss: (id: NotificationId) => void;
}

export function Notification(props: Props) {
    useEffect(() => {
        if (!props.duration) return;
        const timer = setTimeout(
            () => props.onDismiss(props.id),
            props.duration,
        );
        return () => clearTimeout(timer);
    }, [props]);

    return (
        <article
            role="alert"
            aria-live="polite"
            data-type={props.type}
            className="bg-neutral-100 hover:bg-neutral-200 transition-colors duration-75 cursor-pointer px-4 py-2 rounded-md select-none"
            onClick={() => props.onDismiss(props.id)}
        >
            <section className="flex flex-col -space-y-0.5">
                <p className="text-neutral-700 font-semibold">{props.title}</p>
                {props.message && (
                    <p className="text-sm text-neutral-400">{props.message}</p>
                )}
            </section>
        </article>
    );
}
