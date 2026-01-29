import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { ValidationError } from "../utils/AppError";

export const validate = (schema: z.ZodSchema) => {
    return (req: Request, _res: Response, next: NextFunction): void => {
        const result = schema.safeParse(req.body);
        
        if (!result.success) {
            const issues = result.error.issues || [];
            const details = issues.map((e) => ({
                field: e.path.map(String).join("."),
                message: e.message,
            }));
            return next(new ValidationError("Validation failed", details));
        }
        
        req.body = result.data;
        next();
    };
};
