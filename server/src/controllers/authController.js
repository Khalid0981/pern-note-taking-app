import bcrypt from "bcryptjs";

import { createUser, findUserByEmail } from "../models/User.js";
import { signAuthToken } from "../utils/auth.js";
import { validateLoginInput, validateRegisterInput } from "../utils/validation.js";

const SALT_ROUNDS = 10;

const register = async (req, res) => {
    try {
        const { name, email, password, error } = validateRegisterInput(req.body);
        if (error) {
            return res.status(400).json({ message: error });
        }

        const existingUser = await findUserByEmail(email);
        if (existingUser) {
            return res.status(409).json({ message: "An account with this email already exists" });
        }

        const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
        const user = await createUser({ name, email, passwordHash });
        const token = signAuthToken(user._id);

        res.status(201).json({ token, user });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({ message: "An account with this email already exists" });
        }
        console.error("Error in register controller:", error);
        res.status(500).json({ message: "Failed to register user" });
    }
};

const login = async (req, res) => {
    try {
        const { email, password, error } = validateLoginInput(req.body);
        if (error) {
            return res.status(400).json({ message: error });
        }

        const userRecord = await findUserByEmail(email);
        if (!userRecord) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const passwordMatches = await bcrypt.compare(password, userRecord.password_hash);
        if (!passwordMatches) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const user = {
            _id: userRecord.id,
            name: userRecord.name,
            email: userRecord.email,
            createdAt: new Date(userRecord.created_at).toISOString(),
        };
        const token = signAuthToken(user._id);

        res.status(200).json({ token, user });
    } catch (error) {
        console.error("Error in login controller:", error);
        res.status(500).json({ message: "Failed to log in" });
    }
};

const getMe = (req, res) => {
    res.status(200).json({ user: req.user });
};

export { register, login, getMe };
