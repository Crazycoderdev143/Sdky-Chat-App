import express from "express";
import {Request, Response} from "express-serve-static-core";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.get("/", (_: Request, res: Response) => {
  res.send("Sdky Chat App is Live 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port http://localhost:${PORT}`)
);
