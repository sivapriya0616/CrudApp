import mongoose from "mongoose";

const studentcounterSchema = new mongoose.Schema({
  id: { type: String, required: true },
  seq: { type: Number, default: 0 }
});

export default mongoose.model("StudentCounter", studentcounterSchema);
