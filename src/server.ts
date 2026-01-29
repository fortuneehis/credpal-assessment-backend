import express from "express";
import cors from "cors";
import helmet from "helmet";
import env from "./env";
import { connectDB } from "./db";
import authRouter from "./routes/auth";
import shipmentRouter from "./routes/shipment";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

app.use("/auth", authRouter);
app.use("/shipments", shipmentRouter);

app.get("/health", (_, res) => {
    res.json({ status: "ok" });
});

app.use(errorHandler);

connectDB().then(() => {
    app.listen(env.port, () => {
        console.log(`Server is running on port ${env.port}`);
    });
}).catch((err) => {
    console.error("Failed to connect to MongoDB:", err);
    process.exit(1);
});
