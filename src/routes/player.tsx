import PlayerView from "@/ui/views/player/player";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/player")({ component: PlayerView });
