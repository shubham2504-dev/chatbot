import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import router from "./routes/chatbot.route.js";
const app = express();
dotenv.config();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
//sample api
app.get("/", (req, res) => {
  res.send("Hello World!");
});
// Database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB", err);
  });
// Routing
app.use('/bot/v1/', router);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
