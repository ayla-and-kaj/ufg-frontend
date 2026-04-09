import { Canvas } from "@react-three/fiber";
import Vehicle from "@/canvas/Vehicle";
import { KeyboardControls } from "@react-three/drei";
import Surroundings from "@/canvas/Surroundings";

export default function Scene() {
    return (
        <KeyboardControls
            map={[
                { name: "forward", keys: ["ArrowUp", "KeyW"] },
                { name: "backward", keys: ["ArrowDown", "KeyS"] },
                { name: "left", keys: ["ArrowLeft", "KeyA"] },
                { name: "right", keys: ["ArrowRight", "KeyD"] },
            ]}
        >
            <Canvas
                camera={{ fov: 50, near: 0.1, far: 200 }}
                gl={{ antialias: true }}
            >
                <ambientLight intensity={0.6} />
                <directionalLight position={[10, 15, -10]} castShadow />
                <Vehicle />
                <Surroundings />
            </Canvas>
        </KeyboardControls>
    );
}
