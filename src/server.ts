import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

import app from "./app";

let mongoUri = process.env.MONGO_URI;

if (process.env.NODE_ENV === "test") {
  mongoUri = process.env.MONGO_URI_TEST;
}

mongoose.connect(mongoUri!)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
