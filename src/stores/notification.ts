import { create } from "zustand";
import { Props as NotificationProps } from "@/ui/components/notification/Notification";
import { brand } from "@/lib/brand";
import { NotificationId } from "@/ui/components/notification/id";

type Options = Omit<NotificationProps, "id" | "onDismiss">;

interface NotificationStore {
    notifications: NotificationProps[];
    notify: (options: Options) => void;
    dismiss: (id: NotificationId) => void;
}

export const useNotifications = create<NotificationStore>((set) => ({
    notifications: [],

    notify: (options) => {
        const id = brand<"NotificationId">(crypto.randomUUID());
        const { dismiss } = useNotifications.getState();

        if (options.duration) setTimeout(() => dismiss(id), options.duration);

        set((state) => ({
            notifications: [
                ...state.notifications,
                { ...options, id, onDismiss: dismiss },
            ],
        }));
    },

    dismiss: (id) => {
        set((state) => ({
            notifications: state.notifications.filter((n) => n.id !== id),
        }));
    },
}));
