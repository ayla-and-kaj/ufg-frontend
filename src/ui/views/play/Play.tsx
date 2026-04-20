import Scene from "@/canvas/Scene";
import Options from "@/ui/views/play/components/Options";

export default function PlayView() {
    return (
        <main className="relative w-full h-screen overflow-hidden">
            <Scene />
            <Options />
        </main>
    );
}
