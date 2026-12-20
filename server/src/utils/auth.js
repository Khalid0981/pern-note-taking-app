import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET environment variable is required");
}

if (process.env.NODE_ENV === "production" && JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must be at least 32 characters in production");
}

export const signAuthToken = (userId) => {
    return jwt.sign({ sub: String(userId) }, JWT_SECRET, {
        algorithm: "HS256",
        expiresIn: JWT_EXPIRES_IN,
    });
};

export const verifyAuthToken = (token) => {
    return jwt.verify(token, JWT_SECRET, { algorithms: ["HS256"] });
};
