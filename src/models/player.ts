import { Branded } from "@/lib/brand.ts";
import type { Vehicle } from "@/models/vehicle.ts";

export type PlayerId = Branded<"PlayerId">;

export interface Player {
    id: PlayerId;
    name: string;
    vehicle: Vehicle;
}
