import SessionView from "@/ui/views/Session";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/session")({ component: SessionView });
