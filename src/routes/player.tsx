import PlayerView from "@/ui/views/player/Player";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/player")({ component: PlayerView });
