import Title from "@/ui/components/title";
import Text from "@/ui/components/text";

interface Props {
    title: string;
    subtitle: string;
}

export default function Header(props: Props) {
    return (
        <section className="flex flex-col items-center -space-y-0.5">
            <Title>{props.title}</Title>
            <Text>{props.subtitle}</Text>
        </section>
    );
}
