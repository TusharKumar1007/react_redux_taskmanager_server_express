import express from "express";
import dbRoutes from "./src/routes/api.js";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(cors());

app.use("/db", dbRoutes);

export { app };
export default app;
