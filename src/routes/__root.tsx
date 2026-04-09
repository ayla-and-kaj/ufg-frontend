import { createRootRoute, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
    component: () => (
        <main className="relative w-full h-screen overflow-hidden flex justify-center items-center bg-neutral-50">
            <Outlet />
        </main>
    ),
});
