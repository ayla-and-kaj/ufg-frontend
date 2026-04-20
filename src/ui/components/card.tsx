interface Props {
    title: string;
}

export default function Card(props: Props) {
    return (
        <article className="h-32 rounded-md transition-colors duration-75 flex flex-col -space-y-0.5 items-center justify-center select-none cursor-pointer relative bg-neutral-200 hover:bg-neutral-300">
            <h2 className="text-neutral-600 text-2xl">{props.title}</h2>
        </article>
    );
}
