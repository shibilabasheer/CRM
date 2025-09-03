
import { asyncHandler } from "../middleware/asyncHandler.js"
import bcrypt from "bcryptjs";
import { generateToken } from "../services/jwtService.js";
import User from "../models/User.js";

export const register = asyncHandler(async (req, res) => {
    try {

        const { username, password, role } = req.body;
        const user = new User({ username, password, role });
        await user.save();
        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        console.error("Register error:", err);
        res.status(400).json({ error: err.message });
    }
});

export const login = asyncHandler(async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user) return res.status(404).json({ message: "User not found" });

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(401).json({ message: "Invalid credentials" });

        const token = generateToken(user);
        res.json({ token });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});