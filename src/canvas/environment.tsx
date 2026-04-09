import { Environment, Sky } from "@react-three/drei";


export default function Surroundings() {
    return (
        <>
            <Sky sunPosition={[100, 20, 100]} />
            <Environment preset="forest" />
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
                <planeGeometry args={[30, 30]} />
                <meshStandardMaterial color="green" />
            </mesh>
        </>
    );
}