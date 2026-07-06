import express from "express";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import router from "./routes/auth.routes.js";

dotenv.config();

const app = express();
app.use(express.json());
const port = process.env.PORT;

app.get("/", (_req, res) => {
  res.status(200).json({
    service: "auth",
    status: "ok",
  });
});

app.use("/", router);

app.listen(port, () => {
  connectDB();
  console.log(`auth service running on ${port}`);
});
