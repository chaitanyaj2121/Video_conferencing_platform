import express, { urlencoded } from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/users.routes.js";

const app = express();
app.use(cors);
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));
const server = createServer(app);
const io = connectToSocket(server);

app.use("/api/v1/users", userRoutes);

app.set("port", process.env.PORT || 3000);

app.get("/home", (req, res) => {
  res.send("Hello ");
});

const start = async () => {
  const connectionDb = mongoose.connect(
    "mongodb+srv://trychaitanya1_db_user:buSq3Xn3Ud6zLyai@videoconferencingplatfo.qam6ygn.mongodb.net/?appName=videoconferencingplatform"
  );
  console.log(
    `Mongodb connected to the host:${(await connectionDb).connection.host}`
  );
  server.listen(app.get("port"), () => {
    console.log("Server is listing on the port 3000");
  });
};
start();
