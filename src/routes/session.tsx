import SessionView from "@/ui/views/session";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/session")({ component: SessionView });
