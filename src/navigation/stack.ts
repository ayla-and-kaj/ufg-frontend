import { Route } from "@/navigation/route";

const routes: Route<unknown>[] = [];

export function push<Props>(route: Route<Props>): Route<Props> {
    routes.push(route);
    return get() as Route<Props>;
}

export function pop(): Route<unknown> | undefined {
    routes.pop();
    return get();
}

export function get(): Route<unknown> | undefined {
    return routes[routes.length - 1];
}
