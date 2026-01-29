import { z } from "zod";

const shipmentStatusEnum = z.enum(["pending", "in_transit", "delivered", "cancelled"]);

export const createShipmentSchema = z.object({
    origin: z.string().min(2, "Origin must be at least 2 characters").max(200),
    destination: z.string().min(2, "Destination must be at least 2 characters").max(200),
    weight: z.number().positive("Weight must be a positive number").max(10000),
    description: z.string().min(5, "Description must be at least 5 characters").max(500),
});

export const updateShipmentSchema = z.object({
    origin: z.string().min(2).max(200).optional(),
    destination: z.string().min(2).max(200).optional(),
    weight: z.number().positive().max(10000).optional(),
    description: z.string().min(5).max(500).optional(),
    status: shipmentStatusEnum.optional(),
});

export type CreateShipmentDto = z.infer<typeof createShipmentSchema>;
export type UpdateShipmentDto = z.infer<typeof updateShipmentSchema>;

