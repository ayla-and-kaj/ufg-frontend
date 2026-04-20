import { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

export default function View(props: Props) {
    return (
        <section className="p-4 rounded-md font-semibold w-4/6 max-h-3/4 flex flex-col gap-4">
            {props.children}
        </section>
    );
}
