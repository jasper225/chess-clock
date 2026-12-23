import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import authRoutes from "./routes/auth.routes.ts";
import tournamentRoutes from "./routes/tournament.routes.ts";
import clockRoutes from "./routes/clock.routes.ts";

const app = express();

app.use(helmet());
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.use("/auth", authRoutes);
app.use("/tournament", tournamentRoutes);
app.use("/clock", clockRoutes);

app.get("/health", (_, res) => res.json({ ok: true }));

app.listen(4000, () => console.log("Server on localhost:4000"));