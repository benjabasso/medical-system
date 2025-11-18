import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorMiddleware.js";

const app = express();

app.use(cors()); 
app.use(express.json()); 

app.use('/auth', authRoutes);
app.use('/patients', patientRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;

