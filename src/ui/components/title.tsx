import { ReactNode } from "react";

interface Props {
    children: ReactNode;
}
export default function Title(props: Props) {
    return (
        <h1 className="text-lg md:text-3xl lg:text-4xl uppercase font-bold text-neutral-700">
            {props.children}
        </h1>
    );
}
