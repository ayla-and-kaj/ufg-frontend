import { create } from "zustand";
import { type Route } from "@/navigation/route";
import View from "@/views/view";

interface RouteStore {
    current: Route<{}> | undefined;
    stack: Route<{}>[];
    push: <Props extends object = {}>(route: Route<Props>) => void;
    pop: () => void;
}

export const useRoute = create<RouteStore>((set, get) => {
    const initialRoute: Route<{}> = {
        slug: "view",
        component: View,
    };

    return {
        current: initialRoute,
        stack: [initialRoute],

        push: <Props extends object = {}>(route: Route<Props>) => {
            const stack = [...get().stack, route];
            set({
                stack,
                current: stack[stack.length - 1],
            });
        },

        pop: () => {
            const stack = get().stack.slice(0, -1);
            set({
                stack,
                current: stack[stack.length - 1],
            });
        },
    };
});

export function useCurrentRoute() {
    return useRoute((state) => state.current);
}
