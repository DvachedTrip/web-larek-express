import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const { PORT = 3000, DB_ADDRESS = "mongodb://127.0.0.1:27017/weblarek" } =
  process.env;

const app = express();

app.use(cors());

app.use(express.json());

mongoose
  .connect(DB_ADDRESS)
  .then(() => {
    console.log("BD UP!");
    app.listen(Number(PORT), () => console.log(`Server listening ${PORT}`));
  })
  .catch((err) => {
    console.log("Problems with DB", err);
    process.exit(1);
  });
