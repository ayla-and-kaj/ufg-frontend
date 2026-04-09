import "@/styles.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { router } from "@/router";
import { useNotifications } from "@/stores/notification";
import { NotificationContainer } from "@/ui/components/notification/container";

const client = new QueryClient();

export default function App() {
    const { notifications, onDismiss } = useNotifications();

    return (
        <QueryClientProvider client={client}>
            <NotificationContainer notifications={notifications} />

            <RouterProvider router={router} />
        </QueryClientProvider>
    );
}
