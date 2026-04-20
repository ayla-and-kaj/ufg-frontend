import { createRootRoute, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
    component: () => (
        <main className="relative w-full h-screen overflow-hidden flex flex-col gap-4 justify-center items-center bg-neutral-50 text-neutral-500">
            <Outlet />
        </main>
    ),
});
