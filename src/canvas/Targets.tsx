import { useTargetStore } from "@/stores/target.ts";
import Enemy from "./Enemy.tsx";

export default function Targets() {
    const targets = useTargetStore((state) => state.targets);

    return (
        <>
            {targets
                .filter((t) => t.alive)
                .map((t) => (
                    <Enemy
                        key={t.id}
                        id={t.id}
                        position={[t.position.x, t.position.y, t.position.z]}
                    />
                ))}
        </>
    );
}