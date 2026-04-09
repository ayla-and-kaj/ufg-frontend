import { Branded } from "@/lib/brand.ts";

export type Slug = Branded<"Slug">;

export interface Route<Props extends object = {}> {
    slug: Slug;
    component: Component<Props>;
    props?: Props;
}
