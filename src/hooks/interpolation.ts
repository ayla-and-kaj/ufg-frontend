import { useFrame } from "@react-three/fiber";
import { useOtherPlayerStore } from "@/stores/other-players";

export function useInterpolation() {
    useFrame((_, delta) => {
        const safeDelta = Math.min(delta, 0.033);
        useOtherPlayerStore.getState().updatePositions(safeDelta);
    });
}