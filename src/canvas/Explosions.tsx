import { useExplosionStore } from "@/stores/explosions";
import ExplosionBurst from "./ExplosionBurst";

export default function Explosions() {
    const explosions = useExplosionStore((s) => s.explosions);

    return (
        <>
            {explosions.map((explosion) => (
                <ExplosionBurst key={explosion.id} explosion={explosion} />
            ))}
        </>
    );
}