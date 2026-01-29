import { Response, NextFunction } from "express";
import { Shipment } from "../models/shipment";
import { AuthRequest } from "../middleware/auth";
import { CreateShipmentDto, UpdateShipmentDto } from "../dtos/shipment";
import { NotFoundError } from "../utils/AppError";

export const createShipment = async (
    req: AuthRequest & { body: CreateShipmentDto },
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { origin, destination, weight, description } = req.body;

        const shipment = await Shipment.create({
            userId: req.userId,
            origin,
            destination,
            weight,
            description,
            status: "pending",
        });

        res.status(201).json({ message: "Shipment created", shipment });
    } catch (err) {
        next(err);
    }
};

export const getShipments = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const shipments = await Shipment.find({ userId: req.userId }).sort({ createdAt: -1 });
        res.json({ shipments });
    } catch (err) {
        next(err);
    }
};

export const getShipmentById = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id = req.params.id as string;
        const shipment = await Shipment.findById(id);

        if (!shipment || shipment.userId.toString() !== req.userId) {
            return next(new NotFoundError("Shipment not found"));
        }

        res.json({ shipment });
    } catch (err) {
        next(err);
    }
};

export const updateShipment = async (
    req: AuthRequest & { body: UpdateShipmentDto },
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id = req.params.id as string;
        const shipment = await Shipment.findById(id);

        if (!shipment || shipment.userId.toString() !== req.userId) {
            return next(new NotFoundError("Shipment not found"));
        }

        const updatedShipment = await Shipment.findByIdAndUpdate(
            id,
            { $set: req.body },
            { new: true }
        );

        res.json({ message: "Shipment updated", shipment: updatedShipment });
    } catch (err) {
        next(err);
    }
};

export const deleteShipment = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id = req.params.id as string;
        const shipment = await Shipment.findById(id);

        if (!shipment || shipment.userId.toString() !== req.userId) {
            return next(new NotFoundError("Shipment not found"));
        }

        await Shipment.findByIdAndDelete(id);

        res.json({ message: "Shipment deleted" });
    } catch (err) {
        next(err);
    }
};
