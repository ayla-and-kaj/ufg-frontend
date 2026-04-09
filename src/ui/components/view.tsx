import { ReactNode } from "react";
import Title from "@/ui/components/title";
import Text from "@/ui/components/text";

interface Props {
    title: string;
    subtitle: string;
    children: ReactNode;
}

export default function View(props: Props) {
    return (
        <section className="p-4 rounded-md font-semibold  bg-neutral-100 border-neutral-200 border-solid border-3 w-4/6 max-h-3/4 flex flex-col gap-2">
            <section className="flex flex-col -space-y-0.5">
                <Title>{props.title}</Title>
                <Text>{props.subtitle}</Text>
            </section>
            {props.children}
        </section>
    );
}
