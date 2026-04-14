import { ReactNode } from "react";

interface Props {
    onClick?: () => void;
    children: ReactNode;
}

export default function Button(props: Props) {
    return (
        <button
            onClick={props.onClick}
            className="bg-neutral-700 text-neutral-100 hover:bg-neutral-800 cursor-pointer transition-colors duration-75 rounded-md uppercase"
        >
            {props.children}
        </button>
    );
}
