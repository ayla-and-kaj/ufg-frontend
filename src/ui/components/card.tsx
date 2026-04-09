import CheckIcon from "@/ui/components/icons/check";

interface Props {
    title: string;
    image: string;
    selected?: boolean;
    select: () => void;
}

export default function Card(props: Props) {
    return (
        <article
            className={`${props.selected ? "bg-neutral-300" : "bg-neutral-200"} hover:bg-neutral-300 cursor-pointer transition-colors duration-75 h-32 rounded-md flex flex-col -space-y-0.5 items-center justify-center select-none relative`}
            onClick={props.select}
        >
            {props.selected && (
                <span className="absolute -top-2 -right-2 text-neutral-700">
                    <CheckIcon />
                </span>
            )}
            <h2 className="text-neutral-600 uppercase">{props.title}</h2>
        </article>
    );
}
