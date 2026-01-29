import { Router } from "express";
import {
    createShipment,
    getShipments,
    getShipmentById,
    updateShipment,
    deleteShipment,
} from "../controllers/shipment";
import { authenticate } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { createShipmentSchema, updateShipmentSchema } from "../dtos/shipment";

const shipmentRouter = Router();

shipmentRouter.use(authenticate);

shipmentRouter.post("/", validate(createShipmentSchema), createShipment);
shipmentRouter.get("/", getShipments);
shipmentRouter.get("/:id", getShipmentById);
shipmentRouter.put("/:id", validate(updateShipmentSchema), updateShipment);
shipmentRouter.delete("/:id", deleteShipment);

export default shipmentRouter;
