import { cn } from "@/lib/styles";
import CheckIcon from "@/ui/components/icons/check";

interface Props {
    title: string;
    image: string;
    selected?: boolean;
    onSelect: () => void;
}

export default function Card(props: Props) {
    return (
        <article
            className={cn(
                "h-32 rounded-md transition-colors duration-75 flex flex-col -space-y-0.5 items-center justify-center select-none cursor-pointer relative",
                props.selected
                    ? "bg-neutral-300"
                    : "bg-neutral-200 hover:bg-neutral-300 ",
            )}
            onClick={props.onSelect}
        >
            {props.selected && (
                <span className="absolute -top-2 -right-2 text-neutral-700">
                    <CheckIcon />
                </span>
            )}

            <h2 className="text-neutral-600 text-2xl">{props.title}</h2>
        </article>
    );
}
