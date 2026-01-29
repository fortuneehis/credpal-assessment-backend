import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user";
import env from "../env";
import { RegisterDto, LoginDto } from "../dtos/auth";
import { ConflictError, NotFoundError, UnauthorizedError } from "../utils/AppError";

export const register = async (
    req: Request<{}, {}, RegisterDto>,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { email, password, name } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return next(new ConflictError("Email already registered"));
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            email,
            password: hashedPassword,
            name,
        });

        res.status(201).json({
            message: "User registered successfully",
        });
    } catch (err) {
        next(err);
    }
};

export const login = async (
    req: Request<{}, {}, LoginDto>,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return next(new UnauthorizedError("Invalid credentials"));
        }

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return next(new UnauthorizedError("Invalid credentials"));
        }

        const token = jwt.sign({ userId: user._id }, env.jwtSecret as string, {
            expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"],
        });

        res.json({
            message: "Login successful",
            token,
            user: { id: user._id, email: user.email, name: user.name },
        });
    } catch (err) {
        next(err);
    }
};

export const me = async (
    req: Request & { userId?: string },
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const user = await User.findById(req.userId).select("-password");
        if (!user) {
            return next(new NotFoundError("User not found"));
        }

        res.json({
            user: { id: user._id, email: user.email, name: user.name },
        });
    } catch (err) {
        next(err);
    }
};
