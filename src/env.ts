import "dotenv/config";

export default {
    port: process.env.PORT || 3001,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || "24h",
    mongoUri: process.env.MONGO_URI,
};