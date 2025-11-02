import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { connectToSocket } from "./controllers/socketManager.js";
import router from "./routes/users.routes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", router);

const server = createServer(app);
const io = connectToSocket(server);

app.set("port", process.env.PORT || 3000);

app.get("/home", (req, res) => {
  res.send("Hello");
});

const start = async () => {
  try {
    const connectionDb = await mongoose.connect(
      "mongodb+srv://trychaitanya1_db_user:buSq3Xn3Ud6zLyai@videoconferencingplatfo.qam6ygn.mongodb.net/?appName=videoconferencingplatform"
    );
    console.log(`MongoDB connected to host: ${connectionDb.connection.host}`);
    server.listen(app.get("port"), () => {
      console.log(`Server is listening on port ${app.get("port")}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

start();
