import {useProjectileStore} from "@/stores/projectile";
import {useEffect, useRef} from "react";
import "@/styles/charge-bar.css"

export default function ChargeBar() {
    const charge = useProjectileStore((s) => s.charge);
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!barRef.current) return;
        barRef.current.style.width = `${charge * 100}%`;
    }, [charge]);

    if (charge <= 0) return null;

    return (
        <div className="fixed bottom-14 left-1/2 -translate-x-1/2 w-40 h-1.5 bg-white/15 rounded-full overflow-hidden">
            <div
                ref={barRef}
                className={`h-full rounded-full transition-all duration-100 ${
                    charge >= 1 ? "charged" : "charging"
                }`}
            />
        </div>
    );
}