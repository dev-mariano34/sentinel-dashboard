import mongoose from "mongoose";

const alertSchema = new mongoose.Schema({
  source: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  severity: {
    type: String,
    default: "low"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export const Alert = mongoose.model("Alert", alertSchema);