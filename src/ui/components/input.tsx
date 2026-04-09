import { type HTMLInputTypeAttribute } from "react";

interface Props {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    type?: HTMLInputTypeAttribute;
    disabled?: boolean;
}

export default function Input(props: Props) {
    return (
        <input
            type={props.type ?? "text"}
            className={`bg-neutral-200 placeholder:text-neutral-500 w-full px-3 h-10 rounded-md`}
            placeholder={props.placeholder}
            value={props.value}
            onChange={(event) => props.onChange(event.target.value)}
            disabled={props.disabled}
        />
    );
}
