import mongoose, { Document, Schema, Types } from "mongoose";

export type ShipmentStatus = "pending" | "in_transit" | "delivered" | "cancelled";

export interface IShipment extends Document {
    userId: Types.ObjectId;
    origin: string;
    destination: string;
    weight: number;
    description: string;
    status: ShipmentStatus;
    createdAt: Date;
    updatedAt: Date;
}

const shipmentSchema = new Schema<IShipment>({
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    origin: { type: String, required: true },
    destination: { type: String, required: true },
    weight: { type: Number, required: true },
    description: { type: String, required: true },
    status: { 
        type: String, 
        enum: ["pending", "in_transit", "delivered", "cancelled"], 
        default: "pending" 
    },
}, { timestamps: true });

export const Shipment = mongoose.model<IShipment>("Shipment", shipmentSchema);
