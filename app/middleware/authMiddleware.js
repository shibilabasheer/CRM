import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    const authHeader = req.headers["authorization"]; // "Bearer <token>"

    if (!authHeader) {
        return res.status(401).json({ message: "Access Denied. No token provided." });
    }

    // Extract token from "Bearer <token>"
    const token = authHeader.split(" ")[1];
    if (!token) {
        return res.status(401).json({ message: "Invalid token format" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // attach decoded user info (id, username, role)
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};
