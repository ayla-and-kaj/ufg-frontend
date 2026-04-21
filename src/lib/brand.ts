type Brand<T, B extends string> = T & { readonly __brand: B };

export type Branded<B extends string> = Brand<string, B>;

export function brand<B extends string>(value: string): Branded<B> {
    return value as Branded<B>;
}

export function valid(id: string) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id);
}