import AppError from "../utils/AppError.js";

const handleSequelizeUniqueError = (err) => {
    let field;  

    if (err.errors && err.errors.length > 0) {
        field = err.errors[0].path;
    }

    else if (err.parent?.detail) {
        const match = err.parent.detail.match(/\((.*?)\)=/); 
        field = match ? match[1] : "campo";
    }
    return new AppError(`El campo ${field} ya está registrado`, 409);
    };

export default (err, req, res, next) => {
    console.error("ERROR MIDDLEWARE:", err);

    let error = err;

    if (err.name === "SequelizeUniqueConstraintError") {
    error = handleSequelizeUniqueError(err);
    }

    if (!(error instanceof AppError)) {
    error = new AppError(error.message || "Internal Server Error", error.statusCode || 500);
    }

    return res.status(error.statusCode).json({
    status: error.status,
    message: error.message,
    });
};
