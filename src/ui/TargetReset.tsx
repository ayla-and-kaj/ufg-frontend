import { useTargetStore } from "../stores/useTargetStore";
import "../styles/buttons.css"

export default function TargetReset() {
    const resetTargets = useTargetStore((state) => state.resetTargets)

    return (
        <div className="absolute top-6 flex w-full justify-center">
            <button
                onClick={resetTargets}
                className="btn"
            >
                Reset Targets
            </button>
        </div>
    );
}