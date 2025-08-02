import express from "express";
import { generatePalettes } from "./lib/generatePallete.js";
import cors from "cors"
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 8080;
const corsOptions = {
  origin: [process.env.CORS_OPTION_1, process.env.CORS_OPTION_2].filter(
    Boolean
  ),
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
};

app.use(express.json());
app.use(cors(corsOptions));

app.post("/", async (req, res) => {
  const baseColor = req.body.baseColor;

  const data = await generatePalettes(baseColor);

  res.json(data);
});

app.listen(PORT, () => {
  console.log(`[Server] :: Server is running at http://localhost:${PORT}`);
});
