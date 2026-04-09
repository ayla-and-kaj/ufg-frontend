interface Props {
    title: string;
    image: string;
    selected?: boolean;
    select: () => void;
}

export default function Card(props: Props) {
    return (
        <article
            className={`${props.selected ? "bg-neutral-300" : "bg-neutral-200"} hover:bg-neutral-300 cursor-pointer transition-colors duration-75 h-32 rounded-md flex flex-col -space-y-0.5 items-center justify-center  select-none relative`}
            onClick={props.select}
        >
            <h2 className="text-neutral-600 uppercase">{props.title}</h2>
            {props.selected && (
                <p className="text-neutral-500 text-sm">(Selected)</p>
            )}
        </article>
    );
}
