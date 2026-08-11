import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import morgan from "morgan"

import authRoutes from "./routes/auth.routes.js";
import leadRoutes from "./routes/lead.routes.js";

const app = express()


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "LeadDesk API is Running 🚀",
  });
});


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/leads", leadRoutes);

export default app;