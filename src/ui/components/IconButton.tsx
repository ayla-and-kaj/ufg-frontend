import { ReactNode } from "react";

interface Props {
    onClick?: () => void;
    disabled?: boolean;
    children: ReactNode;
}

export default function IconButton(props: Props) {
    return (
        <button
            onClick={props.onClick}
            type={props.onClick ? "button" : "submit"}
            disabled={props.disabled}
            className="text-neutral-700 hover:text-neutral-800 disabled:text-neutral-500 cursor-pointer disabled:cursor-not-allowed transition-colors duration-75"
        >
            {props.children}
        </button>
    );
}
