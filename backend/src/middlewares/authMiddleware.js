import jwt from "jsonwebtoken";
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";
import User from "../models/User.js";

export const protect = catchAsync(async (req, res, next) => {
    let token;
    const authHeader = req.headers.authorization || "";

    if (authHeader.startsWith("Bearer ") && authHeader) {
        token = authHeader.split(" ")[1];
    } else if (req.cookies && req.cookies.token) {
        token = req.cookies.token;
    }

    if (!token) {
        return next(new AppError("Aún no estas logueado, ingresá para tener acceso.", 401));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findByPk(decoded.id);

        if (!user) {
            return next(new AppError('El usuario ya no existe', 401));
        }

        req.user = user; // Guardamos el usuario en la request
        next();
    } catch (err) {
        next(new AppError('Unvalid token', 401));
    }
});


