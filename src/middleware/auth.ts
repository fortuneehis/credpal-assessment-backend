import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import env from "../env";
import { UnauthorizedError } from "../utils/AppError";

export interface AuthRequest extends Request {
    userId?: string;
}

export const authenticate = (req: AuthRequest, _res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return next(new UnauthorizedError("Invalid token."));
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, env.jwtSecret as string) as unknown as { userId: string };
        req.userId = decoded.userId;
        next();
    } catch {
        next(new UnauthorizedError("Invalid token."));
    }
};
