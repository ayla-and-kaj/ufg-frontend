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
        <>
            <section className="flex flex-col items-center -space-y-0.5">
                <Title>{props.title}</Title>
                <Text>{props.subtitle}</Text>
            </section>

            <section className="p-4 rounded-md font-semibold w-4/6 max-h-3/4 flex flex-col gap-2">
                {props.children}
            </section>
        </>
    );
}
