import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import { connectDB } from "./db/db.js";
dotenv.config();

const app = express();
app.use(cors())
app.use(express.json());


await connectDB();

app.get("/", (req, res) => {
  res.send("Hello express");
});


app.listen(process.env.PORT,() => {
  console.log(`server is running on port http://localhost:${process.env.PORT}`);
});
