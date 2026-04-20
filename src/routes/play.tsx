import PlayView from "@/ui/views/play/Play";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/play")({ component: PlayView });
