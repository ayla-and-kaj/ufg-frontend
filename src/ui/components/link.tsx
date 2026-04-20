import { ReactNode } from "react";

interface Props {
    onClick?: () => void;
    children: ReactNode;
}

export default function Link(props: Props) {
    return (
        <p
            onClick={props.onClick}
            className="underline decoration-dotted decoration-2 cursor-pointer hover:text-neutral-600 transition-colors duration-75 select-none"
        >
            {props.children}
        </p>
    );
}
