import { findUserById } from "../models/User.js";
import { verifyAuthToken } from "../utils/auth.js";
import { parseNoteId } from "../utils/validation.js";

const requireAuth = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Authentication required" });
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
        return res.status(401).json({ message: "Authentication required" });
    }

    let payload;
    try {
        payload = verifyAuthToken(token);
    } catch {
        return res.status(401).json({ message: "Invalid or expired token" });
    }

    const userId = parseNoteId(payload.sub);
    if (userId === null) {
        return res.status(401).json({ message: "Invalid token payload" });
    }

    try {
        const user = await findUserById(userId);
        if (!user) {
            return res.status(401).json({ message: "User no longer exists" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("Error in requireAuth middleware:", error);
        res.status(500).json({ message: "Authentication check failed" });
    }
};

export default requireAuth;
