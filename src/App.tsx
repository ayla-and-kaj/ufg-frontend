import Scene from "@/canvas/Scene";
import { useCurrentRoute } from "@/stores/route";
import "@/styles.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const client = new QueryClient();

export default function App() {
    const route = useCurrentRoute();

    return (
        <QueryClientProvider client={client}>
            <div className="relative w-full h-screen overflow-hidden">
                <main className="absolute inset-0 flex justify-end items-start p-4 z-10">
                    {route && <route.component {...(route.props ?? {})} />}
                </main>

                <section className="absolute inset-0">
                    <Scene />
                </section>
            </div>
        </QueryClientProvider>
    );
}
