import { ReactNode } from "react";

interface Props {
    onClick?: () => void;
    disabled?: boolean;
    children: ReactNode;
}

export default function Button(props: Props) {
    return (
        <button
            onClick={props.onClick}
            type={props.onClick ? "button" : "submit"}
            disabled={props.disabled}
            className="bg-neutral-700 text-neutral-100 hover:bg-neutral-800 disabled:text-neutral-500 cursor-pointer disabled:cursor-not-allowed transition-colors duration-75 rounded-md uppercase h-10 min-w-32 px-4"
        >
            {props.children}
        </button>
    );
}
