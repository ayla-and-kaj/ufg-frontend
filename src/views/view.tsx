import { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

export default function View(props: Props) {
    return (
        <section className="bg-white w-1/4 h-full p-4 rounded-lg shadow-xl">
            {props.children}
        </section>
    );
}
