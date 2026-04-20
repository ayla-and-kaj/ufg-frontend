import { ReactNode } from "react";

interface Props {
    children: ReactNode;
}
export default function Text(props: Props) {
    return (
        <p className="text-sm md:text-base text-neutral-500 font-normal">
            {props.children}
        </p>
    );
}
