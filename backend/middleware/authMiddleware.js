import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
    const token = req.cookies.token; // get cookie

    if (!token) {
        return res.status(401).json({ message: "Not authorized" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // { id, role }
        next();
    } catch (err) {
        res.status(401).json({ message: "Token invalid" });
    }
};
