import express from "express";
import dbRoutes from "./src/routes/api.js";
const app = express();

app.use("/db", dbRoutes);

export { app };
export default app;
