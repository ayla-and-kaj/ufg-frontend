type Brand<T, B extends string> = T & { readonly __brand: B };

export type Branded<B extends string> = Brand<string, B>;

export function brand<B extends string>(value: string): Branded<B> {
    return value as Branded<B>;
}
